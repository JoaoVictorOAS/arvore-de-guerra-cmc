import Foundation
import SwiftUI
import FirebaseAuth
import FirebaseFirestore

struct ToastMessage: Identifiable, Equatable {
    let id = UUID()
    let text: String
    let isError: Bool
}

@MainActor
final class GameStore: ObservableObject {
    @Published var user: User?
    @Published var authLoading = true
    @Published var signingIn = false
    @Published var authError: String?

    @Published var profile: PlayerProfile = .empty()
    @Published var errorNotes: [ErrorNote] = []
    @Published var alliances: [Alliance] = []
    @Published var allianceMembers: [String: PlayerProfile] = [:]
    @Published var cloudQuestionsByLeaf: [String: [QuestionItem]] = [:]
    @Published var loadingCloudLeaves: Set<String> = []
    @Published var goalSheetPresented = false
    @Published var toast: ToastMessage?

    let tree: EditalNode?
    let allLeaves: [EditalNode]
    let leafById: [String: EditalNode]
    let offlineQuestions: [String: [QuestionItem]]

    private let service = FirebaseService.shared
    private var authHandle: AuthStateDidChangeListenerHandle?
    private var playerListener: ListenerRegistration?
    private var errorsListener: ListenerRegistration?
    private var alliancesListener: ListenerRegistration?
    private var loadedCloudLeaves: Set<String> = []
    private var toastTask: Task<Void, Never>?

    init() {
        let loadedTree = service.loadEditalTree()
        self.tree = loadedTree
        let leaves = loadedTree?.allLeaves ?? []
        self.allLeaves = leaves
        self.leafById = Dictionary(uniqueKeysWithValues: leaves.map { ($0.id, $0) })
        self.offlineQuestions = service.loadOfflineQuestions()

        self.authHandle = service.observeAuth { [weak self] nextUser in
            Task { @MainActor in
                await self?.handleAuthChange(nextUser)
            }
        }
    }

    deinit {
        playerListener?.remove()
        errorsListener?.remove()
        alliancesListener?.remove()
        service.removeAuthListener(authHandle)
    }

    func showToast(_ text: String, isError: Bool = false) {
        toastTask?.cancel()
        toast = ToastMessage(text: text, isError: isError)
        toastTask = Task {
            try? await Task.sleep(for: .seconds(3.5))
            if !Task.isCancelled {
                self.toast = nil
            }
        }
    }

    // MARK: - Auth

    private func handleAuthChange(_ nextUser: User?) async {
        playerListener?.remove(); playerListener = nil
        errorsListener?.remove(); errorsListener = nil
        alliancesListener?.remove(); alliancesListener = nil

        user = nextUser
        authLoading = false

        guard let nextUser else {
            profile = .empty()
            errorNotes = []
            alliances = []
            allianceMembers = [:]
            cloudQuestionsByLeaf = [:]
            loadedCloudLeaves.removeAll()
            return
        }

        authError = nil
        do {
            let ensured = try await service.ensurePlayerProfile(
                uid: nextUser.uid,
                displayName: nextUser.displayName ?? "Guardião Legislativo",
                photoURL: nextUser.photoURL?.absoluteString,
                allLeaves: allLeaves,
                tree: tree
            )
            profile = normalizeLegacyITNodes(ensured)

            playerListener = service.listenPlayer(uid: nextUser.uid) { [weak self] updated in
                guard let self, let updated else { return }
                Task { @MainActor in
                    self.profile = self.normalizeLegacyITNodes(updated)
                }
            }
            errorsListener = service.listenErrorNotes(uid: nextUser.uid) { [weak self] notes in
                Task { @MainActor in
                    self?.errorNotes = notes
                }
            }
            alliancesListener = service.listenAlliances(uid: nextUser.uid) { [weak self] list in
                Task { @MainActor in
                    self?.alliances = list
                    await self?.refreshAllianceMembers(for: list)
                }
            }
        } catch {
            authError = error.localizedDescription
            showToast("Erro ao sincronizar perfil: \(error.localizedDescription)", isError: true)
        }
    }

    func signInWithGoogle() async {
        guard !signingIn else { return }
        signingIn = true
        authError = nil
        defer { signingIn = false }
        do {
            let signedUser = try await service.signInWithGoogle()
            showToast("Bem-vindo(a), \(signedUser.displayName ?? "Guardião")!")
        } catch {
            authError = error.localizedDescription
        }
    }

