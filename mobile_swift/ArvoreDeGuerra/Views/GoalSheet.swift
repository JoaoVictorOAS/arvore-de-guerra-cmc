import SwiftUI

struct GoalSheet: View {
    @EnvironmentObject private var store: GameStore
    @Environment(\.dismiss) private var dismiss

    @State private var qtyText = ""
    @State private var pctText = ""
    @State private var saving = false

    private let presets: [(label: String, qty: Int, pct: Int)] = [
        ("20 / 100%", 20, 100),
        ("10 / 90%", 10, 90),
        ("15 / 85%", 15, 85),
        ("5 / 80%", 5, 80),
    ]

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    Text("Defina quantas questões e qual percentual de acerto são necessários para dominar um subtópico.")
                        .font(.subheadline)
                        .foregroundStyle(Theme.mutedInk)

                    LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 10) {
                        ForEach(presets, id: \.label) { p in
                            let selected = Int(qtyText) == p.qty && Int(pctText) == p.pct
                            Button {
                                qtyText = "\(p.qty)"
                                pctText = "\(p.pct)"
                            } label: {
                                Text(p.label)
                                    .font(.subheadline.weight(.semibold))
                                    .frame(maxWidth: .infinity)
                                    .padding(.vertical, 10)
                                    .background(selected ? Theme.emerald : Theme.cardBg)
                                    .foregroundStyle(selected ? .white : Theme.inkDark)
                                    .clipShape(RoundedRectangle(cornerRadius: 10))
                                    .overlay(RoundedRectangle(cornerRadius: 10).stroke(Theme.woodBorder.opacity(0.25), lineWidth: 1.2))
                            }
                        }
                    }

                    HStack(spacing: 12) {
                        VStack(alignment: .leading, spacing: 6) {
                            Text("Questões mínimas (1–200)")
                                .font(.caption.weight(.semibold))
                                .foregroundStyle(Theme.mutedInk)
                            TextField("20", text: $qtyText)
                                .keyboardType(.numberPad)
                                .textFieldStyle(.roundedBorder)
                        }
                        VStack(alignment: .leading, spacing: 6) {
                            Text("Acerto mínimo % (10–100)")
                                .font(.caption.weight(.semibold))
                                .foregroundStyle(Theme.mutedInk)
                            TextField("100", text: $pctText)
                                .keyboardType(.numberPad)
                                .textFieldStyle(.roundedBorder)
                        }
                    }
                    .gameCard()

                    Button {
                        Task { await save() }
                    } label: {
                        HStack {
                            if saving { ProgressView().tint(.white) }
                            Text(saving ? "Salvando..." : "Salvar meta")
                                .fontWeight(.semibold)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 13)
                        .background(Theme.emerald)
                        .foregroundStyle(.white)
                        .clipShape(RoundedRectangle(cornerRadius: 12))
                    }
                    .disabled(saving)
                }
                .padding(16)
            }
            .background(Theme.parchmentBg.ignoresSafeArea())
            .navigationTitle("Meta de domínio")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Fechar") { dismiss() }
                }
            }
            .onAppear {
                qtyText = "\(store.profile.goalQty)"
                pctText = "\(store.profile.goalPct)"
                saving = false
            }
        }
    }

    private func save() async {
        guard !saving else { return }
        let q = Int(qtyText.trimmingCharacters(in: .whitespacesAndNewlines)) ?? store.profile.goalQty
        let p = Int(pctText.trimmingCharacters(in: .whitespacesAndNewlines)) ?? store.profile.goalPct
        saving = true
        let ok = await store.updateGoal(qty: q, pct: p)
        saving = false
        if ok { dismiss() }
    }
}
