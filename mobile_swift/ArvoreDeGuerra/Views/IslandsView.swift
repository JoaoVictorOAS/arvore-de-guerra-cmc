import SwiftUI

struct IslandsView: View {
    @EnvironmentObject private var store: GameStore

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 14) {
                    if let tree = store.tree {
                        let rootStats = store.nodeStats(for: tree)
                        let lvl = Gamification.levelInfo(forXp: store.profile.xp)
                        let mascot = Gamification.mascot(for: store.profile.mascotId)

                        VStack(alignment: .leading, spacing: 10) {
                            HStack {
                                Text(mascot.emoji).font(.title2)
                                VStack(alignment: .leading, spacing: 2) {
                                    Text("Nível \(lvl.level) • \(lvl.title)")
                                        .font(.subheadline.bold())
                                        .foregroundStyle(Theme.inkDark)
                                    Text("\(store.profile.xp) XP • Sequência \(store.profile.streak)")
                                        .font(.caption)
                                        .foregroundStyle(Theme.mutedInk)
                                }
                                Spacer()
                                Button {
                                    store.goalSheetPresented = true
                                } label: {
                                    Label("Meta \(store.profile.goalQty)/\(store.profile.goalPct)%", systemImage: "target")
                                        .font(.caption.weight(.semibold))
                                        .padding(.horizontal, 10)
                                        .padding(.vertical, 6)
                                        .background(Theme.gold.opacity(0.16))
                                        .foregroundStyle(Theme.inkDark)
                                        .clipShape(Capsule())
                                }
                            }
                            ProgressBarView(progress: Double(rootStats.pct) / 100.0, color: Theme.emerald)
                            HStack {
                                Text("Árvore: \(rootStats.mastered)/\(rootStats.total) subtópicos (\(rootStats.pct)%)")
                                Spacer()
                                Text("Acertos: \(rootStats.accuracy)%")
                            }
                            .font(.caption)
                            .foregroundStyle(Theme.mutedInk)
                        }
                        .gameCard()

                        ForEach(tree.children ?? []) { branch in
                            let st = store.nodeStats(for: branch)
                            let accent = Color(hex: branch.islandColor ?? "#1D7A42")
                            NavigationLink {
                                BranchSubtopicsView(branch: branch)
                            } label: {
                                VStack(alignment: .leading, spacing: 8) {
                                    HStack(alignment: .top, spacing: 10) {
                                        Text(branch.icon ?? "🏝️").font(.title2)
                                        VStack(alignment: .leading, spacing: 2) {
                                            if let islandName = branch.islandName {
                                                Text(islandName)
                                                    .font(.caption.bold())
                                                    .foregroundStyle(accent)
                                            }
                                            Text(branch.title)
                                                .font(.headline)
                                                .foregroundStyle(Theme.inkDark)
                                                .multilineTextAlignment(.leading)
                                        }
                                        Spacer()
                                        Text("\(st.pct)%")
                                            .font(.subheadline.bold())
                                            .foregroundStyle(accent)
                                    }
                                    if let sub = branch.subtitle {
                                        Text(sub)
                                            .font(.caption)
                                            .foregroundStyle(Theme.mutedInk)
                                            .lineLimit(2)
                                            .multilineTextAlignment(.leading)
                                    }
                                    ProgressBarView(progress: Double(st.pct) / 100.0, color: accent)
                                    HStack {
                                        Text("\(st.mastered)/\(st.total) dominados")
                                        Spacer()
                                        Text("\(st.attempts) resp. • \(st.accuracy)%")
                                    }
                                    .font(.caption2)
                                    .foregroundStyle(Theme.mutedInk)
                                }
                                .gameCard(border: accent.opacity(0.45))
                            }
                            .buttonStyle(.plain)
                        }
                    } else {
                        Text("Edital não encontrado.")
                            .foregroundStyle(Theme.mutedInk)
                            .gameCard()
                    }
                }
                .padding(16)
            }
            .background(Theme.parchmentBg.ignoresSafeArea())
            .navigationTitle("Ilhas")
            .navigationBarTitleDisplayMode(.large)
        }
    }
}

struct BranchSubtopicsView: View {
    @EnvironmentObject private var store: GameStore
    let branch: EditalNode