    func signOut() {
        do {
            try service.signOut()
            showToast("Sessão encerrada.")
        } catch {
            showToast(error.localizedDescription, isError: true)
        }
    }

    private func refreshAllianceMembers(for list: [Alliance]) async {
        let uids = Array(Set(list.flatMap { $0.memberIds }))
        guard !uids.isEmpty else { return }
        let fetched = await service.fetchPlayersByIds(uids)
        var next = allianceMembers
        for p in fetched { next[p.uid] = normalizeLegacyITNodes(p) }
        allianceMembers = next
    }

    private func normalizeLegacyITNodes(_ raw: PlayerProfile) -> PlayerProfile {
        var copy = raw
        for leaf in allLeaves where copy.nodes[leaf.id] == nil {
            copy.nodes[leaf.id] = .empty
        }
        for id in ["l-3-3-1", "l-3-3-2"] {
            if var n = copy.nodes[id], n.status == "mastered", n.attempts == 0, n.lastReviewedMs == nil {
                n.status = "not_started"
                n.srsStage = 0
                copy.nodes[id] = n
            }
        }
        copy.hideDispensedIT = false
        copy.activePhase = "fase1"
        return copy
    }

    // MARK: - Stats & Questions

    func nodeStats(for node: EditalNode, targetProfile: PlayerProfile? = nil) -> NodeStats {
        let p = targetProfile ?? profile
        let leaves = node.allLeaves
        var mastered = 0
        var inProgress = 0
        var attempts = 0
        var correct = 0
        for leaf in leaves {
            guard let lp = p.nodes[leaf.id] else { continue }
            if lp.status == "mastered" { mastered += 1 }
            else if lp.status == "in_progress" { inProgress += 1 }
            attempts += max(0, lp.attempts)
            correct += max(0, lp.correct)
        }
        let total = leaves.count
        let pct = total > 0 ? Int((Double(mastered) / Double(total) * 100).rounded()) : 0
        let accuracy = attempts > 0 ? Int((Double(correct) / Double(attempts) * 100).rounded()) : 0
        let status: String
        if total > 0 && mastered == total { status = "mastered" }
        else if mastered > 0 || inProgress > 0 || attempts > 0 { status = "in_progress" }
        else { status = "not_started" }
        return NodeStats(total: total, mastered: mastered, inProgress: inProgress, attempts: attempts, correct: correct, pct: pct, accuracy: accuracy, status: status)
    }

    var dueReviewLeaves: [EditalNode] {
        let nowMs = Date().timeIntervalSince1970 * 1000
        return allLeaves.filter { leaf in
            guard let lp = profile.nodes[leaf.id], lp.status == "mastered" else { return false }
            guard let next = lp.nextReviewAtMs else { return true }
            return next <= nowMs
        }
    }

    var masteredLeaves: [EditalNode] {
        allLeaves.filter { profile.nodes[$0.id]?.status == "mastered" }
    }

    func pool(for leafId: String) -> [QuestionItem] {
        let local = offlineQuestions[leafId] ?? []
        let cloud = cloudQuestionsByLeaf[leafId] ?? []
        var seen = Set<String>()
        var merged: [QuestionItem] = []
        for q in local + cloud {
            let key = q.question.trimmingCharacters(in: .whitespacesAndNewlines)
                .lowercased()
                .components(separatedBy: .whitespacesAndNewlines)
                .filter { !$0.isEmpty }
                .joined(separator: " ")
            if seen.insert(key).inserted {
                merged.append(q)
            }
        }
        return merged
    }

    func ensureCloudQuestions(for leafId: String) async {
        guard user != nil, !loadedCloudLeaves.contains(leafId) else { return }
        loadedCloudLeaves.insert(leafId)
        loadingCloudLeaves.insert(leafId)
        defer { loadingCloudLeaves.remove(leafId) }
        do {
            let items = try await service.fetchCloudQuestionsForLeaf(leafId)
            cloudQuestionsByLeaf[leafId] = items
        } catch {
            loadedCloudLeaves.remove(leafId)
        }
    }

    // MARK: - Actions

