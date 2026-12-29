import 'package:material_ui/material_ui.dart';

import '../models.dart';
import '../state/game_controller.dart';
import 'islands_screen.dart';

class ProfileScreen extends StatefulWidget {
  final GameController controller;

  const ProfileScreen({super.key, required this.controller});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  late final TextEditingController _nameCtrl;
  String _lastSyncedName = '';

  @override
  void initState() {
    super.initState();
    _lastSyncedName = widget.controller.profile.displayName;
    _nameCtrl = TextEditingController(text: _lastSyncedName);
  }

  @override
  void didUpdateWidget(covariant ProfileScreen oldWidget) {
    super.didUpdateWidget(oldWidget);
    final incoming = widget.controller.profile.displayName;
    if (incoming != _lastSyncedName) {
      _lastSyncedName = incoming;
      _nameCtrl.text = incoming;
    }
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final controller = widget.controller;
    final profile = controller.profile;
    final levelInfo = getLevelInfo(profile.xp);
    final rootStats = controller.getNodeStats('root');

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        // Profile Header & Settings
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: AppColors.card,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppColors.border, width: 1.5),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text(
                          'Perfil',
                          style: TextStyle(
                            fontSize: 18,
                            fontWeight: FontWeight.w800,
                            color: AppColors.ink,
                          ),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          '${levelInfo.current.title} (Nv. ${levelInfo.current.level}) • ${profile.xp} XP',
                          style: tabularStyle.copyWith(
                            fontSize: 12.5,
                            color: AppColors.muted,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ],
                    ),
                  ),
                  OutlinedButton.icon(
                    onPressed: controller.signOut,
                    icon: const Icon(Icons.logout, size: 16),
                    label: const Text('Sair'),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              ClipRRect(
                borderRadius: BorderRadius.circular(5),
                child: LinearProgressIndicator(
                  value: levelInfo.progressPct / 100,
                  minHeight: 7,
                  backgroundColor: AppColors.surfaceAlt,
                  color: AppColors.gold,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                levelInfo.next != null
                    ? '${levelInfo.progressPct}% até ${levelInfo.next!.title} (${levelInfo.next!.minXp} XP)'
                    : 'Patente máxima alcançada',
                style: tabularStyle.copyWith(
                  fontSize: 11.5,
                  color: AppColors.muted,
                ),
              ),
              const SizedBox(height: 14),
              Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: _nameCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Nome de exibição',
                        isDense: true,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  ElevatedButton(
                    onPressed: () {
                      final trimmed = _nameCtrl.text.trim();
                      if (trimmed.isNotEmpty) {
                        controller.updateSettings(displayName: trimmed);
                      }
                    },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.green,
                      foregroundColor: AppColors.card,
                    ),
                    child: const Text('Salvar'),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: Text(
                      'Sequência máx.: ${profile.maxStreak} • Acerto geral: ${rootStats.accuracy}%',
                      style: tabularStyle.copyWith(
                        fontSize: 12,
                        color: AppColors.muted,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                  OutlinedButton.icon(
                    onPressed: () => showGoalDialog(context, controller),
                    icon: const Icon(Icons.track_changes, size: 16),
                    label: Text(
                      'Meta ${profile.goalQty}/${profile.goalPct}%',
                      style: tabularStyle.copyWith(fontWeight: FontWeight.w700),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),

        // Mascot Picker
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: AppColors.card,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppColors.border, width: 1.5),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Guardião',
                style: TextStyle(
                  fontSize: 15.5,
                  fontWeight: FontWeight.w800,
                  color: AppColors.ink,
                ),
              ),
              const SizedBox(height: 10),
              GridView.count(
                crossAxisCount: 2,
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                mainAxisSpacing: 8,
                crossAxisSpacing: 8,
                childAspectRatio: 2.35,
                children: mascots.map((m) {
                  final active = profile.mascotId == m.id;
                  return InkWell(
                    borderRadius: BorderRadius.circular(12),
                    onTap: () => controller.updateSettings(mascotId: m.id),
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 10, vertical: 8),
                      decoration: BoxDecoration(
                        color: active ? m.tint : AppColors.bg,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(
                          color: active ? m.accent : AppColors.border,
                          width: active ? 2 : 1.2,
                        ),
                      ),
                      child: Row(
                        children: [
                          Icon(m.icon, color: m.accent, size: 22),
                          const SizedBox(width: 8),
                          Expanded(
                            child: Column(
                              mainAxisAlignment: MainAxisAlignment.center,
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  m.name,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(
                                    fontSize: 12,
                                    fontWeight: FontWeight.w800,
                                    color: AppColors.ink,
                                  ),
                                ),
                                Text(
                                  m.title,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(
                                    fontSize: 10.5,
                                    color: AppColors.muted,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                }).toList(),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),

        // Achievements
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: AppColors.card,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppColors.border, width: 1.5),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Medalhas (${profile.achievements.where((id) => achievementsDef.any((a) => a.id == id)).length}/${achievementsDef.length})',
                style: tabularStyle.copyWith(
                  fontSize: 15.5,
                  fontWeight: FontWeight.w800,
                  color: AppColors.ink,
                ),
              ),
              const SizedBox(height: 10),
              ...achievementsDef.map((ach) {
                final unlocked = profile.achievements.contains(ach.id);
                return Container(
                  margin: const EdgeInsets.only(bottom: 8),
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: unlocked
                        ? const Color(0xFFE5F4EA)
                        : AppColors.bg.withAlpha(180),
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(
                      color: unlocked
                          ? AppColors.green.withAlpha(110)
                          : AppColors.border,
                    ),
                  ),
                  child: Row(
                    children: [
                      CircleAvatar(
                        radius: 18,
                        backgroundColor: unlocked
                            ? AppColors.green.withAlpha(35)
                            : AppColors.surfaceAlt,
                        child: Icon(
                          ach.icon,
                          size: 19,
                          color: unlocked ? AppColors.green : AppColors.muted,
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              ach.title,
                              style: TextStyle(
                                fontSize: 13.5,
                                fontWeight: FontWeight.w800,
                                color: unlocked
                                    ? AppColors.ink
                                    : AppColors.muted,
                              ),
                            ),
                            Text(
                              ach.desc,
                              style: const TextStyle(
                                fontSize: 12,
                                color: AppColors.muted,
                              ),
                            ),
                          ],
                        ),
                      ),
                      if (unlocked)
                        const Icon(Icons.verified_outlined,
                            color: AppColors.green, size: 19),
                    ],
                  ),
                );
              }),
            ],
          ),
        ),
      ],
    );
  }
}
