import SwiftUI

struct ProfileView: View {
    @EnvironmentObject private var store: GameStore
    @State private var nameDraft = ""

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 14) {
                    summaryCard
                    nameCard
                    mascotGridCard
                    goalButtonCard
                    achievementsCard
                    signOutButton
                }
                .padding(16)
            }
            .background(Theme.parchmentBg.ignoresSafeArea())
            .navigationTitle("Perfil")
            .onAppear { nameDraft = store.profile.displayName }
            .onChange(of: store.profile.displayName) { _, newVal in
                if nameDraft.isEmpty { nameDraft = newVal }
            }
        }
    }

    private var summaryCard: some View {
        let lvl = Gamification.levelInfo(forXp: store.profile.xp)
        let mascot = Gamification.mascot(for: store.profile.mascotId)
        return VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 12) {
                Text(mascot.emoji)
                    .font(.system(size: 40))
                    .padding(10)
                    .background(Color(hex: mascot.bgHex))
                    .clipShape(Circle())
                VStack(alignment: .leading, spacing: 2) {
                    Text(store.profile.displayName)
                        .font(.headline)
                        .foregroundStyle(Theme.inkDark)
                    Text("\(lvl.badge) Nv. \(lvl.level) • \(lvl.title)")
                        .font(.subheadline)
                        .foregroundStyle(Theme.mutedInk)
                }
                Spacer()
            }
            ProgressBarView(progress: Double(lvl.progressPct) / 100.0, color: Theme.emerald)
            HStack {
                Text("\(store.profile.xp) XP")
                Spacer()
                Text("Sequência: \(store.profile.streak) (máx. \(store.profile.maxStreak))")
            }
            .font(.caption)
            .foregroundStyle(Theme.mutedInk)
        }
        .gameCard()
    }

    private var nameCard: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("Nome de exibição").font(.headline).foregroundStyle(Theme.inkDark)
            HStack {
                TextField("Seu nome", text: $nameDraft)
                    .textFieldStyle(.roundedBorder)
                Button("Salvar") {
                    let draft = nameDraft
                    Task { await store.updateDisplayName(draft) }
                }
                .buttonStyle(.borderedProminent)
                .tint(Theme.emerald)
            }
        }
        .gameCard()
    }

    private var mascotGridCard: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("Brasão").font(.headline).foregroundStyle(Theme.inkDark)
            LazyVGrid(columns: [GridItem(.adaptive(minimum: 95), spacing: 10)], spacing: 10) {
                ForEach(Gamification.mascots) { m in
                    let selected = store.profile.mascotId == m.id
                    Button {
                        Task { await store.updateMascot(m.id) }
                    } label: {
                        VStack(spacing: 4) {
                            Text(m.emoji).font(.title)
                            Text(m.name)
                                .font(.caption2.weight(.semibold))
                                .foregroundStyle(Theme.inkDark)
                                .lineLimit(2)
                                .multilineTextAlignment(.center)
                        }
                        .padding(8)
                        .frame(maxWidth: .infinity)
                        .background(Color(hex: m.bgHex))
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                        .overlay(RoundedRectangle(cornerRadius: 10).stroke(selected ? Color(hex: m.accentHex) : .clear, lineWidth: 2.5))
                    }
                }
            }
        }
        .gameCard()
    }

    private var goalButtonCard: some View {
        Button {
            store.goalSheetPresented = true
        } label: {
            HStack {
                Label("Meta de domínio", systemImage: "target")
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(Theme.inkDark)
                Spacer()
                Text("\(store.profile.goalQty) questões (\(store.profile.goalPct)%)")
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(Theme.emerald)
                Image(systemName: "chevron.right")
                    .font(.caption)
                    .foregroundStyle(Theme.mutedInk)
            }
            .gameCard()
        }
        .buttonStyle(.plain)
    }

    private var achievementsCard: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("Conquistas (\(store.profile.achievements.count)/\(Gamification.achievements.count))")
                .font(.headline)
                .foregroundStyle(Theme.inkDark)
            ForEach(Gamification.achievements) { ach in
                let unlocked = store.profile.achievements.contains(ach.id)
                HStack(spacing: 10) {
                    Text(ach.icon).font(.title3).opacity(unlocked ? 1 : 0.35)
                    VStack(alignment: .leading, spacing: 2) {
                        Text(ach.title)
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(unlocked ? Theme.inkDark : Theme.mutedInk)
                        Text(ach.desc)
                            .font(.caption)
                            .foregroundStyle(Theme.mutedInk)
                    }
                    Spacer()
                    if unlocked {
                        Image(systemName: "checkmark.seal.fill").foregroundStyle(Theme.emerald)
                    }
                }
                .padding(.vertical, 4)
            }
        }
        .gameCard()
    }

    private var signOutButton: some View {
        Button(role: .destructive) {
            store.signOut()
        } label: {
            Label("Sair da conta", systemImage: "rectangle.portrait.and.arrow.right")
                .fontWeight(.semibold)
                .frame(maxWidth: .infinity)
                .padding(.vertical, 12)
        }
        .buttonStyle(.bordered)
        .tint(Theme.ruby)
    }
}
