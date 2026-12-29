import SwiftUI

struct HomeView: View {
    @EnvironmentObject private var store: GameStore

    var body: some View {
        ZStack(alignment: .top) {
            TabView {
                IslandsView()
                    .tabItem { Label("Ilhas", systemImage: "map.fill") }

                ReviewView()
                    .tabItem { Label("Revisão", systemImage: "shield.checkered") }

                AlliancesView()
                    .tabItem { Label("Alianças", systemImage: "person.3.fill") }

                ProfileView()
                    .tabItem { Label("Perfil", systemImage: "person.crop.circle.fill") }
            }
            .tint(Theme.emerald)

            if let toast = store.toast {
                Text(toast.text)
                    .font(.footnote.weight(.semibold))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 10)
                    .background(toast.isError ? Theme.ruby : Theme.inkDark)
                    .clipShape(Capsule())
                    .shadow(color: .black.opacity(0.18), radius: 6, y: 3)
                    .padding(.top, 8)
                    .padding(.horizontal, 16)
                    .transition(.move(edge: .top).combined(with: .opacity))
                    .zIndex(10)
            }
        }
        .animation(.easeInOut(duration: 0.2), value: store.toast)
        .sheet(isPresented: $store.goalSheetPresented) {
            GoalSheet()
                .environmentObject(store)
        }
    }
}