    func recordAnswer(leafId: String, question: QuestionItem, chosenIndex: Int, isReview: Bool) async {
        guard let uid = user?.uid else { return }
        let isCorrect = chosenIndex == question.correctIndex
        let existing = profile.nodes[leafId] ?? .empty
        let nextAttempts = existing.attempts + 1
        let nextCorrect = existing.correct + (isCorrect ? 1 : 0)
        let accuracy = Int((Double(nextCorrect) / Double(nextAttempts) * 100).rounded())
        let nowMs = Date().timeIntervalSince1970 * 1000

        let qHash = question.stableHash
        var nextHashes = existing.answeredHashes ?? []
        if !nextHashes.contains(qHash) {
            nextHashes.append(qHash)
            if nextHashes.count > 500 {
                nextHashes = Array(nextHashes.suffix(500))
            }
        }

        var nextStatus = existing.status
        var nextSrsStage = existing.srsStage
        var nextReviewAtMs = existing.nextReviewAtMs
        var newlyMastered = false

        if !isReview {
            if nextAttempts >= profile.goalQty && accuracy >= profile.goalPct {
                if existing.status != "mastered" { newlyMastered = true }
                nextStatus = "mastered"
                nextSrsStage = max(nextSrsStage, 0)
                nextReviewAtMs = Gamification.computeNextReviewMs(stage: nextSrsStage, baseMs: nowMs)
            } else if existing.status != "mastered" {
                nextStatus = "in_progress"
            }
        } else {
            nextSrsStage = isCorrect ? min(5, nextSrsStage + 1) : 0
            nextReviewAtMs = Gamification.computeNextReviewMs(stage: nextSrsStage, baseMs: nowMs)
        }

        let nextStreak = isCorrect ? profile.streak + 1 : 0
        let nextMaxStreak = max(profile.maxStreak, nextStreak)
        let mult = Gamification.comboMultiplier(forStreak: nextStreak)
        let gainedXp = isCorrect ? Int((Double(isReview ? 15 : 20) * mult).rounded()) + (newlyMastered ? 120 : 0) : 3

        let oldLevel = Gamification.levelInfo(forXp: profile.xp).level
        let newXp = profile.xp + gainedXp
        let newLevel = Gamification.levelInfo(forXp: newXp).level

        var nextProfile = profile
        nextProfile.uid = uid
        nextProfile.xp = newXp
        nextProfile.streak = nextStreak
        nextProfile.maxStreak = nextMaxStreak
        nextProfile.nodes[leafId] = LeafProgress(
            status: nextStatus,
            attempts: nextAttempts,
            correct: nextCorrect,
            srsStage: nextSrsStage,
            lastReviewedMs: nowMs,
            nextReviewAtMs: nextReviewAtMs,
            answeredHashes: nextHashes
        )

        var toUnlock: [String] = []
        if isCorrect { toUnlock.append("first_hit") }
        if nextStreak >= 5 { toUnlock.append("combo_5") }
        if nextStreak >= 10 { toUnlock.append("combo_10") }
        if newlyMastered {
            toUnlock.append("first_master")
            if accuracy == 100 { toUnlock.append("perfect_100") }
            showToast("Subtópico DOMINADO! +120 XP bônus!")
        }
        if isReview { toUnlock.append("review_guardian") }
        for branch in tree?.children ?? [] {
            let bLeaves = branch.allLeaves
            if !bLeaves.isEmpty && bLeaves.allSatisfy({ nextProfile.nodes[$0.id]?.status == "mastered" }) {
                toUnlock.append("branch_master")
            }
        }
        for id in toUnlock where !nextProfile.achievements.contains(id) {
            nextProfile.achievements.append(id)
            if let def = Gamification.achievements.first(where: { $0.id == id }), !newlyMastered {
                showToast("Medalha: \(def.icon) \(def.title)!")
            }
        }
        if newLevel > oldLevel {
            showToast("Subiu para o Nível \(newLevel): \(Gamification.levelInfo(forXp: newXp).title)!")
        }

        profile = nextProfile
        do {
            try await service.savePlayerProfile(nextProfile, tree: tree)
            if !isCorrect {
                try await service.upsertErrorNote(ownerId: uid, leafId: leafId, question: question, chosenIndex: chosenIndex)
            }
        } catch {
            showToast("Erro ao salvar resposta: \(error.localizedDescription)", isError: true)
        }
    }

