import SwiftUI

func hashQuestionText(_ text: String) -> String {
    var h: Int32 = 5381
    let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
    let prefix = String(trimmed.prefix(300))
    for codeUnit in prefix.utf16 {
        h = (h &* 33) ^ Int32(codeUnit)
    }
    return "q_\(String(UInt32(bitPattern: h), radix: 36))"
}

struct TheoryScroll: Codable, Hashable {
    let summary: String
    let keyPoints: [String]
    let mnemonic: String?
    let examTrap: String?
}

struct EditalNode: Codable, Identifiable, Hashable {
    let id: String
    let title: String
    let subtitle: String?
    let icon: String?
    let islandName: String?
    let islandColor: String?
    let islandEdge: String?
    let editalRef: String?
    let phase: String?
    let dispensed: Bool?
    let theoryScroll: TheoryScroll?
    let children: [EditalNode]?

    var allLeaves: [EditalNode] {
        guard let children, !children.isEmpty else { return [self] }
        return children.flatMap { $0.allLeaves }
    }
}

struct QuestionItem: Codable, Identifiable, Hashable {
    let id: String?
    let question: String
    let options: [String]
    let correctIndex: Int
    let explanation: String
    let difficulty: String?
    let source: String?

    var stableHash: String { hashQuestionText(question) }
}

struct LeafProgress: Codable, Hashable {
    var status: String
    var attempts: Int
    var correct: Int
    var srsStage: Int
    var lastReviewedMs: Double?
    var nextReviewAtMs: Double?
    var answeredHashes: [String]?

    static let empty = LeafProgress(
        status: "not_started",
        attempts: 0,
        correct: 0,
        srsStage: 0,
        lastReviewedMs: nil,
        nextReviewAtMs: nil,
        answeredHashes: []
    )
}

struct BranchStat: Codable, Hashable {
    var total: Int
    var mastered: Int
    var attempts: Int
    var correct: Int
}

struct NodeStats: Hashable {
    let total: Int
    let mastered: Int
    let inProgress: Int
    let attempts: Int
    let correct: Int
    let pct: Int
    let accuracy: Int
    let status: String
}

struct PlayerProfile: Codable, Identifiable, Hashable {
    var id: String { uid }
    var uid: String
    var displayName: String
    var photoURL: String?
    var mascotId: String
    var xp: Int
    var streak: Int
    var maxStreak: Int
    var totalAttempts: Int
    var totalCorrect: Int
    var masteredCount: Int
    var goalQty: Int
    var goalPct: Int
    var hideDispensedIT: Bool
    var activePhase: String
    var achievements: [String]
    var nodes: [String: LeafProgress]
    var branchStats: [String: BranchStat]

    static func empty(uid: String = "", displayName: String = "Guardião Legislativo", photoURL: String? = nil) -> PlayerProfile {
        PlayerProfile(
            uid: uid,
            displayName: displayName,
            photoURL: photoURL,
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
            nodes: [:],
            branchStats: [:]
        )
    }
}

struct ErrorNote: Codable, Identifiable, Hashable {
    let id: String
    let ownerId: String
    let leafId: String
    let questionHash: String
    let question: String
    let correctAnswer: String
    let chosenWrong: String
    let explanation: String
    var userNote: String
    var missCount: Int
    var resolved: Bool
}

struct Alliance: Codable, Identifiable, Hashable {
    let id: String
    let inviteCode: String
    let name: String
    let creatorId: String
    let creatorName: String
    let creatorMascot: String
    let memberIds: [String]
    let status: String
}

struct MascotDef: Identifiable, Hashable {
    let id: String
    let name: String
    let emoji: String
    let title: String
    let accentHex: String
    let bgHex: String
}

struct AchievementDef: Identifiable, Hashable {
    let id: String
    let icon: String
    let title: String
    let desc: String
}

struct LevelInfo: Hashable {
    let level: Int
    let title: String
    let badge: String
    let minXp: Int
    let nextMinXp: Int?
    let progressPct: Int
}

enum Gamification {
    static let mascots: [MascotDef] = [
        MascotDef(id: "emerald", name: "Dragão Esmeralda", emoji: "🐲", title: "Guardião da Câmara", accentHex: "#1D7A42", bgHex: "#DCFCE7"),
        MascotDef(id: "gold", name: "Draco Dourado", emoji: "🐉", title: "Orador do Plenário", accentHex: "#BC831C", bgHex: "#FEF3C7"),
        MascotDef(id: "sapphire", name: "Coruja Safira", emoji: "🦉", title: "Escriba das Leis", accentHex: "#266088", bgHex: "#E0F2FE"),
        MascotDef(id: "ruby", name: "Fênix Rubi", emoji: "🦅", title: "Imparável no Combo", accentHex: "#B8422B", bgHex: "#FFE4E6"),
        MascotDef(id: "crystal", name: "Sábio Cristal", emoji: "🦄", title: "Mestre da Revisão", accentHex: "#0D9488", bgHex: "#CCFBF1"),
    ]

