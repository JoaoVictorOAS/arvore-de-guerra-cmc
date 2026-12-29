import SwiftUI
import FirebaseCore
import GoogleSignIn

@main
struct ArvoreDeGuerraApp: App {
    @StateObject private var store: GameStore

    init() {
        if Bundle.main.path(forResource: "GoogleService-Info", ofType: "plist") != nil {
            FirebaseApp.configure()
        }
        _store = StateObject(wrappedValue: GameStore())
    }

    var body: some Scene {
        WindowGroup {
            Group {
                if store.authLoading {
                    ZStack {
                        Theme.parchmentBg.ignoresSafeArea()
                        VStack(spacing: 12) {
                            Text("🐲").font(.system(size: 48))
                            ProgressView().tint(Theme.emerald)
                            Text("Carregando Árvore de Guerra...")
                                .font(.subheadline.weight(.medium))
                                .foregroundStyle(Theme.mutedInk)
                        }
                    }
                } else if store.user == nil {
                    LoginView()
                } else {
                    HomeView()
                }
            }
            .environmentObject(store)
            .preferredColorScheme(.light)
            .onOpenURL { url in
                GIDSignIn.sharedInstance.handle(url)
            }
        }
    }
}