    var body: some View {
        ScrollView {
            VStack(spacing: 12) {
                let accent = Color(hex: branch.islandColor ?? "#1D7A42")
                ForEach(branch.children ?? []) { topic in
                    let st = store.nodeStats(for: topic)
                    NavigationLink {
                        TopicLeavesView(topic: topic, accent: accent)
                    } label: {
                        VStack(alignment: .leading, spacing: 8) {
                            HStack {
                                VStack(alignment: .leading, spacing: 2) {
                                    if let ref = topic.editalRef {
                                        Text(ref).font(.caption2.bold()).foregroundStyle(accent)
                                    }
                                    Text(topic.title)
                                        .font(.subheadline.bold())
                                        .foregroundStyle(Theme.inkDark)
                                        .multilineTextAlignment(.leading)
                                }
                                Spacer()
                                Image(systemName: "chevron.right")
                                    .font(.caption.weight(.semibold))
                                    .foregroundStyle(Theme.mutedInk)
                            }
                            ProgressBarView(progress: Double(st.pct) / 100.0, color: accent)
                            HStack {
                                Text("\(st.mastered)/\(st.total) dominados")
                                Spacer()
                                Text("Acertos: \(st.accuracy)%")
                            }
                            .font(.caption2)
                            .foregroundStyle(Theme.mutedInk)
                        }
                        .gameCard()
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(16)
        }
        .background(Theme.parchmentBg.ignoresSafeArea())
        .navigationTitle(branch.islandName ?? branch.title)
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct TopicLeavesView: View {
    @EnvironmentObject private var store: GameStore
    let topic: EditalNode
    let accent: Color

    var body: some View {
        ScrollView {
            VStack(spacing: 10) {
                ForEach(topic.children ?? []) { leaf in
                    let lp = store.profile.nodes[leaf.id] ?? .empty
                    let acc = lp.attempts > 0 ? Int((Double(lp.correct) / Double(lp.attempts) * 100).rounded()) : 0
                    NavigationLink {
                        ArenaView(leaf: leaf)
                    } label: {
                        HStack(spacing: 10) {
                            VStack(alignment: .leading, spacing: 4) {
                                HStack(spacing: 6) {
                                    StatusPill(status: lp.status)
                                    if let ref = leaf.editalRef {
                                        Text(ref).font(.caption2).foregroundStyle(Theme.mutedInk)
                                    }
                                }
                                Text(leaf.title)
                                    .font(.subheadline.weight(.semibold))
                                    .foregroundStyle(Theme.inkDark)
                                    .multilineTextAlignment(.leading)
                                Text("\(lp.attempts)/\(store.profile.goalQty) questões • \(acc)% acerto")
                                    .font(.caption)
                                    .foregroundStyle(Theme.mutedInk)
                            }
                            Spacer()
                            Image(systemName: "play.circle.fill")
                                .font(.title2)
                                .foregroundStyle(lp.status == "mastered" ? Theme.emerald : accent)
                        }
                        .gameCard()
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(16)
        }
        .background(Theme.parchmentBg.ignoresSafeArea())
        .navigationTitle(topic.title)
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct ArenaView: View {
    @EnvironmentObject private var store: GameStore
    let leaf: EditalNode

    @State private var reviewMode: Bool
    @State private var cursor = 0
    @State private var selectedIndex: Int?
    @State private var lockedQuestion: QuestionItem?
    @State private var skippedHashes: [String] = []
    @State private var showTheory = false

    init(leaf: EditalNode, initialReviewMode: Bool = false) {
        self.leaf = leaf
        _reviewMode = State(initialValue: initialReviewMode)
    }

    private let letters = ["A", "B", "C", "D"]

    private var leafProg: LeafProgress {
        store.profile.nodes[leaf.id] ?? .empty
    }

    private var pool: [QuestionItem] {
        store.pool(for: leaf.id)
    }

    private var unansweredPool: [QuestionItem] {
        let answered = Set(leafProg.answeredHashes ?? [])
        return pool.filter { !answered.contains($0.stableHash) }
    }

    private var currentQuestion: QuestionItem? {
        if let lockedQuestion { return lockedQuestion }
        if reviewMode {
            return pool.isEmpty ? nil : pool[cursor % pool.count]
        }
        let unanswered = unansweredPool
        guard !unanswered.isEmpty else { return nil }
        let skipped = Set(skippedHashes)
        let unskipped = unanswered.filter { !skipped.contains($0.stableHash) }
        return unskipped.first ?? unanswered[cursor % unanswered.count]
    }

    var body: some View {
        ScrollView {
            VStack(spacing: 14) {
                headerCard
                if let q = currentQuestion {
                    questionCard(q)
                } else {
                    emptyCard
                }
            }
            .padding(16)
        }
        .background(Theme.parchmentBg.ignoresSafeArea())
        .navigationTitle(leaf.title)
        .navigationBarTitleDisplayMode(.inline)
        .task(id: leaf.id) {
            await store.ensureCloudQuestions(for: leaf.id)
        }
        .sheet(isPresented: $showTheory) {
            if let scroll = leaf.theoryScroll {
                TheoryScrollSheet(title: leaf.title, scroll: scroll)
            }
        }
    }

    private var headerCard: some View {
        let acc = leafProg.attempts > 0 ? Int((Double(leafProg.correct) / Double(leafProg.attempts) * 100).rounded()) : 0
        let qtyProgress = min(1.0, Double(leafProg.attempts) / Double(max(1, store.profile.goalQty)))
        return VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 8) {
                if reviewMode {
                    Text("Revisão SRS")
                        .font(.caption.bold())
                        .padding(.horizontal, 8).padding(.vertical, 3)
                        .background(Theme.sapphire.opacity(0.15))
                        .foregroundStyle(Theme.sapphire)
                        .clipShape(Capsule())
                }
                StatusPill(status: leafProg.status)
                Spacer()
                if leaf.theoryScroll != nil {
                    Button { showTheory = true } label: {
                        Image(systemName: "book.closed.fill")
                    }
                    .buttonStyle(.bordered)
                    .tint(Theme.sapphire)
                }
                Button { store.goalSheetPresented = true } label: {
                    Image(systemName: "target")
                }
                .buttonStyle(.bordered)
                .tint(Theme.gold)
                Button {
                    selectedIndex = nil
                    lockedQuestion = nil
                    skippedHashes = []
                    cursor = 0
                    Task { await store.resetLeaf(leaf.id) }
                } label: {
                    Image(systemName: "arrow.counterclockwise")
                }
                .buttonStyle(.bordered)
                .tint(Theme.ruby)
            }

            ProgressBarView(progress: qtyProgress, color: leafProg.status == "mastered" ? Theme.emerald : Theme.sapphire)

            HStack {
                Text("Tentativas: \(leafProg.attempts)/\(store.profile.goalQty) • Acerto: \(acc)%")
                Spacer()
                Text("Meta: \(store.profile.goalQty) (\(store.profile.goalPct)%)")
            }
            .font(.caption)
            .foregroundStyle(Theme.mutedInk)
        }
        .gameCard()
    }

    @ViewBuilder
    private func questionCard(_ q: QuestionItem) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                if let diff = q.difficulty {
                    Text(diff.capitalized)
                        .font(.caption2.bold())
                        .padding(.horizontal, 8).padding(.vertical, 3)
                        .background(Theme.gold.opacity(0.15))
                        .foregroundStyle(Theme.inkDark)
                        .clipShape(Capsule())
                }
                Spacer()
                Text(q.source == "cloud" ? "Nuvem" : "Offline")
                    .font(.caption2)
                    .foregroundStyle(Theme.mutedInk)
            }

            Text(q.question)
                .font(.body.weight(.medium))
                .foregroundStyle(Theme.inkDark)

            VStack(spacing: 8) {
                ForEach(Array(q.options.enumerated()), id: \.offset) { idx, opt in
                    optionButton(q: q, idx: idx, text: opt)
                }
            }

            if selectedIndex != nil {
                VStack(alignment: .leading, spacing: 6) {
                    Text(selectedIndex == q.correctIndex ? "Resposta correta!" : "Resposta incorreta")
                        .font(.subheadline.bold())
                        .foregroundStyle(selectedIndex == q.correctIndex ? Theme.emerald : Theme.ruby)
                    Text(q.explanation)
                        .font(.footnote)
                        .foregroundStyle(Theme.inkDark)
                }
                .padding(12)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(Theme.parchmentBg)
                .clipShape(RoundedRectangle(cornerRadius: 10))

                Button {
                    selectedIndex = nil
                    lockedQuestion = nil
                    if reviewMode { cursor += 1 }
                } label: {
                    Text("Próxima questão")
                        .fontWeight(.semibold)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 12)
                        .background(Theme.emerald)
                        .foregroundStyle(.white)
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                }
            } else {
                Button {
                    let h = q.stableHash
                    if !skippedHashes.contains(h) { skippedHashes.append(h) }
                    if skippedHashes.count >= max(1, unansweredPool.count) {
                        skippedHashes = []
                        cursor += 1
                    }
                } label: {
                    Text("Pular questão")
                        .font(.subheadline.weight(.medium))
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 10)
                }
                .buttonStyle(.bordered)
                .tint(Theme.mutedInk)
            }
        }
        .gameCard()
    }

    private func optionButton(q: QuestionItem, idx: Int, text: String) -> some View {
        let isAnswered = selectedIndex != nil
        let isCorrect = idx == q.correctIndex
        let isSelected = idx == selectedIndex
        let bg: Color = {
            guard isAnswered else { return Theme.parchmentBg }
            if isCorrect { return Theme.emerald.opacity(0.18) }
            if isSelected { return Theme.ruby.opacity(0.18) }
            return Theme.parchmentBg
        }()
        let border: Color = {
            guard isAnswered else { return Theme.woodBorder.opacity(0.2) }
            if isCorrect { return Theme.emerald }
            if isSelected { return Theme.ruby }
            return Theme.woodBorder.opacity(0.2)
        }()

        return Button {
            guard selectedIndex == nil else { return }
            lockedQuestion = q
            selectedIndex = idx
            Task { await store.recordAnswer(leafId: leaf.id, question: q, chosenIndex: idx, isReview: reviewMode) }
        } label: {
            HStack(alignment: .top, spacing: 10) {
                Text(idx < letters.count ? letters[idx] : "?")
                    .font(.caption.bold())
                    .frame(width: 24, height: 24)
                    .background(border.opacity(0.2))
                    .clipShape(Circle())
                Text(text)
                    .font(.subheadline)
                    .multilineTextAlignment(.leading)
                    .foregroundStyle(Theme.inkDark)
                Spacer(minLength: 0)
            }
            .padding(10)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(bg)
            .clipShape(RoundedRectangle(cornerRadius: 10))
            .overlay(RoundedRectangle(cornerRadius: 10).stroke(border, lineWidth: 1.3))
        }
        .disabled(isAnswered)
    }

    private var emptyCard: some View {
        VStack(spacing: 12) {
            if store.loadingCloudLeaves.contains(leaf.id) {
                ProgressView()
                Text("Buscando questões na nuvem...")
                    .font(.subheadline)
                    .foregroundStyle(Theme.mutedInk)
            } else {
                Text("Você já respondeu todas as \(pool.count) questões disponíveis neste subtópico.")
                    .font(.subheadline)
                    .multilineTextAlignment(.center)
                    .foregroundStyle(Theme.inkDark)

                if !pool.isEmpty {
                    Button {
                        reviewMode = true
                        cursor = 0
                        selectedIndex = nil
                        lockedQuestion = nil
                    } label: {
                        Text("Revisar questões")
                            .fontWeight(.semibold)
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 12)
                            .background(Theme.sapphire)
                            .foregroundStyle(.white)
                            .clipShape(RoundedRectangle(cornerRadius: 10))
                    }
                }
            }
        }
        .gameCard()
    }
}

struct TheoryScrollSheet: View {
    @Environment(\.dismiss) private var dismiss
    let title: String
    let scroll: TheoryScroll

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    Text(scroll.summary).font(.body).foregroundStyle(Theme.inkDark).gameCard()
                    if !scroll.keyPoints.isEmpty {
                        VStack(alignment: .leading, spacing: 6) {
                            Text("Pontos-chave").font(.headline).foregroundStyle(Theme.inkDark)
                            ForEach(scroll.keyPoints, id: \.self) { pt in
                                Text("• \(pt)").font(.subheadline).foregroundStyle(Theme.inkDark)
                            }
                        }
                        .gameCard()
                    }
                    if let mnemonic = scroll.mnemonic, !mnemonic.isEmpty {
                        VStack(alignment: .leading, spacing: 4) {
                            Text("Mnemônico").font(.headline).foregroundStyle(Theme.gold)
                            Text(mnemonic).font(.subheadline).foregroundStyle(Theme.inkDark)
                        }
                        .gameCard(border: Theme.gold)
                    }
                    if let trap = scroll.examTrap, !trap.isEmpty {
                        VStack(alignment: .leading, spacing: 4) {
                            Text("Pegadinha de prova").font(.headline).foregroundStyle(Theme.ruby)
                            Text(trap).font(.subheadline).foregroundStyle(Theme.inkDark)
                        }
                        .gameCard(border: Theme.ruby)
                    }
                }
                .padding(16)
            }
            .background(Theme.parchmentBg.ignoresSafeArea())
            .navigationTitle(title)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Fechar") { dismiss() }
                }
            }
        }
    }
}

struct ProgressBarView: View {
    let progress: Double
    let color: Color

    var body: some View {
        GeometryReader { geo in
            ZStack(alignment: .leading) {
                Capsule().fill(Theme.trackBg)
                Capsule()
                    .fill(color)
                    .frame(width: max(0, min(1, progress)) * geo.size.width)
            }
        }
        .frame(height: 8)
    }
}

struct StatusPill: View {
    let status: String

    var body: some View {
        let (label, color): (String, Color) = {
            switch status {
            case "mastered": return ("Dominado", Theme.emerald)
            case "in_progress": return ("Em curso", Theme.sapphire)
            default: return ("Novo", Theme.mutedInk)
            }
        }()
        Text(label)
            .font(.caption2.bold())
            .padding(.horizontal, 8)
            .padding(.vertical, 3)
            .background(color.opacity(0.15))
            .foregroundStyle(color)
            .clipShape(Capsule())
    }
}
