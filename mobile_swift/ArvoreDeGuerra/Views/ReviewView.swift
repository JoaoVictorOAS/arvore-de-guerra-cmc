import SwiftUI

struct ReviewView: View {
    @EnvironmentObject private var store: GameStore

    enum SubTab: String, CaseIterable { case srs = "Revisão", errors = "Erros" }
    enum ErrorFilter: String, CaseIterable { case open = "Pendentes", all = "Todos", resolved = "Superados" }

    @State private var subTab: SubTab = .srs
    @State private var errorFilter: ErrorFilter = .open
    @State private var editingId: String?
    @State private var noteDraft = ""

    private var filteredErrors: [ErrorNote] {
        store.errorNotes.filter { note in
            switch errorFilter {
            case .open: return !note.resolved
            case .resolved: return note.resolved
            case .all: return true
            }
        }
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 14) {
                    Picker("Seção", selection: $subTab) {
                        Text("Revisão (\(store.dueReviewLeaves.count))").tag(SubTab.srs)
                        Text("Erros (\(store.errorNotes.filter { !$0.resolved }.count))").tag(SubTab.errors)
                    }
                    .pickerStyle(.segmented)

                    if subTab == .srs {
                        srsSection
                    } else {
                        errorsSection
                    }
                }
                .padding(16)
            }
            .background(Theme.parchmentBg.ignoresSafeArea())
            .navigationTitle("Revisão")
        }
    }

    @ViewBuilder
    private var srsSection: some View {
        let mastered = store.masteredLeaves
        if mastered.isEmpty {
            VStack(spacing: 8) {
                Image(systemName: "shield").font(.largeTitle).foregroundStyle(Theme.mutedInk)
                Text("Nenhum subtópico dominado ainda")
                    .font(.subheadline)
                    .foregroundStyle(Theme.mutedInk)
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, 24)
            .gameCard()
        } else {
            let nowMs = Date().timeIntervalSince1970 * 1000
            ForEach(mastered) { leaf in
                let lp = store.profile.nodes[leaf.id] ?? .empty
                let isDue = lp.nextReviewAtMs == nil || (lp.nextReviewAtMs ?? 0) <= nowMs
                NavigationLink {
                    ArenaView(leaf: leaf, initialReviewMode: true)
                } label: {
                    HStack {
                        VStack(alignment: .leading, spacing: 4) {
                            HStack(spacing: 8) {
                                Text(isDue ? "Revisar agora" : "Próxima: \(formattedDate(lp.nextReviewAtMs))")
                                    .font(.caption.bold())
                                    .padding(.horizontal, 8).padding(.vertical, 3)
                                    .background((isDue ? Theme.gold : Theme.emerald).opacity(0.16))
                                    .foregroundStyle(isDue ? Theme.gold : Theme.emerald)
                                    .clipShape(Capsule())
                                Text("Estágio \(lp.srsStage)/5")
                                    .font(.caption)
                                    .foregroundStyle(Theme.mutedInk)
                            }
                            Text(leaf.title)
                                .font(.subheadline.weight(.semibold))
                                .foregroundStyle(Theme.inkDark)
                                .multilineTextAlignment(.leading)
                            Text("Acertos: \(lp.correct)/\(lp.attempts)")
                                .font(.caption)
                                .foregroundStyle(Theme.mutedInk)
                        }
                        Spacer()
                        Image(systemName: "chevron.right")
                            .foregroundStyle(Theme.mutedInk)
                    }
                    .gameCard(border: isDue ? Theme.gold : Theme.woodBorder.opacity(0.22))
                }
                .buttonStyle(.plain)
            }
        }
    }

    @ViewBuilder
    private var errorsSection: some View {
        Picker("Filtro", selection: $errorFilter) {
            ForEach(ErrorFilter.allCases, id: \.self) { f in
                Text(f.rawValue).tag(f)
            }
        }
        .pickerStyle(.segmented)

        if filteredErrors.isEmpty {
            Text("Nenhum erro nesta lista.")
                .font(.subheadline)
                .foregroundStyle(Theme.mutedInk)
                .frame(maxWidth: .infinity)
                .padding(.vertical, 20)
                .gameCard()
        } else {
            ForEach(filteredErrors) { note in
                let leafTitle = store.leafById[note.leafId]?.title ?? note.leafId
                VStack(alignment: .leading, spacing: 8) {
                    HStack {
                        Text("\(note.missCount)x")
                            .font(.caption.bold())
                            .padding(.horizontal, 8).padding(.vertical, 3)
                            .background(Theme.ruby.opacity(0.15))
                            .foregroundStyle(Theme.ruby)
                            .clipShape(Capsule())
                        Text(leafTitle)
                            .font(.caption)
                            .foregroundStyle(Theme.mutedInk)
                            .lineLimit(1)
                        Spacer()
                        if note.resolved {
                            Text("Superado")
                                .font(.caption2.bold())
                                .padding(.horizontal, 8).padding(.vertical, 3)
                                .background(Theme.emerald.opacity(0.15))
                                .foregroundStyle(Theme.emerald)
                                .clipShape(Capsule())
                        }
                    }

                    Text(note.question)
                        .font(.subheadline.weight(.medium))
                        .foregroundStyle(Theme.inkDark)

                    Text("Correta: \(note.correctAnswer)")
                        .font(.caption)
                        .foregroundStyle(Theme.emerald)

                    if !note.chosenWrong.isEmpty {
                        Text("Marcada: \(note.chosenWrong)")
                            .font(.caption)
                            .foregroundStyle(Theme.ruby)
                    }

                    if !note.explanation.isEmpty {
                        Text(note.explanation)
                            .font(.caption)
                            .foregroundStyle(Theme.mutedInk)
                    }

                    if editingId == note.id {
                        TextField("Sua anotação...", text: $noteDraft, axis: .vertical)
                            .textFieldStyle(.roundedBorder)
                        HStack {
                            Button("Salvar nota") {
                                let draft = noteDraft
                                editingId = nil
                                Task { await store.updateErrorNote(noteId: note.id, userNote: draft, resolved: nil) }
                            }
                            .buttonStyle(.borderedProminent)
                            .tint(Theme.emerald)

                            Button("Cancelar") { editingId = nil }
                                .buttonStyle(.bordered)
                        }
                    } else if !note.userNote.isEmpty {
                        Text("Nota: \(note.userNote)")
                            .font(.caption)
                            .padding(8)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .background(Theme.parchmentBg)
                            .clipShape(RoundedRectangle(cornerRadius: 8))
                    }

                    HStack(spacing: 10) {
                        Button("Anotar") {
                            noteDraft = note.userNote
                            editingId = note.id
                        }
                        .font(.caption.weight(.semibold))
                        .buttonStyle(.bordered)

                        Button(note.resolved ? "Reabrir" : "Superado") {
                            Task { await store.updateErrorNote(noteId: note.id, userNote: nil, resolved: !note.resolved) }
                        }
                        .font(.caption.weight(.semibold))
                        .buttonStyle(.bordered)
                        .tint(Theme.emerald)

                        Spacer()

                        Button(role: .destructive) {
                            Task { await store.deleteErrorNote(noteId: note.id) }
                        } label: {
                            Image(systemName: "trash")
                        }
                        .buttonStyle(.bordered)
                    }
                }
                .gameCard()
            }
        }
    }

    private func formattedDate(_ ms: Double?) -> String {
        guard let ms else { return "Hoje" }
        let df = DateFormatter()
        df.locale = Locale(identifier: "pt_BR")
        df.dateStyle = .short
        return df.string(from: Date(timeIntervalSince1970: ms / 1000))
    }
}
