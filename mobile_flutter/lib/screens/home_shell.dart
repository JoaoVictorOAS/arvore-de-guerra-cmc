import 'package:material_ui/material_ui.dart';

import '../models.dart';
import '../state/game_controller.dart';
import 'alliances_screen.dart';
import 'islands_screen.dart';
import 'profile_screen.dart';
import 'review_screen.dart';

class HomeShell extends StatelessWidget {
  final GameController controller;

  const HomeShell({super.key, required this.controller});

  @override
  Widget build(BuildContext context) {
    final profile = controller.profile;
    final mascot = getMascot(profile.mascotId);
    final levelInfo = getLevelInfo(profile.xp);
    final rootStats = controller.getNodeStats('root');
    final dueCount = controller.dueReviewLeaves.length;
    final openErrors = controller.openErrorCount;
    final reviewBadge = dueCount + openErrors;

    final pages = [
      IslandsScreen(controller: controller),
      ReviewScreen(controller: controller),
      AlliancesScreen(controller: controller),
      ProfileScreen(controller: controller),
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          _CompactHeader(
            profile: profile,
            mascot: mascot,
            levelInfo: levelInfo,
            rootStats: rootStats,
          ),
          Expanded(
            child: IndexedStack(
              index: controller.mainTabIndex,
              children: pages,
            ),
          ),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        backgroundColor: AppColors.card,
        indicatorColor: AppColors.surfaceAlt,
        selectedIndex: controller.mainTabIndex,
        onDestinationSelected: controller.setMainTab,
        destinations: [
          const NavigationDestination(
            icon: Icon(Icons.park_outlined),
            selectedIcon: Icon(Icons.park, color: AppColors.wood),
            label: 'Ilhas',
          ),
          NavigationDestination(
            icon: Badge(
              isLabelVisible: reviewBadge > 0,
              label: Text('$reviewBadge', style: tabularStyle),
              backgroundColor: AppColors.gold,
              child: const Icon(Icons.history_edu_outlined),
            ),
            selectedIcon: Badge(
              isLabelVisible: reviewBadge > 0,
              label: Text('$reviewBadge', style: tabularStyle),
              backgroundColor: AppColors.gold,
              child: const Icon(Icons.history_edu, color: AppColors.wood),
            ),
            label: 'Revisão',
          ),
          const NavigationDestination(
            icon: Icon(Icons.groups_outlined),
            selectedIcon: Icon(Icons.groups, color: AppColors.wood),
            label: 'Alianças',
          ),
          const NavigationDestination(
            icon: Icon(Icons.person_outline),
            selectedIcon: Icon(Icons.person, color: AppColors.wood),
            label: 'Perfil',
          ),
        ],
      ),
    );
  }
}

class _CompactHeader extends StatelessWidget {
  final PlayerProfile profile;
  final MascotDef mascot;
  final LevelInfo levelInfo;
  final NodeStats rootStats;

  const _CompactHeader({
    required this.profile,
    required this.mascot,
    required this.levelInfo,
    required this.rootStats,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: AppColors.wood,
        border: Border(bottom: BorderSide(color: Color(0xFF23140A), width: 2)),
      ),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 10, 14, 10),
          child: Row(
            children: [
              Container(
                width: 38,
                height: 38,
                decoration: BoxDecoration(
                  color: mascot.tint,
                  borderRadius: BorderRadius.circular(11),
                  border: Border.all(color: mascot.accent, width: 1.5),
                ),
                child: Icon(mascot.icon, color: mascot.accent, size: 20),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text(
                      profile.displayName,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        color: AppColors.card,
                        fontWeight: FontWeight.w700,
                        fontSize: 14.5,
                      ),
                    ),
                    Text(
                      'Nv. ${levelInfo.current.level} • ${levelInfo.current.title}',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        color: Color(0xFFD9C7AE),
                        fontSize: 11.5,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              _HeaderStatPill(
                icon: Icons.bolt_outlined,
                color: AppColors.gold,
                label: '${profile.xp} XP',
              ),
              const SizedBox(width: 6),
              _HeaderStatPill(
                icon: Icons.local_fire_department_outlined,
                color: profile.streak > 0 ? const Color(0xFFF59E0B) : const Color(0xFFBBA890),
                label: '${profile.streak}',
              ),
              const SizedBox(width: 6),
              _HeaderStatPill(
                icon: Icons.park_outlined,
                color: const Color(0xFF4ADE80),
                label: '${rootStats.pct}%',
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _HeaderStatPill extends StatelessWidget {
  final IconData icon;
  final Color color;
  final String label;

  const _HeaderStatPill({
    required this.icon,
    required this.color,
    required this.label,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: const Color(0xFF28180C),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: const Color(0xFF543924)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 13, color: color),
          const SizedBox(width: 3),
          Text(
            label,
            style: tabularStyle.copyWith(
              color: AppColors.card,
              fontSize: 11.5,
              fontWeight: FontWeight.w700,
            ),
          ),
        ],
      ),
    );
  }
}
