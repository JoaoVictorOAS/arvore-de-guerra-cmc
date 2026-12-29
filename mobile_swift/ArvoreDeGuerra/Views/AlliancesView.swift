import SwiftUI
import UIKit

struct AlliancesView: View {
    @EnvironmentObject private var store: GameStore

    enum DiffFilter: String, CaseIterable {
        case all = "all"
        case meAhead = "me_ahead"
        case rivalAhead = "rival_ahead"
        case bothMastered = "both_mastered"
        case bothPending = "both_pending"

        func label(multi: Bool) -> String {
            switch self {
            case .all: return "Todos"
            case .meAhead: return "Você na frente"
            case .rivalAhead: return multi ? "Grupo na frente" : "Amigo na frente"
            case .bothMastered: return multi ? "Todos dominaram" : "Ambos dominaram"
            case .bothPending: return multi ? "Falta a todos" : "Falta aos dois"
            }
        }
    }

    struct Participant: Identifiable {
        var id: String { player.uid.isEmpty ? "__me__" : player.uid }
        let player: PlayerProfile
        let isMe: Bool
        let color: Color
        let shortName: String
        let rootStats: NodeStats
    }

    @State private var newAllianceName = ""
    @State private var joinCode = ""
    @State private var selectedAllianceId = "all"
    @State private var selectedRivalUids: [String] = []
    @State private var diffFilter: DiffFilter = .all
    @State private var onlyNonZero = true

    private let meColor = Theme.sapphire
    private let rivalPalette: [Color] = [
        Theme.gold, Theme.emerald, Theme.ruby,
        Color(hex: "#7B3F74"), Color(hex: "#1F7A7A"), Color(hex: "#8C5A2B")
    ]

    private var activeAlliance: Alliance? {
        selectedAllianceId == "all" ? nil : store.alliances.first { $0.id == selectedAllianceId }
    }

    private var visibleRivals: [PlayerProfile] {
        store.allianceMembers.values
            .filter { m in
                guard !m.uid.isEmpty, m.uid != store.profile.uid else { return false }
                if let activeAlliance, !activeAlliance.memberIds.contains(m.uid) { return false }
                return true
            }
            .sorted { $0.xp > $1.xp }
    }

    private var selectedRivals: [PlayerProfile] {
        let chosen = Set(selectedRivalUids)
        return visibleRivals.filter { chosen.contains($0.uid) }
    }

    private var participants: [Participant] {
        guard let tree = store.tree else { return [] }
        let me = Participant(
            player: store.profile,
            isMe: true,
            color: meColor,
            shortName: "Você",
            rootStats: store.nodeStats(for: tree, targetProfile: store.profile)
        )
        let rivals = selectedRivals.map { r in
            let idx = visibleRivals.firstIndex(where: { $0.uid == r.uid }) ?? 0
            return Participant(
                player: r,
                isMe: false,
                color: rivalPalette[idx % rivalPalette.count],
                shortName: shortName(r.displayName),
                rootStats: store.nodeStats(for: tree, targetProfile: r)
            )
        }
        return [me] + rivals
    }