    func resetLeaf(_ leafId: String) async {
        guard user != nil else { return }
        var next = profile
        next.nodes[leafId] = .empty
        profile = next
        do {
            try await service.savePlayerProfile(next, tree: tree)
            showToast("Tentativa do subtópico reiniciada.")
        } catch {
            showToast("Erro ao reiniciar: \(error.localizedDescription)", isError: true)
        }
    }

    func updateGoal(qty: Int, pct: Int) async -> Bool {
        guard let uid = user?.uid else { return false }
        let previous = profile
        let safeQty = max(1, min(200, qty))
        let safePct = max(10, min(100, pct))
        var next = profile
        next.goalQty = safeQty
        next.goalPct = safePct
        profile = next
        do {
            try await service.savePlayerGoal(uid: uid, qty: safeQty, pct: safePct)
            showToast("Nova meta salva: \(safeQty) questões (\(safePct)%)")
            return true
        } catch {
            profile = previous
            showToast("Não foi possível salvar a meta: \(error.localizedDescription)", isError: true)
            return false
        }
    }

    func updateDisplayName(_ name: String) async {
        guard user != nil else { return }
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else {
            showToast("Digite um nome válido.", isError: true)
            return
        }
        var next = profile
        next.displayName = String(trimmed.prefix(80))
        profile = next
        do {
            try await service.savePlayerProfile(next, tree: tree)
            showToast("Nome atualizado!")
        } catch {
            showToast("Erro ao salvar nome: \(error.localizedDescription)", isError: true)
        }
    }

    func updateMascot(_ mascotId: String) async {
        guard user != nil else { return }
        var next = profile
        next.mascotId = mascotId
        profile = next
        do {
            try await service.savePlayerProfile(next, tree: tree)
            showToast("Brasão atualizado!")
        } catch {
            showToast("Erro ao salvar brasão: \(error.localizedDescription)", isError: true)
        }
    }

    func updateErrorNote(noteId: String, userNote: String?, resolved: Bool?) async {
        do {
            try await service.updateErrorNote(noteId: noteId, userNote: userNote, resolved: resolved)
            showToast("Caderno de Erros atualizado!")
        } catch {
            showToast("Erro ao atualizar nota: \(error.localizedDescription)", isError: true)
        }
    }

    func deleteErrorNote(noteId: String) async {
        do {
            try await service.deleteErrorNote(noteId: noteId)
            showToast("Erro removido do caderno.")
        } catch {
            showToast("Erro ao remover nota: \(error.localizedDescription)", isError: true)
        }
    }

    func createAlliance(name: String) async -> Alliance? {
        guard user != nil else { return nil }
        do {
            let alliance = try await service.createAlliance(creator: profile, name: name)
            var next = profile
            if !next.achievements.contains("alliance_maker") {
                next.achievements.append("alliance_maker")
                profile = next
                try? await service.savePlayerProfile(next, tree: tree)
            }
            showToast("Aliança criada! Código: \(alliance.inviteCode)")
            return alliance
        } catch {
            showToast(error.localizedDescription, isError: true)
            return nil
        }
    }

    func joinAlliance(code: String) async -> Alliance? {
        guard let uid = user?.uid else { return nil }
        do {
            let alliance = try await service.joinAlliance(uid: uid, rawCode: code)
            var next = profile
            if !next.achievements.contains("alliance_maker") {
                next.achievements.append("alliance_maker")
                profile = next
                try? await service.savePlayerProfile(next, tree: tree)
            }
            await refreshAllianceMembers(for: [alliance])
            showToast("Você entrou na aliança \"\(alliance.name)\"!")
            return alliance
        } catch {
            showToast(error.localizedDescription, isError: true)
            return nil
        }
    }

    func leaveAlliance(_ allianceId: String) async {
        guard let uid = user?.uid else { return }
        do {
            try await service.leaveAlliance(uid: uid, allianceId: allianceId)
            showToast("Você saiu da aliança.")
        } catch {
            showToast(error.localizedDescription, isError: true)
        }
    }

    func deleteAlliance(_ allianceId: String) async {
        do {
            try await service.deleteAlliance(allianceId: allianceId)
            showToast("Aliança encerrada.")
        } catch {
            showToast(error.localizedDescription, isError: true)
        }
    }
}
