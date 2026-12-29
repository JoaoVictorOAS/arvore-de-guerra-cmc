import 'package:material_ui/material_ui.dart';

import '../models.dart';
import '../state/game_controller.dart';

class LoginScreen extends StatelessWidget {
  final GameController controller;

  const LoginScreen({super.key, required this.controller});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 420),
              child: Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: AppColors.card,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: AppColors.border, width: 1.5),
                  boxShadow: const [
                    BoxShadow(
                      color: Color(0x182B1B10),
                      blurRadius: 14,
                      offset: Offset(0, 6),
                    ),
                  ],
                ),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Container(
                      width: 68,
                      height: 68,
                      decoration: BoxDecoration(
                        color: AppColors.wood,
                        borderRadius: BorderRadius.circular(18),
                      ),
                      child: const Icon(
                        Icons.account_tree_outlined,
                        color: AppColors.card,
                        size: 34,
                      ),
                    ),
                    const SizedBox(height: 16),
                    const Text(
                      'Árvore de Guerra CMC',
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontSize: 22,
                        fontWeight: FontWeight.w800,
                        color: AppColors.ink,
                      ),
                    ),
                    const SizedBox(height: 6),
                    const Text(
                      'Edital Verticalizado de Técnico Legislativo — Câmara Municipal de Cuiabá',
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontSize: 13.5,
                        color: AppColors.muted,
                        height: 1.35,
                      ),
                    ),
                    const SizedBox(height: 20),
                    const _FeatureRow(
                      icon: Icons.park_outlined,
                      color: AppColors.green,
                      text: '4 Ilhas com 49 subtópicos e banco nuvem + offline',
                    ),
                    const SizedBox(height: 10),
                    const _FeatureRow(
                      icon: Icons.history_edu_outlined,
                      color: AppColors.blue,
                      text: 'Revisão espaçada (SRS) e Caderno de Erros',
                    ),
                    const SizedBox(height: 10),
                    const _FeatureRow(
                      icon: Icons.groups_outlined,
                      color: AppColors.gold,
                      text: 'Alianças para comparar progresso folha a folha',
                    ),
                    if (controller.authError != null) ...[
                      const SizedBox(height: 16),
                      Container(
                        width: double.infinity,
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFBE9E6),
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: AppColors.red.withAlpha(90)),
                        ),
                        child: Text(
                          controller.authError!,
                          style: const TextStyle(
                            color: AppColors.red,
                            fontSize: 13,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ),
                    ],
                    const SizedBox(height: 22),
                    SizedBox(
                      width: double.infinity,
                      height: 48,
                      child: ElevatedButton.icon(
                        onPressed:
                            controller.signingIn ? null : controller.signInWithGoogle,
                        style: ElevatedButton.styleFrom(
                          backgroundColor: AppColors.wood,
                          foregroundColor: AppColors.card,
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(12),
                          ),
                        ),
                        icon: controller.signingIn
                            ? const SizedBox(
                                width: 18,
                                height: 18,
                                child: CircularProgressIndicator(
                                  strokeWidth: 2,
                                  color: AppColors.card,
                                ),
                              )
                            : const Icon(Icons.login),
                        label: Text(
                          controller.signingIn
                              ? 'Conectando...'
                              : 'Entrar com Google',
                          style: const TextStyle(
                            fontSize: 15,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _FeatureRow extends StatelessWidget {
  final IconData icon;
  final Color color;
  final String text;

  const _FeatureRow({
    required this.icon,
    required this.color,
    required this.text,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Container(
          width: 34,
          height: 34,
          decoration: BoxDecoration(
            color: color.withAlpha(28),
            borderRadius: BorderRadius.circular(10),
          ),
          child: Icon(icon, size: 18, color: color),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Text(
            text,
            style: const TextStyle(fontSize: 13.5, color: AppColors.ink),
          ),
        ),
      ],
    );
  }
}