    private var rankById: [String: Int] {
        let sorted = participants.sorted { a, b in
            if a.rootStats.pct != b.rootStats.pct { return a.rootStats.pct > b.rootStats.pct }
            if a.player.xp != b.player.xp { return a.player.xp > b.player.xp }
            return a.rootStats.accuracy > b.rootStats.accuracy
        }
        var map: [String: Int] = [:]
        for (i, p) in sorted.enumerated() {
            if i > 0 {
                let prev = sorted[i - 1]
                if prev.rootStats.pct == p.rootStats.pct && prev.player.xp == p.player.xp && prev.rootStats.accuracy == p.rootStats.accuracy {
                    map[p.id] = map[prev.id]
                    continue
                }
            }
            map[p.id] = i + 1
        }
        return map
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 14) {
                    createJoinSection
                    if !store.alliances.isEmpty {
                        alliancesListSection
                    }
                    comparisonSection
                }
                .padding(16)
            }
            .background(Theme.parchmentBg.ignoresSafeArea())
            .navigationTitle("Alianças")
            .onChange(of: store.alliances) { _, list in
                if selectedAllianceId != "all" && !list.contains(where: { $0.id == selectedAllianceId }) {
                    selectedAllianceId = "all"
                }
                syncSelectedRivals()
            }
            .onChange(of: store.allianceMembers) { _, _ in
                syncSelectedRivals()
            }
            .onChange(of: selectedAllianceId) { _, _ in
                syncSelectedRivals()
            }
            .onAppear {
                syncSelectedRivals()
            }
        }
    }

    private var createJoinSection: some View {
        VStack(spacing: 12) {
            VStack(alignment: .leading, spacing: 8) {
                Text("Criar aliança").font(.headline).foregroundStyle(Theme.inkDark)
                HStack {
                    TextField("Nome do grupo", text: $newAllianceName)
                        .textFieldStyle(.roundedBorder)
                    Button("Criar") {
                        let name = newAllianceName
                        Task {
                            if await store.createAlliance(name: name) != nil {
                                newAllianceName = ""
                            }
                        }
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(Theme.emerald)
                }
            }
            .gameCard()

            VStack(alignment: .leading, spacing: 8) {
                Text("Entrar com código").font(.headline).foregroundStyle(Theme.inkDark)
                HStack {
                    TextField("Código de convite", text: $joinCode)
                        .textInputAutocapitalization(.characters)
                        .autocorrectionDisabled()
                        .textFieldStyle(.roundedBorder)
                    Button("Entrar") {
                        let code = joinCode
                        Task {
                            if await store.joinAlliance(code: code) != nil {
                                joinCode = ""
                            }
                        }
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(Theme.sapphire)
                }
            }
            .gameCard()
        }
    }

    private var alliancesListSection: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("Suas alianças (\(store.alliances.count))")
                .font(.headline)
                .foregroundStyle(Theme.inkDark)
            ForEach(store.alliances) { a in
                let isCreator = store.user?.uid == a.creatorId
                let mascot = Gamification.mascot(for: a.creatorMascot)
                HStack {
                    VStack(alignment: .leading, spacing: 2) {
                        HStack(spacing: 6) {
                            Text(mascot.emoji)
                            Text(a.name).font(.subheadline.weight(.semibold)).foregroundStyle(Theme.inkDark)
                        }
                        Text("Código: \(a.inviteCode) • \(a.memberIds.count)/20")
                            .font(.caption)
                            .foregroundStyle(Theme.mutedInk)
                    }
                    Spacer()
                    Button {
                        UIPasteboard.general.string = a.inviteCode
                        store.showToast("Código \(a.inviteCode) copiado!")
                    } label: {
                        Image(systemName: "doc.on.doc")
                    }
                    .buttonStyle(.bordered)
                    .tint(Theme.gold)

                    if isCreator {
                        Button(role: .destructive) {
                            Task { await store.deleteAlliance(a.id) }
                        } label: {
                            Image(systemName: "trash")
                        }
                        .buttonStyle(.bordered)
                    } else {
                        Button {
                            Task { await store.leaveAlliance(a.id) }
                        } label: {
                            Image(systemName: "rectangle.portrait.and.arrow.right")
                        }
                        .buttonStyle(.bordered)
                    }
                }
                .gameCard()
            }
        }
    }

    private var comparisonSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text("Comparar árvores").font(.headline).foregroundStyle(Theme.inkDark)
                Spacer()
                if store.alliances.count > 1 {
                    Picker("Grupo", selection: $selectedAllianceId) {
                        Text("Todos os grupos").tag("all")
                        ForEach(store.alliances) { a in
                            Text(a.name).tag(a.id)
                        }
                    }
                    .pickerStyle(.menu)
                }
            }

            if visibleRivals.isEmpty {
                Text(activeAlliance != nil
                     ? "Nenhum outro jogador neste grupo ainda."
                     : "Compartilhe seu código de convite para comparar árvores com amigos.")
                    .font(.subheadline)
                    .foregroundStyle(Theme.mutedInk)
                    .gameCard()
            } else {
                memberPicker
                rankingCards
                branchBars
                subtopicTable
            }
        }
    }

    private var memberPicker: some View {
        VStack(alignment: .leading, spacing: 8) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 8) {
                    ForEach(Array(visibleRivals.enumerated()), id: \.element.uid) { idx, r in
                        let active = selectedRivalUids.contains(r.uid)
                        let color = rivalPalette[idx % rivalPalette.count]
                        let lvl = Gamification.levelInfo(forXp: r.xp).level
                        Button {
                            toggleRival(r.uid)
                        } label: {
                            HStack(spacing: 5) {
                                Circle().fill(color).frame(width: 8, height: 8)
                                Text(Gamification.mascot(for: r.mascotId).emoji)
                                Text("\(shortName(r.displayName)) (Nv. \(lvl))")
                                    .font(.caption.weight(.semibold))
                                if active {
                                    Image(systemName: "checkmark").font(.caption2.bold())
                                }
                            }
                            .padding(.horizontal, 10).padding(.vertical, 6)
                            .background(active ? color.opacity(0.18) : Theme.cardBg)
                            .foregroundStyle(Theme.inkDark)
                            .clipShape(Capsule())
                            .overlay(Capsule().stroke(active ? color : Theme.woodBorder.opacity(0.25), lineWidth: 1.2))
                        }
                    }
                }
            }

            if visibleRivals.count > 1 {
                HStack(spacing: 8) {
                    Text("\(selectedRivals.count)/\(visibleRivals.count) selecionados")
                        .font(.caption)
                        .foregroundStyle(Theme.mutedInk)
                    Spacer()
                    Button("Todos") { selectedRivalUids = visibleRivals.map { $0.uid } }
                        .font(.caption.weight(.semibold))
                        .buttonStyle(.bordered)
                        .disabled(selectedRivals.count == visibleRivals.count)
                    Button("Só 1") {
                        if let first = visibleRivals.first { selectedRivalUids = [first.uid] }
                    }
                    .font(.caption.weight(.semibold))
                    .buttonStyle(.bordered)
                    .disabled(selectedRivals.count <= 1)
                }
            }
        }
        .gameCard()
    }

    private var rankingCards: some View {
        VStack(spacing: 10) {
            ForEach(participants) { p in
                let rank = rankById[p.id] ?? 1
                let lvl = Gamification.levelInfo(forXp: p.player.xp)
                let answeredTotal = p.player.nodes.values.reduce(0) { $0 + $1.attempts }
                VStack(alignment: .leading, spacing: 8) {
                    HStack {
                        Text(Gamification.mascot(for: p.player.mascotId).emoji).font(.title3)
                        Circle().fill(p.color).frame(width: 9, height: 9)
                        VStack(alignment: .leading, spacing: 1) {
                            Text("\(p.player.displayName)\(p.isMe ? " (você)" : "")")
                                .font(.subheadline.bold())
                                .foregroundStyle(Theme.inkDark)
                            Text("Nv. \(lvl.level) • \(lvl.title)")
                                .font(.caption2)
                                .foregroundStyle(Theme.mutedInk)
                        }
                        Spacer()
                        Text("#\(rank)")
                            .font(.caption.bold())
                            .padding(.horizontal, 8).padding(.vertical, 4)
                            .background((rank == 1 ? Theme.emerald : Theme.mutedInk).opacity(0.16))
                            .foregroundStyle(rank == 1 ? Theme.emerald : Theme.inkDark)
                            .clipShape(Capsule())
                    }
                    HStack {
                        statItem(value: "\(p.player.xp)", label: "XP")
                        Spacer()
                        statItem(value: "\(p.rootStats.pct)%", label: "árvore")
                        Spacer()
                        statItem(value: "\(p.rootStats.accuracy)%", label: "acertos")
                        Spacer()
                        statItem(value: "\(answeredTotal)", label: "respondidas")
                    }
                }
                .gameCard(border: p.color)
            }
        }
    }

    private var branchBars: some View {
        VStack(alignment: .leading, spacing: 10) {
            ForEach(store.tree?.children ?? []) { branch in
                VStack(alignment: .leading, spacing: 6) {
                    Text(branch.title)
                        .font(.subheadline.weight(.semibold))
                        .foregroundStyle(Theme.inkDark)
                    ForEach(participants) { p in
                        let st = store.nodeStats(for: branch, targetProfile: p.player)
                        HStack(spacing: 8) {
                            Circle().fill(p.color).frame(width: 8, height: 8)
                            Text(p.shortName)
                                .font(.caption)
                                .frame(width: 58, alignment: .leading)
                                .lineLimit(1)
                            ProgressBarView(progress: Double(st.pct) / 100.0, color: p.color)
                            Text("\(st.pct)% (\(st.accuracy)%)")
                                .font(.caption2.monospacedDigit())
                                .foregroundStyle(Theme.mutedInk)
                                .frame(width: 72, alignment: .trailing)
                        }
                    }
                }
                .gameCard()
            }
        }
    }

    private var subtopicTable: some View {
        let isMulti = selectedRivals.count > 1
        let rows = filteredLeafRows()
        return VStack(alignment: .leading, spacing: 10) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    ForEach(DiffFilter.allCases, id: \.self) { f in
                        let active = diffFilter == f
                        Button(f.label(multi: isMulti)) { diffFilter = f }
                            .font(.caption.weight(.semibold))
                            .padding(.horizontal, 10).padding(.vertical, 6)
                            .background(active ? Theme.emerald : Theme.cardBg)
                            .foregroundStyle(active ? .white : Theme.inkDark)
                            .clipShape(Capsule())
                            .overlay(Capsule().stroke(Theme.woodBorder.opacity(0.22), lineWidth: 1))
                    }
                }
            }

            Toggle("Não zerados", isOn: $onlyNonZero)
                .font(.subheadline.weight(.medium))
                .tint(Theme.emerald)
                .gameCard()

            if rows.isEmpty {
                Text("Nenhum subtópico corresponde ao filtro atual.")
                    .font(.subheadline)
                    .foregroundStyle(Theme.mutedInk)
                    .gameCard()
            } else {
                ForEach(rows, id: \.id) { leaf in
                    VStack(alignment: .leading, spacing: 6) {
                        Text(leaf.title)
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(Theme.inkDark)
                        ForEach(participants) { p in
                            let lp = p.player.nodes[leaf.id]
                            let att = lp?.attempts ?? 0
                            let cor = lp?.correct ?? 0
                            let acc = att > 0 ? Int((Double(cor) / Double(att) * 100).rounded()) : 0
                            let label = lp?.status == "mastered" ? "Dominado (\(att)q, \(acc)%)" : (att > 0 ? "\(att)q • \(acc)%" : "—")
                            HStack {
                                Circle().fill(p.color).frame(width: 7, height: 7)
                                Text(p.shortName).font(.caption2).foregroundStyle(Theme.mutedInk)
                                Spacer()
                                Text(label)
                                    .font(.caption2.weight(lp?.status == "mastered" ? .bold : .regular))
                                    .foregroundStyle(lp?.status == "mastered" ? Theme.emerald : Theme.inkDark)
                            }
                        }
                    }
                    .gameCard()
                }
            }
        }
    }

    private func statItem(value: String, label: String) -> some View {
        VStack(alignment: .leading, spacing: 1) {
            Text(value).font(.subheadline.bold()).foregroundStyle(Theme.inkDark)
            Text(label).font(.caption2).foregroundStyle(Theme.mutedInk)
        }
    }

    private func shortName(_ name: String) -> String {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        return trimmed.split(whereSeparator: { $0.isWhitespace }).first.map(String.init) ?? "Jogador"
    }

    private func syncSelectedRivals() {
        let allowed = Set(visibleRivals.map { $0.uid })
        let kept = selectedRivalUids.filter { allowed.contains($0) }
        if !kept.isEmpty {
            selectedRivalUids = kept
        } else {
            selectedRivalUids = visibleRivals.prefix(4).map { $0.uid }
        }
    }

    private func toggleRival(_ uid: String) {
        if selectedRivalUids.contains(uid) {
            guard selectedRivalUids.count > 1 else { return }
            selectedRivalUids.removeAll { $0 == uid }
        } else {
            selectedRivalUids.append(uid)
        }
    }

    private func compareProgress(_ a: LeafProgress?, _ b: LeafProgress?) -> Int {
        let am = a?.status == "mastered", bm = b?.status == "mastered"
        if am != bm { return am ? 1 : -1 }
        let aa = a?.attempts ?? 0, ba = b?.attempts ?? 0
        if aa != ba { return aa > ba ? 1 : -1 }
        let ac = a?.correct ?? 0, bc = b?.correct ?? 0
        if ac != bc { return ac > bc ? 1 : -1 }
        return 0
    }

    private func filteredLeafRows() -> [EditalNode] {
        guard !selectedRivals.isEmpty else { return [] }
        return store.allLeaves.filter { leaf in
            let myNode = store.profile.nodes[leaf.id]
            let meMaster = myNode?.status == "mastered"
            let myAttempts = myNode?.attempts ?? 0
            let rivalNodes = selectedRivals.map { $0.nodes[leaf.id] }
            let hasActivity = myAttempts > 0 || meMaster || rivalNodes.contains { ($0?.attempts ?? 0) > 0 || $0?.status == "mastered" }
            if onlyNonZero && !hasActivity { return false }

            switch diffFilter {
            case .all: return true
            case .meAhead: return rivalNodes.allSatisfy { compareProgress(myNode, $0) > 0 }
            case .rivalAhead: return rivalNodes.contains { compareProgress($0, myNode) > 0 }
            case .bothMastered: return meMaster && rivalNodes.allSatisfy { $0?.status == "mastered" }
            case .bothPending: return !meMaster && rivalNodes.allSatisfy { $0?.status != "mastered" }
            }
        }
    }
}