    static func mascot(for id: String) -> MascotDef {
        mascots.first { $0.id == id } ?? mascots[0]
    }

    static let patents: [(level: Int, minXp: Int, title: String, badge: String)] = [
        (1, 0, "Calouro Legislativo", "🥚"),
        (2, 200, "Auxiliar de Plenário", "🐣"),
        (3, 500, "Técnico Júnior", "🛡️"),
        (4, 1000, "Técnico Pleno", "⚔️"),
        (5, 1800, "Técnico Sênior", "🔥"),
        (6, 3000, "Comandante das Comissões", "👑"),
        (7, 4600, "Mestre da Câmara de Cuiabá", "🐲"),
    ]

    static func levelInfo(forXp xp: Int) -> LevelInfo {
        var currentIdx = 0
        for i in patents.indices where xp >= patents[i].minXp {
            currentIdx = i
        }
        let cur = patents[currentIdx]
        let next = currentIdx + 1 < patents.count ? patents[currentIdx + 1] : nil
        let pct: Int
        if let next {
            let span = max(1, next.minXp - cur.minXp)
            pct = min(100, max(0, Int(((Double(xp - cur.minXp) / Double(span)) * 100).rounded())))
        } else {
            pct = 100
        }
        return LevelInfo(level: cur.level, title: cur.title, badge: cur.badge, minXp: cur.minXp, nextMinXp: next?.minXp, progressPct: pct)
    }

    static func comboMultiplier(forStreak streak: Int) -> Double {
        if streak >= 10 { return 2.5 }
        if streak >= 5 { return 2.0 }
        if streak >= 3 { return 1.5 }
        return 1.0
    }

    static let srsIntervalDays = [1, 3, 7, 15, 30, 60]

    static func computeNextReviewMs(stage: Int, baseMs: Double = Date().timeIntervalSince1970 * 1000) -> Double {
        let safeStage = max(0, min(srsIntervalDays.count - 1, stage))
        return baseMs + Double(srsIntervalDays[safeStage]) * 24 * 60 * 60 * 1000
    }

    static let achievements: [AchievementDef] = [
        AchievementDef(id: "first_hit", icon: "🎯", title: "Primeiro Acerto", desc: "Acertou sua primeira questão na Arena."),
        AchievementDef(id: "combo_5", icon: "🔥", title: "Chama x5", desc: "Acertou 5 questões seguidas sem errar."),
        AchievementDef(id: "combo_10", icon: "⚡", title: "Dragão Imparável", desc: "Acertou 10 questões seguidas."),
        AchievementDef(id: "first_master", icon: "🌱", title: "Primeira Ilha Conquistada", desc: "Dominou seu primeiro subtópico."),
        AchievementDef(id: "perfect_100", icon: "💎", title: "Perfeição Cristalina", desc: "Dominou um subtópico com 100% de acerto."),
        AchievementDef(id: "branch_master", icon: "👑", title: "Soberano do Ramo", desc: "Dominou 100% dos subtópicos ativos de uma Ilha."),
        AchievementDef(id: "review_guardian", icon: "🛡️", title: "Guardião da Memória", desc: "Concluiu um treino rápido na Fila de Revisão."),
        AchievementDef(id: "alliance_maker", icon: "🤝", title: "Líder de Aliança", desc: "Criou ou entrou em uma aliança de estudos."),
    ]
}

enum Theme {
    static let parchmentBg = Color(hex: "#F6EFE2")
    static let cardBg = Color(hex: "#FFF9EE")
    static let inkDark = Color(hex: "#2B1B10")
    static let woodBorder = Color(hex: "#3B2414")
    static let emerald = Color(hex: "#1D7A42")
    static let sapphire = Color(hex: "#266088")
    static let gold = Color(hex: "#BC831C")
    static let ruby = Color(hex: "#B8422B")
    static let mutedInk = Color(hex: "#6D5440")
    static let trackBg = Color(hex: "#E5D8C3")
}

extension Color {
    init(hex: String) {
        let cleaned = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: cleaned).scanHexInt64(&int)
        let r, g, b: UInt64
        switch cleaned.count {
        case 6: (r, g, b) = ((int >> 16) & 0xFF, (int >> 8) & 0xFF, int & 0xFF)
        default: (r, g, b) = (43, 27, 16)
        }
        self.init(.sRGB, red: Double(r) / 255, green: Double(g) / 255, blue: Double(b) / 255, opacity: 1)
    }
}

struct GameCardModifier: ViewModifier {
    var borderColor: Color = Theme.woodBorder.opacity(0.22)
    func body(content: Content) -> some View {
        content
            .padding(14)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Theme.cardBg)
            .clipShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
            .overlay(RoundedRectangle(cornerRadius: 14, style: .continuous).stroke(borderColor, lineWidth: 1.5))
    }
}

extension View {
    func gameCard(border: Color = Theme.woodBorder.opacity(0.22)) -> some View {
        modifier(GameCardModifier(borderColor: border))
    }
}
