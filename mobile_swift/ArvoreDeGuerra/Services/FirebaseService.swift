import Foundation
import UIKit
import FirebaseCore
import FirebaseAuth
import FirebaseFirestore
import GoogleSignIn

enum ServiceError: LocalizedError {
    case notConfigured
    case noPresenter
    case missingToken
    case custom(String)

    var errorDescription: String? {
        switch self {
        case .notConfigured: return "Firebase não configurado (GoogleService-Info.plist ausente)."
        case .noPresenter: return "Não foi possível abrir a tela de login."
        case .missingToken: return "Token do Google ausente."
        case .custom(let msg): return msg
        }
    }
}

final class FirebaseService {
    static let shared = FirebaseService()
    private init() {}

    var isConfigured: Bool { FirebaseApp.app() != nil }

    private var db: Firestore {
        Firestore.firestore(database: "arvore-guerra-cmc-db")
    }

    // MARK: - Bundle Loaders

    func loadEditalTree() -> EditalNode? {
        guard let url = Bundle.main.url(forResource: "edital_tree", withExtension: "json"),
              let data = try? Data(contentsOf: url) else { return nil }
        return try? JSONDecoder().decode(EditalNode.self, from: data)
    }

    func loadOfflineQuestions() -> [String: [QuestionItem]] {
        guard let url = Bundle.main.url(forResource: "offline_questions", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let decoded = try? JSONDecoder().decode([String: [QuestionItem]].self, from: data) else {
            return [:]
        }
        return decoded
    }

    // MARK: - Auth & Google Sign-In

    @MainActor
    private func topViewController() -> UIViewController? {
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        let root = scenes.flatMap { $0.windows }.first(where: { $0.isKeyWindow })?.rootViewController
            ?? scenes.first?.windows.first?.rootViewController
        var current = root
        while let presented = current?.presentedViewController {
            current = presented
        }
        return current
    }

    @MainActor
    func signInWithGoogle() async throws -> User {
        guard isConfigured, let clientID = FirebaseApp.app()?.options.clientID else {
            throw ServiceError.notConfigured
        }
        guard let presenter = topViewController() else {
            throw ServiceError.noPresenter
        }
        GIDSignIn.sharedInstance.configuration = GIDConfiguration(clientID: clientID)
        let result = try await GIDSignIn.sharedInstance.signIn(withPresenting: presenter)
        guard let idToken = result.user.idToken?.tokenString else {
            throw ServiceError.missingToken
        }
        let accessToken = result.user.accessToken.tokenString
        let credential = GoogleAuthProvider.credential(withIDToken: idToken, accessToken: accessToken)
        let authResult = try await Auth.auth().signIn(with: credential)
        return authResult.user
    }

    func signOut() throws {
        GIDSignIn.sharedInstance.signOut()
        if isConfigured {
            try Auth.auth().signOut()
        }
    }

    func observeAuth(_ handler: @escaping (User?) -> Void) -> AuthStateDidChangeListenerHandle? {
        guard isConfigured else {
            handler(nil)
            return nil
        }
        return Auth.auth().addStateDidChangeListener { _, user in
            handler(user)
        }
    }

    func removeAuthListener(_ handle: AuthStateDidChangeListenerHandle?) {
        guard isConfigured, let handle else { return }
        Auth.auth().removeStateDidChangeListener(handle)
    }

    // MARK: - Players

    func ensurePlayerProfile(uid: String, displayName: String, photoURL: String?, allLeaves: [EditalNode], tree: EditalNode?) async throws -> PlayerProfile {
        guard isConfigured else { throw ServiceError.notConfigured }
        let ref = db.collection("players").document(uid)
        let snap = try await ref.getDocument()
        if snap.exists, let data = snap.data(), let parsed = decodePlayer(data, fallbackUid: uid) {
            return parsed
        }

        var defaultNodes: [String: LeafProgress] = [:]
        for leaf in allLeaves { defaultNodes[leaf.id] = .empty }
        let branchStats = computeBranchStats(nodes: defaultNodes, tree: tree)
        let safeName = String(displayName.trimmingCharacters(in: .whitespacesAndNewlines).prefix(80))
        let finalName = safeName.isEmpty ? "Guardião Legislativo" : safeName
        let safePhoto = (photoURL ?? "").hasPrefix("https://") ? String((photoURL ?? "").prefix(1024)) : ""

        let profile = PlayerProfile(
            uid: uid,
            displayName: finalName,
            photoURL: safePhoto,
            mascotId: "emerald",
            xp: 0,
            streak: 0,
            maxStreak: 0,
            totalAttempts: 0,
            totalCorrect: 0,
            masteredCount: 0,
            goalQty: 20,
            goalPct: 100,
            hideDispensedIT: false,
            activePhase: "fase1",
            achievements: [],
            nodes: defaultNodes,
            branchStats: branchStats
        )

        var payload = encodePlayerPayload(profile, tree: tree)
        payload["uid"] = uid
        payload["createdAt"] = FieldValue.serverTimestamp()
        try await ref.setData(payload)
        return profile
    }

    func savePlayerProfile(_ profile: PlayerProfile, tree: EditalNode?) async throws {
        guard isConfigured else { throw ServiceError.notConfigured }
        let ref = db.collection("players").document(profile.uid)
        let payload = encodePlayerPayload(profile, tree: tree)
        try await ref.updateData(payload)
    }

    func savePlayerGoal(uid: String, qty: Int, pct: Int) async throws {
        guard isConfigured else { throw ServiceError.notConfigured }
        let safeQty = max(1, min(200, qty))
        let safePct = max(10, min(100, pct))
        try await db.collection("players").document(uid).updateData([
            "goalQty": safeQty,
            "goalPct": safePct,
            "updatedAt": FieldValue.serverTimestamp()
        ])
    }

    func listenPlayer(uid: String, onChange: @escaping (PlayerProfile?) -> Void) -> ListenerRegistration? {
        guard isConfigured else { return nil }
        return db.collection("players").document(uid).addSnapshotListener { snap, _ in
            guard let data = snap?.data() else { return }
            onChange(self.decodePlayer(data, fallbackUid: uid))
        }
    }

    func fetchPlayersByIds(_ uids: [String]) async -> [PlayerProfile] {
        guard isConfigured else { return [] }
        let unique = Array(Set(uids.filter { !$0.isEmpty })).prefix(20)
        var result: [PlayerProfile] = []
        for id in unique {
            if let snap = try? await db.collection("players").document(id).getDocument(),
               snap.exists,
               let data = snap.data(),
               let parsed = decodePlayer(data, fallbackUid: id) {
                result.append(parsed)
            }
        }
        return result
    }

    // MARK: - Questions (Cloud)

    func fetchCloudQuestionsForLeaf(_ leafId: String) async throws -> [QuestionItem] {
        guard isConfigured else { return [] }
        let snap = try await db.collection("question_batches")
            .whereField("leafId", isEqualTo: leafId)
            .getDocuments()

        let sortedDocs = snap.documents.sorted {
            let a = ($0.data()["batchNumber"] as? NSNumber)?.intValue ?? 0
            let b = ($1.data()["batchNumber"] as? NSNumber)?.intValue ?? 0
            return a < b
        }

        var items: [QuestionItem] = []
        for doc in sortedDocs {
            guard let rawList = doc.data()["questions"] as? [[String: Any]] else { continue }
            for raw in rawList {
                guard let qText = raw["question"] as? String,
                      let opts = raw["options"] as? [String], opts.count == 4,
                      let correctIdx = (raw["correctIndex"] as? NSNumber)?.intValue else { continue }
                let explanation = (raw["explanation"] as? String) ?? ""
                let difficulty = raw["difficulty"] as? String
                let id = raw["id"] as? String
                items.append(QuestionItem(
                    id: id,
                    question: qText,
                    options: opts,
                    correctIndex: correctIdx,
                    explanation: explanation,
                    difficulty: difficulty,
                    source: "cloud"
                ))
            }
        }
        return items
    }

    // MARK: - Error Notes

    func listenErrorNotes(uid: String, onChange: @escaping ([ErrorNote]) -> Void) -> ListenerRegistration? {
        guard isConfigured else { return nil }
        return db.collection("error_notes")
            .whereField("ownerId", isEqualTo: uid)
            .addSnapshotListener { snap, _ in
                guard let docs = snap?.documents else { return }
                let notes = docs.compactMap { self.decodeErrorNote(id: $0.documentID, data: $0.data()) }
                    .sorted { $0.missCount > $1.missCount }
                onChange(notes)
            }
    }

    func upsertErrorNote(ownerId: String, leafId: String, question: QuestionItem, chosenIndex: Int) async throws {
        guard isConfigured else { return }
        let qHash = hashQuestionText(question.question)
        let allowed = CharacterSet.alphanumerics.union(CharacterSet(charactersIn: "_-"))
        let cleanedHash = String(qHash.unicodeScalars.filter { allowed.contains($0) }.prefix(60))
        let safeHash = cleanedHash.isEmpty ? "item" : cleanedHash
        let docId = "\(ownerId)_\(safeHash)"
        let ref = db.collection("error_notes").document(docId)

        let correctAnswer = question.options.indices.contains(question.correctIndex) ? question.options[question.correctIndex] : ""
        let chosenWrong = question.options.indices.contains(chosenIndex) ? question.options[chosenIndex] : ""

        let snap = try await ref.getDocument()
        if snap.exists, let data = snap.data() {
            let currentMiss = (data["missCount"] as? NSNumber)?.intValue ?? 0
            try await ref.updateData([
                "chosenWrong": String(chosenWrong.prefix(800)),
                "missCount": min(999, currentMiss + 1),
                "resolved": false,
                "updatedAt": FieldValue.serverTimestamp()
            ])
        } else {
            let payload: [String: Any] = [
                "ownerId": ownerId,
                "leafId": String(leafId.prefix(64)),
                "questionHash": String(qHash.prefix(120)),
                "question": String(question.question.prefix(2000)),
                "correctAnswer": String(correctAnswer.prefix(800)),
                "chosenWrong": String(chosenWrong.prefix(800)),
                "explanation": String(question.explanation.prefix(2500)),
                "userNote": "",
                "missCount": 1,
                "resolved": false,
                "createdAt": FieldValue.serverTimestamp(),
                "updatedAt": FieldValue.serverTimestamp()
            ]
            try await ref.setData(payload)
        }
    }

    func updateErrorNote(noteId: String, userNote: String?, resolved: Bool?) async throws {
        guard isConfigured else { return }
        var patch: [String: Any] = ["updatedAt": FieldValue.serverTimestamp()]
        if let userNote { patch["userNote"] = String(userNote.prefix(1500)) }
        if let resolved { patch["resolved"] = resolved }
        try await db.collection("error_notes").document(noteId).updateData(patch)
    }

    func deleteErrorNote(noteId: String) async throws {
        guard isConfigured else { return }
        try await db.collection("error_notes").document(noteId).delete()
    }

    // MARK: - Alliances

    func listenAlliances(uid: String, onChange: @escaping ([Alliance]) -> Void) -> ListenerRegistration? {
        guard isConfigured else { return nil }
        return db.collection("alliances")
            .whereField("memberIds", arrayContains: uid)
            .addSnapshotListener { snap, _ in
                guard let docs = snap?.documents else { return }
                let list = docs.compactMap { self.decodeAlliance(id: $0.documentID, data: $0.data()) }
                onChange(list)
            }
    }

    func createAlliance(creator: PlayerProfile, name: String) async throws -> Alliance {
        guard isConfigured else { throw ServiceError.notConfigured }
        let chars = Array("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
        let suffix = String((0..<6).compactMap { _ in chars.randomElement() })
        let code = "CMC\(suffix)"
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        let safeName = String((trimmed.isEmpty ? "Clã Técnico Cuiabá" : trimmed).prefix(80))
        let safeCreator = String(creator.displayName.prefix(80))

        try await db.collection("alliances").document(code).setData([
            "inviteCode": code,
            "name": safeName,
            "creatorId": creator.uid,
            "creatorName": safeCreator,
            "creatorMascot": creator.mascotId,
            "memberIds": [creator.uid],
            "status": "active",
            "createdAt": FieldValue.serverTimestamp(),
            "updatedAt": FieldValue.serverTimestamp()
        ])

        return Alliance(
            id: code,
            inviteCode: code,
            name: safeName,
            creatorId: creator.uid,
            creatorName: safeCreator,
            creatorMascot: creator.mascotId,
            memberIds: [creator.uid],
            status: "active"
        )
    }

    func joinAlliance(uid: String, rawCode: String) async throws -> Alliance {
        guard isConfigured else { throw ServiceError.notConfigured }
        let cleaned = rawCode.trimmingCharacters(in: .whitespacesAndNewlines).uppercased()
            .filter { $0.isASCII && ($0.isLetter || $0.isNumber) }
        guard cleaned.count >= 4, cleaned.count <= 24 else {
            throw ServiceError.custom("Código de convite inválido.")
        }
        let ref = db.collection("alliances").document(cleaned)
        let snap = try await ref.getDocument()
        guard snap.exists, let data = snap.data(), var alliance = decodeAlliance(id: cleaned, data: data) else {
            throw ServiceError.custom("Aliança não encontrada. Confira o código com seu amigo.")
        }
        guard alliance.status == "active" else {
            throw ServiceError.custom("Este convite foi encerrado pelo criador.")
        }
        if alliance.memberIds.contains(uid) {
            return alliance
        }
        guard alliance.memberIds.count < 20 else {
            throw ServiceError.custom("Esta aliança já atingiu o limite de 20 jogadores.")
        }
        try await ref.updateData([
            "memberIds": FieldValue.arrayUnion([uid]),
            "updatedAt": FieldValue.serverTimestamp()
        ])
        alliance = Alliance(
            id: alliance.id,
            inviteCode: alliance.inviteCode,
            name: alliance.name,
            creatorId: alliance.creatorId,
            creatorName: alliance.creatorName,
            creatorMascot: alliance.creatorMascot,
            memberIds: alliance.memberIds + [uid],
            status: alliance.status
        )
        return alliance
    }

    func leaveAlliance(uid: String, allianceId: String) async throws {
        guard isConfigured else { return }
        try await db.collection("alliances").document(allianceId).updateData([
            "memberIds": FieldValue.arrayRemove([uid]),
            "updatedAt": FieldValue.serverTimestamp()
        ])
    }

    func deleteAlliance(allianceId: String) async throws {
        guard isConfigured else { return }
        try await db.collection("alliances").document(allianceId).delete()
    }

    // MARK: - Helpers

    func computeBranchStats(nodes: [String: LeafProgress], tree: EditalNode?) -> [String: BranchStat] {
        var stats: [String: BranchStat] = [:]
        for branch in tree?.children ?? [] {
            let leaves = branch.allLeaves
            var mastered = 0
            var attempts = 0
            var correct = 0
            for leaf in leaves {
                if let p = nodes[leaf.id] {
                    if p.status == "mastered" { mastered += 1 }
                    attempts += p.attempts
                    correct += p.correct
                }
            }
            stats[branch.id] = BranchStat(total: leaves.count, mastered: mastered, attempts: attempts, correct: correct)
        }
        return stats
    }

    private func encodePlayerPayload(_ profile: PlayerProfile, tree: EditalNode?) -> [String: Any] {
        let allLeaves = tree?.allLeaves ?? []
        var totalAttempts = 0
        var totalCorrect = 0
        var masteredCount = 0
        for leaf in allLeaves {
            if let p = profile.nodes[leaf.id] {
                totalAttempts += p.attempts
                totalCorrect += p.correct
                if p.status == "mastered" { masteredCount += 1 }
            }
        }
        let branchStats = computeBranchStats(nodes: profile.nodes, tree: tree)

        var nodesDict: [String: Any] = [:]
        for (k, v) in profile.nodes {
            var entry: [String: Any] = [
                "status": v.status,
                "attempts": v.attempts,
                "correct": v.correct,
                "srsStage": v.srsStage,
                "lastReviewedMs": v.lastReviewedMs as Any? ?? NSNull(),
                "nextReviewAtMs": v.nextReviewAtMs as Any? ?? NSNull()
            ]
            if let hashes = v.answeredHashes {
                entry["answeredHashes"] = hashes
            }
            nodesDict[k] = entry
        }

        var branchDict: [String: Any] = [:]
        for (k, v) in branchStats {
            branchDict[k] = [
                "total": v.total,
                "mastered": v.mastered,
                "attempts": v.attempts,
                "correct": v.correct
            ]
        }

        let trimmedName = profile.displayName.trimmingCharacters(in: .whitespacesAndNewlines)
        let safeName = String((trimmedName.isEmpty ? "Guardião Legislativo" : trimmedName).prefix(80))
        let safePhoto = (profile.photoURL ?? "").hasPrefix("https://") ? String((profile.photoURL ?? "").prefix(1024)) : ""
        let safeStreak = max(0, profile.streak)
        let safeMaxStreak = max(safeStreak, profile.maxStreak)
        let uniqueAchievements = Array(Set(profile.achievements)).prefix(40)

        return [
            "displayName": safeName,
            "photoURL": safePhoto,
            "mascotId": ["emerald", "gold", "sapphire", "ruby", "crystal"].contains(profile.mascotId) ? profile.mascotId : "emerald",
            "xp": max(0, profile.xp),
            "streak": safeStreak,
            "maxStreak": safeMaxStreak,
            "totalAttempts": totalAttempts,
            "totalCorrect": min(totalAttempts, totalCorrect),
            "masteredCount": masteredCount,
            "goalQty": max(1, min(200, profile.goalQty)),
            "goalPct": max(10, min(100, profile.goalPct)),
            "hideDispensedIT": false,
            "activePhase": "fase1",
            "achievements": Array(uniqueAchievements),
            "nodes": nodesDict,
            "branchStats": branchDict,
            "updatedAt": FieldValue.serverTimestamp()
        ]
    }

    private func decodePlayer(_ data: [String: Any], fallbackUid: String) -> PlayerProfile? {
        let uid = (data["uid"] as? String) ?? fallbackUid
        let displayName = (data["displayName"] as? String) ?? "Guardião Legislativo"
        let photoURL = data["photoURL"] as? String
        let mascotId = (data["mascotId"] as? String) ?? "emerald"
        let xp = (data["xp"] as? NSNumber)?.intValue ?? 0
        let streak = (data["streak"] as? NSNumber)?.intValue ?? 0
        let maxStreak = (data["maxStreak"] as? NSNumber)?.intValue ?? streak
        let totalAttempts = (data["totalAttempts"] as? NSNumber)?.intValue ?? 0
        let totalCorrect = (data["totalCorrect"] as? NSNumber)?.intValue ?? 0
        let masteredCount = (data["masteredCount"] as? NSNumber)?.intValue ?? 0
        let goalQty = (data["goalQty"] as? NSNumber)?.intValue ?? 20
        let goalPct = (data["goalPct"] as? NSNumber)?.intValue ?? 100
        let achievements = (data["achievements"] as? [String]) ?? []

        var nodes: [String: LeafProgress] = [:]
        if let rawNodes = data["nodes"] as? [String: [String: Any]] {
            for (k, v) in rawNodes {
                nodes[k] = LeafProgress(
                    status: (v["status"] as? String) ?? "not_started",
                    attempts: (v["attempts"] as? NSNumber)?.intValue ?? 0,
                    correct: (v["correct"] as? NSNumber)?.intValue ?? 0,
                    srsStage: (v["srsStage"] as? NSNumber)?.intValue ?? 0,
                    lastReviewedMs: (v["lastReviewedMs"] as? NSNumber)?.doubleValue,
                    nextReviewAtMs: (v["nextReviewAtMs"] as? NSNumber)?.doubleValue,
                    answeredHashes: v["answeredHashes"] as? [String]
                )
            }
        }

        var branchStats: [String: BranchStat] = [:]
        if let rawBranches = data["branchStats"] as? [String: [String: Any]] {
            for (k, v) in rawBranches {
                branchStats[k] = BranchStat(
                    total: (v["total"] as? NSNumber)?.intValue ?? 0,
                    mastered: (v["mastered"] as? NSNumber)?.intValue ?? 0,
                    attempts: (v["attempts"] as? NSNumber)?.intValue ?? 0,
                    correct: (v["correct"] as? NSNumber)?.intValue ?? 0
                )
            }
        }

        return PlayerProfile(
            uid: uid,
            displayName: displayName,
            photoURL: photoURL,
            mascotId: mascotId,
            xp: xp,
            streak: streak,
            maxStreak: maxStreak,
            totalAttempts: totalAttempts,
            totalCorrect: totalCorrect,
            masteredCount: masteredCount,
            goalQty: goalQty,
            goalPct: goalPct,
            hideDispensedIT: false,
            activePhase: "fase1",
            achievements: achievements,
            nodes: nodes,
            branchStats: branchStats
        )
    }

    private func decodeErrorNote(id: String, data: [String: Any]) -> ErrorNote? {
        guard let ownerId = data["ownerId"] as? String,
              let leafId = data["leafId"] as? String,
              let question = data["question"] as? String else { return nil }
        return ErrorNote(
            id: id,
            ownerId: ownerId,
            leafId: leafId,
            questionHash: (data["questionHash"] as? String) ?? "",
            question: question,
            correctAnswer: (data["correctAnswer"] as? String) ?? "",
            chosenWrong: (data["chosenWrong"] as? String) ?? "",
            explanation: (data["explanation"] as? String) ?? "",
            userNote: (data["userNote"] as? String) ?? "",
            missCount: (data["missCount"] as? NSNumber)?.intValue ?? 1,
            resolved: (data["resolved"] as? Bool) ?? false
        )
    }

    private func decodeAlliance(id: String, data: [String: Any]) -> Alliance? {
        guard let inviteCode = data["inviteCode"] as? String,
              let name = data["name"] as? String,
              let creatorId = data["creatorId"] as? String else { return nil }
        return Alliance(
            id: id,
            inviteCode: inviteCode,
            name: name,
            creatorId: creatorId,
            creatorName: (data["creatorName"] as? String) ?? "Líder",
            creatorMascot: (data["creatorMascot"] as? String) ?? "emerald",
            memberIds: (data["memberIds"] as? [String]) ?? [],
            status: (data["status"] as? String) ?? "active"
        )
    }
}
