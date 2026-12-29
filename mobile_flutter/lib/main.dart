import 'package:firebase_core/firebase_core.dart';
import 'package:material_ui/material_ui.dart';

import 'models.dart';
import 'screens/home_shell.dart';
import 'screens/login_screen.dart';
import 'state/game_controller.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  runApp(const ArvoreGuerraApp());
}

class ArvoreGuerraApp extends StatefulWidget {
  const ArvoreGuerraApp({super.key});

  @override
  State<ArvoreGuerraApp> createState() => _ArvoreGuerraAppState();
}

class _ArvoreGuerraAppState extends State<ArvoreGuerraApp> {
  final GameController _controller = GameController();

  @override
  void initState() {
    super.initState();
    _controller.init();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final theme = ThemeData(
      useMaterial3: true,
      scaffoldBackgroundColor: AppColors.bg,
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.wood,
        surface: AppColors.card,
        primary: AppColors.wood,
        secondary: AppColors.green,
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: AppColors.bg,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.border),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.border),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.wood, width: 1.8),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: AppColors.ink,
          side: const BorderSide(color: AppColors.border, width: 1.4),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(10),
          ),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(10),
          ),
        ),
      ),
    );

    return MaterialApp(
      title: 'Árvore de Guerra CMC',
      debugShowCheckedModeBanner: false,
      scaffoldMessengerKey: _controller.messengerKey,
      theme: theme,
      home: AnimatedBuilder(
        animation: _controller,
        builder: (context, _) {
          if (!_controller.isReady) {
            return const Scaffold(
              backgroundColor: AppColors.bg,
              body: Center(
                child: CircularProgressIndicator(color: AppColors.wood),
              ),
            );
          }
          if (_controller.user == null) {
            return LoginScreen(controller: _controller);
          }
          return HomeShell(controller: _controller);
        },
      ),
    );
  }
}
