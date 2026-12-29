import SwiftUI

struct LoginView: View {
    @EnvironmentObject private var store: GameStore

    var body: some View {
        ZStack {
            Theme.parchmentBg.ignoresSafeArea()
            VStack(spacing: 20) {
                Spacer()
                VStack(spacing: 12) {
                    Text("🐲")
                        .font(.system(size: 64))
                        .padding(18)
                        .background(Color(hex: "#DCFCE7"))
                        .clipShape(Circle())
                        .overlay(Circle().stroke(Theme.emerald, lineWidth: 3))

                    Text("Árvore de Guerra")
                        .font(.title.bold())
                        .foregroundStyle(Theme.inkDark)

                    Text("Câmara Municipal de Cuiabá\nTécnico Legislativo")
                        .font(.subheadline)
                        .multilineTextAlignment(.center)
                        .foregroundStyle(Theme.mutedInk)
                }

                VStack(alignment: .leading, spacing: 8) {
                    Label("4 Ilhas do Edital Verticalizado", systemImage: "map.fill")
                    Label("Revisão Espaçada (SRS) e Caderno de Erros", systemImage: "shield.checkered")
                    Label("Alianças com comparação multi-jogador", systemImage: "person.3.fill")
                }
                .font(.subheadline.weight(.medium))
                .foregroundStyle(Theme.inkDark)
                .gameCard()

                if let err = store.authError {
                    Text(err)
                        .font(.footnote)
                        .foregroundStyle(Theme.ruby)
                        .padding(12)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(Theme.ruby.opacity(0.1))
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                }

                Button {
                    Task { await store.signInWithGoogle() }
                } label: {
                    HStack(spacing: 10) {
                        if store.signingIn {
                            ProgressView().tint(.white)
                        } else {
                            Image(systemName: "person.badge.key.fill")
                        }
                        Text(store.signingIn ? "Conectando..." : "Entrar com Google")
                            .fontWeight(.semibold)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 14)
                    .background(Theme.emerald)
                    .foregroundStyle(.white)
                    .clipShape(RoundedRectangle(cornerRadius: 12, style: .continuous))
                }
                .disabled(store.signingIn)

                Spacer()
            }
            .padding(24)
            .frame(maxWidth: 460)
        }
    }
}
