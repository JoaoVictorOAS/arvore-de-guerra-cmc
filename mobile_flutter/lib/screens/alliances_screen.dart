import 'package:material_ui/material_ui.dart';
import 'package:flutter/services.dart';

import '../models.dart';
import '../state/game_controller.dart';

class AlliancesScreen extends StatefulWidget {
  final GameController controller;

  const AlliancesScreen({super.key, required this.controller});

  @override
  State<AlliancesScreen> createState() => _AlliancesScreenState();
}

class _AlliancesScreenState extends State<AlliancesScreen> {
  final TextEditingController _nameCtrl = TextEditingController();
  final TextEditingController _codeCtrl = TextEditingController();

  String _selectedAllianceId = 'all';
  List<String> _selectedRivalUids = [];
  String _diffFilter = 'all';
  bool _onlyNonZero = true;

  @override
  void dispose() {
    _nameCtrl.dispose();
    _codeCtrl.dispose();
    super.dispose();
  }

  String _shortName(String displayName) {
    final trimmed = displayName.trim();
    if (trimmed.isEmpty) return 'Jogador';
    return trimmed.split(RegExp(r'\s+')).first;
  }

  int _compareLeaf(LeafProgress? a, LeafProgress? b) {
    final aMaster = a?.status == 'mastered';
    final bMaster = b?.status == 'mastered';
    if (aMaster && !bMaster) return 1;
    if (!aMaster && bMaster) return -1;
    final aAtt = a?.attempts ?? 0;
    final bAtt = b?.attempts ?? 0;
    if (aAtt != bAtt) return aAtt > bAtt ? 1 : -1;
    final aCor = a?.correct ?? 0;
    final bCor = b?.correct ?? 0;
    if (aCor != bCor) return aCor > bCor ? 1 : -1;
    return 0;
  }

  void _copyCode(String code) {
    Clipboard.setData(ClipboardData(text: code));
    widget.controller.showToast('Código $code copiado.', isSuccess: true);
  }

  @override
  Widget build(BuildContext context) {
    final controller = widget.controller;
    final idx = controller.index;
    if (idx == null) {
      return const Center(child: CircularProgressIndicator());
    }

    final profile = controller.profile;
    final alliances = controller.alliances;

    if (_selectedAllianceId != 'all' &&
        !alliances.any((a) => a.id == _selectedAllianceId)) {
      _selectedAllianceId = 'all';
    }

    final activeAlliance = _selectedAllianceId == 'all'
        ? null
        : alliances.where((a) => a.id == _selectedAllianceId).firstOrNull;

    final visibleRivals = controller.allianceMembers.values.where((m) {
      if (m.uid.isEmpty || m.uid == profile.uid) return false;
      if (activeAlliance != null && !activeAlliance.memberIds.contains(m.uid)) {
        return false;
      }
      return true;
    }).toList()
      ..sort((a, b) => b.xp.compareTo(a.xp));

    final allowedIds = visibleRivals.map((r) => r.uid).toSet();
    final keptSelected = _selectedRivalUids.where(allowedIds.contains).toList();
    final effectiveSelectedUids = keptSelected.isNotEmpty
        ? keptSelected
        : visibleRivals.take(4).map((r) => r.uid).toList();

    final rivalColorMap = <String, Color>{};
    for (var i = 0; i < visibleRivals.length; i++) {
      rivalColorMap[visibleRivals[i].uid] =
          AppColors.rivalColors[i % AppColors.rivalColors.length];
    }

    final selectedRivals = visibleRivals
        .where((r) => effectiveSelectedUids.contains(r.uid))
        .toList();

    final participants = <_Participant>[
      _Participant(
        player: profile,
        isMe: true,
        color: AppColors.blue,
        shortName: 'Você',
        rootStats: controller.getNodeStats('root', profile),
      ),
      ...selectedRivals.map(
        (r) => _Participant(
          player: r,
          isMe: false,
          color: rivalColorMap[r.uid] ?? AppColors.rivalColors.first,
          shortName: _shortName(r.displayName),
          rootStats: controller.getNodeStats('root', r),
        ),
      ),
    ];

    final sortedForRank = List<_Participant>.from(participants)
      ..sort((a, b) {
        if (b.rootStats.pct != a.rootStats.pct) {
          return b.rootStats.pct.compareTo(a.rootStats.pct);
        }
        if (b.player.xp != a.player.xp) {
          return b.player.xp.compareTo(a.player.xp);
        }
        return b.rootStats.accuracy.compareTo(a.rootStats.accuracy);
      });

    final rankByUid = <String, int>{};
    for (var i = 0; i < sortedForRank.length; i++) {
      final p = sortedForRank[i];
      final key = p.player.uid.isEmpty ? '__me__' : p.player.uid;
      if (i > 0) {
        final prev = sortedForRank[i - 1];
        final prevKey = prev.player.uid.isEmpty ? '__me__' : prev.player.uid;
        final isTie = prev.rootStats.pct == p.rootStats.pct &&
            prev.player.xp == p.player.xp &&
            prev.rootStats.accuracy == p.rootStats.accuracy;
        rankByUid[key] = isTie ? (rankByUid[prevKey] ?? 1) : i + 1;
      } else {
        rankByUid[key] = 1;
      }
    }

    final isMultiRival = selectedRivals.length > 1;
    final leafRows = selectedRivals.isEmpty
        ? const <_LeafRow>[]
        : idx.allLeaves.map((leaf) {
            final myNode = profile.nodes[leaf.id];
            final meMaster = myNode?.status == 'mastered';
            final myAttempts = myNode?.attempts ?? 0;
            final myAcc = myAttempts > 0
                ? (((myNode?.correct ?? 0) / myAttempts) * 100).round()
                : 0;

            final rivalsData = selectedRivals.map((r) {
              final node = r.nodes[leaf.id];
              final mastered = node?.status == 'mastered';
              final attempts = node?.attempts ?? 0;
              final acc = attempts > 0
                  ? (((node?.correct ?? 0) / attempts) * 100).round()
                  : 0;
              return _RivalLeafData(
                uid: r.uid,
                node: node,
                mastered: mastered,
                attempts: attempts,
                acc: acc,
              );
            }).toList();

            final allMastered = meMaster && rivalsData.every((r) => r.mastered);
            final noneMastered = !meMaster && rivalsData.every((r) => !r.mastered);
            final meAheadAll =
                rivalsData.every((r) => _compareLeaf(myNode, r.node) > 0);
            final anyRivalAhead =
                rivalsData.any((r) => _compareLeaf(r.node, myNode) > 0);
            final hasActivity = myAttempts > 0 ||
                meMaster ||
                rivalsData.any((r) => r.attempts > 0 || r.mastered);

            return _LeafRow(
              leaf: leaf,
              meMaster: meMaster,
              myAttempts: myAttempts,
              myAcc: myAcc,
              rivalsData: rivalsData,
              allMastered: allMastered,
              noneMastered: noneMastered,
              meAheadAll: meAheadAll,
              anyRivalAhead: anyRivalAhead,
              hasActivity: hasActivity,
            );
          }).where((row) {
            if (_onlyNonZero && !row.hasActivity) return false;
            switch (_diffFilter) {
              case 'both_mastered':
                return row.allMastered;
              case 'both_pending':
                return row.noneMastered;
              case 'me_ahead':
                return row.meAheadAll;
              case 'rival_ahead':
                return row.anyRivalAhead;
              default:
                return true;
            }
          }).toList();

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        // Create & Join Card
        _PanelCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Alianças',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.w800,
                  color: AppColors.ink,
                ),
              ),
              const SizedBox(height: 4),
              const Text(
                'Crie um grupo ou entre por código para comparar acertos folha a folha',
                style: TextStyle(fontSize: 12.5, color: AppColors.muted),
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: _nameCtrl,
                      decoration: const InputDecoration(
                        hintText: 'Nome do grupo',
                        isDense: true,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  ElevatedButton.icon(
                    onPressed: () async {
                      final created =
                          await controller.createAlliance(_nameCtrl.text);
                      if (created != null && mounted) _nameCtrl.clear();
                    },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.green,
                      foregroundColor: AppColors.card,
                    ),
                    icon: const Icon(Icons.add, size: 18),
                    label: const Text('Criar'),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: _codeCtrl,
                      textCapitalization: TextCapitalization.characters,
                      decoration: const InputDecoration(
                        hintText: 'Código de convite',
                        isDense: true,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  OutlinedButton.icon(
                    onPressed: () async {
                      final joined =
                          await controller.joinAlliance(_codeCtrl.text);
                      if (joined != null && mounted) _codeCtrl.clear();
                    },
                    icon: const Icon(Icons.group_add_outlined, size: 18),
                    label: const Text('Entrar'),
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),

        // Active Alliances List
        if (alliances.isNotEmpty) ...[
          _PanelCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Suas alianças (${alliances.length})',
                  style: tabularStyle.copyWith(
                    fontSize: 15,
                    fontWeight: FontWeight.w800,
                    color: AppColors.ink,
                  ),
                ),
                const SizedBox(height: 10),
                ...alliances.map((a) {
                  final isCreator = controller.user?.uid == a.creatorId;
                  final mascot = getMascot(a.creatorMascot);
                  return Container(
                    margin: const EdgeInsets.only(bottom: 8),
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: AppColors.bg,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: AppColors.border),
                    ),
                    child: Row(
                      children: [
                        CircleAvatar(
                          radius: 16,
                          backgroundColor: mascot.tint,
                          child: Icon(mascot.icon,
                              size: 17, color: mascot.accent),
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                a.name,
                                style: const TextStyle(
                                  fontWeight: FontWeight.w700,
                                  color: AppColors.ink,
                                ),
                              ),
                              Text(
                                'Código: ${a.inviteCode} • ${a.memberIds.length}/20',
                                style: tabularStyle.copyWith(
                                  fontSize: 12,
                                  color: AppColors.muted,
                                ),
                              ),
                            ],
                          ),
                        ),
                        IconButton(
                          onPressed: () => _copyCode(a.inviteCode),
                          icon: const Icon(Icons.copy, size: 18),
                          tooltip: 'Copiar código',
                        ),
                        if (isCreator)
                          IconButton(
                            onPressed: () =>
                                controller.deleteAlliance(a.id),
                            icon: const Icon(Icons.delete_outline,
                                size: 19, color: AppColors.red),
                            tooltip: 'Excluir aliança',
                          )
                        else
                          TextButton(
                            onPressed: () => controller.leaveAlliance(a.id),
                            child: const Text('Sair'),
                          ),
                      ],
                    ),
                  );
                }),
              ],
            ),
          ),
          const SizedBox(height: 12),
        ],

        // Comparison Card
        _PanelCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  const Expanded(
                    child: Text(
                      'Comparar árvores',
                      style: TextStyle(
                        fontSize: 15.5,
                        fontWeight: FontWeight.w800,
                        color: AppColors.ink,
                      ),
                    ),
                  ),
                  if (alliances.length > 1)
                    DropdownButton<String>(
                      value: _selectedAllianceId,
                      underline: const SizedBox.shrink(),
                      items: [
                        const DropdownMenuItem(
                          value: 'all',
                          child: Text('Todos os grupos'),
                        ),
                        ...alliances.map(
                          (a) => DropdownMenuItem(
                            value: a.id,
                            child: Text(a.name),
                          ),
                        ),
                      ],
                      onChanged: (val) {
                        if (val != null) {
                          setState(() => _selectedAllianceId = val);
                        }
                      },
                    ),
                ],
              ),
              const SizedBox(height: 10),
              if (visibleRivals.isEmpty)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 14),
                  child: Text(
                    activeAlliance != null
                        ? 'Nenhum outro jogador neste grupo ainda.'
                        : 'Compartilhe um código de convite para comparar sua árvore com outro jogador.',
                    style: const TextStyle(color: AppColors.muted),
                  ),
                )
              else ...[
                // Member Multi-Select Chips
                Wrap(
                  spacing: 6,
                  runSpacing: 6,
                  children: visibleRivals.map((r) {
                    final active = effectiveSelectedUids.contains(r.uid);
                    final dotColor =
                        rivalColorMap[r.uid] ?? AppColors.rivalColors.first;
                    final lvl = getLevelInfo(r.xp).current.level;
                    return FilterChip(
                      selected: active,
                      showCheckmark: true,
                      selectedColor: AppColors.surfaceAlt,
                      backgroundColor: AppColors.bg,
                      avatar: CircleAvatar(
                        radius: 6,
                        backgroundColor: dotColor,
                      ),
                      label: Text(
                        '${_shortName(r.displayName)} (Nv. $lvl)',
                        style: tabularStyle.copyWith(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: AppColors.ink,
                        ),
                      ),
                      onSelected: (_) {
                        setState(() {
                          final current = List<String>.from(effectiveSelectedUids);
                          if (current.contains(r.uid)) {
                            if (current.length > 1) {
                              current.remove(r.uid);
                            }
                          } else {
                            current.add(r.uid);
                          }
                          _selectedRivalUids = current;
                        });
                      },
                    );
                  }).toList(),
                ),
                if (visibleRivals.length > 1) ...[
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Text(
                        '${selectedRivals.length}/${visibleRivals.length} selecionados',
                        style: tabularStyle.copyWith(
                          fontSize: 12,
                          color: AppColors.muted,
                        ),
                      ),
                      const Spacer(),
                      TextButton(
                        onPressed: selectedRivals.length == visibleRivals.length
                            ? null
                            : () => setState(() {
                                  _selectedRivalUids =
                                      visibleRivals.map((r) => r.uid).toList();
                                }),
                        child: const Text('Todos'),
                      ),
                      TextButton(
                        onPressed: selectedRivals.length <= 1
                            ? null
                            : () => setState(() {
                                  _selectedRivalUids = [visibleRivals.first.uid];
                                }),
                        child: const Text('Só 1'),
                      ),
                    ],
                  ),
                ],
                const SizedBox(height: 10),

                // Ranking Cards
                ...participants.map((p) {
                  final rankKey = p.player.uid.isEmpty ? '__me__' : p.player.uid;
                  final rank = rankByUid[rankKey] ?? 1;
                  final lvl = getLevelInfo(p.player.xp).current;
                  final mascot = getMascot(p.player.mascotId);
                  final totalAnswered = p.player.nodes.values
                      .fold<int>(0, (sum, n) => sum + n.attempts);

                  return Container(
                    margin: const EdgeInsets.only(bottom: 10),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: AppColors.bg,
                      borderRadius: BorderRadius.circular(12),
                      border: Border(
                        left: BorderSide(color: p.color, width: 4),
                        top: const BorderSide(color: AppColors.border),
                        right: const BorderSide(color: AppColors.border),
                        bottom: const BorderSide(color: AppColors.border),
                      ),
                    ),
                    child: Column(
                      children: [
                        Row(
                          children: [
                            CircleAvatar(
                              radius: 17,
                              backgroundColor: mascot.tint,
                              child: Icon(mascot.icon,
                                  size: 18, color: mascot.accent),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    '${p.player.displayName}${p.isMe ? ' (você)' : ''}',
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(
                                      fontWeight: FontWeight.w800,
                                      fontSize: 13.5,
                                      color: AppColors.ink,
                                    ),
                                  ),
                                  Text(
                                    'Nv. ${lvl.level} • ${lvl.title}',
                                    style: const TextStyle(
                                      fontSize: 11.5,
                                      color: AppColors.muted,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            Container(
                              padding: const EdgeInsets.symmetric(
                                  horizontal: 9, vertical: 3),
                              decoration: BoxDecoration(
                                color: rank == 1
                                    ? AppColors.green.withAlpha(28)
                                    : AppColors.surfaceAlt,
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Text(
                                '#$rank',
                                style: tabularStyle.copyWith(
                                  fontWeight: FontWeight.w800,
                                  color: rank == 1
                                      ? AppColors.green
                                      : AppColors.ink,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 10),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            _StatCol(value: '${p.player.xp}', label: 'XP'),
                            _StatCol(
                                value: '${p.rootStats.pct}%', label: 'árvore'),
                            _StatCol(
                                value: '${p.rootStats.accuracy}%',
                                label: 'acertos'),
                            _StatCol(
                                value: '$totalAnswered', label: 'questões'),
                          ],
                        ),
                      ],
                    ),
                  );
                }),

                const Divider(height: 22),

                // Per-Branch Progress Bars
                ...idx.branches.map((branch) {
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          branch.title,
                          style: const TextStyle(
                            fontSize: 13,
                            fontWeight: FontWeight.w800,
                            color: AppColors.ink,
                          ),
                        ),
                        const SizedBox(height: 6),
                        ...participants.map((p) {
                          final st = controller.getNodeStats(branch.id, p.player);
                          return Padding(
                            padding: const EdgeInsets.only(bottom: 5),
                            child: Row(
                              children: [
                                Container(
                                  width: 8,
                                  height: 8,
                                  decoration: BoxDecoration(
                                    color: p.color,
                                    shape: BoxShape.circle,
                                  ),
                                ),
                                const SizedBox(width: 6),
                                SizedBox(
                                  width: 64,
                                  child: Text(
                                    p.shortName,
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(
                                      fontSize: 11.5,
                                      fontWeight: FontWeight.w600,
                                      color: AppColors.ink,
                                    ),
                                  ),
                                ),
                                Expanded(
                                  child: ClipRRect(
                                    borderRadius: BorderRadius.circular(4),
                                    child: LinearProgressIndicator(
                                      value: st.pct / 100,
                                      minHeight: 8,
                                      backgroundColor: AppColors.surfaceAlt,
                                      color: p.color,
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 8),
                                SizedBox(
                                  width: 72,
                                  child: Text(
                                    '${st.pct}% (${st.accuracy}%)',
                                    textAlign: TextAlign.right,
                                    style: tabularStyle.copyWith(
                                      fontSize: 11.5,
                                      color: AppColors.muted,
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          );
                        }),
                      ],
                    ),
                  );
                }),

                const Divider(height: 22),

                // Leaf Comparison Filters
                Wrap(
                  spacing: 6,
                  runSpacing: 6,
                  children: [
                    _diffChip('Todos', 'all'),
                    _diffChip('Você na frente', 'me_ahead'),
                    _diffChip(
                      isMultiRival ? 'Grupo na frente' : 'Amigo na frente',
                      'rival_ahead',
                    ),
                    _diffChip(
                      isMultiRival ? 'Todos dominaram' : 'Ambos dominaram',
                      'both_mastered',
                    ),
                    _diffChip(
                      isMultiRival ? 'Falta a todos' : 'Falta aos dois',
                      'both_pending',
                    ),
                  ],
                ),
                const SizedBox(height: 6),
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text(
                    'Não zerados',
                    style: TextStyle(
                      fontSize: 13.5,
                      fontWeight: FontWeight.w700,
                      color: AppColors.ink,
                    ),
                  ),
                  subtitle: const Text(
                    'Oculta subtópicos sem atividade dos selecionados',
                    style: TextStyle(fontSize: 11.5, color: AppColors.muted),
                  ),
                  value: _onlyNonZero,
                  activeThumbColor: AppColors.green,
                  onChanged: (v) => setState(() => _onlyNonZero = v),
                ),

                // Subtopic Comparison Table
                SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: DataTable(
                    headingRowHeight: 38,
                    dataRowMinHeight: 46,
                    dataRowMaxHeight: 62,
                    columnSpacing: 14,
                    columns: [
                      const DataColumn(label: Text('Subtópico')),
                      ...participants.map(
                        (p) => DataColumn(
                          label: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Container(
                                width: 8,
                                height: 8,
                                decoration: BoxDecoration(
                                  color: p.color,
                                  shape: BoxShape.circle,
                                ),
                              ),
                              const SizedBox(width: 4),
                              Text(p.shortName),
                            ],
                          ),
                        ),
                      ),
                      const DataColumn(label: Text('Ação')),
                    ],
                    rows: leafRows.isEmpty
                        ? [
                            DataRow(
                              cells: [
                                const DataCell(Text('Nenhum subtópico neste filtro')),
                                ...List.generate(
                                  participants.length + 1,
                                  (_) => const DataCell(SizedBox.shrink()),
                                ),
                              ],
                            ),
                          ]
                        : leafRows.map((row) {
                            return DataRow(
                              cells: [
                                DataCell(
                                  SizedBox(
                                    width: 170,
                                    child: Text(
                                      row.leaf.title,
                                      maxLines: 2,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(
                                        fontSize: 12,
                                        fontWeight: FontWeight.w600,
                                      ),
                                    ),
                                  ),
                                ),
                                DataCell(
                                  _LeafCellPill(
                                    mastered: row.meMaster,
                                    attempts: row.myAttempts,
                                    acc: row.myAcc,
                                  ),
                                ),
                                ...row.rivalsData.map(
                                  (rd) => DataCell(
                                    _LeafCellPill(
                                      mastered: rd.mastered,
                                      attempts: rd.attempts,
                                      acc: rd.acc,
                                    ),
                                  ),
                                ),
                                DataCell(
                                  TextButton(
                                    onPressed: () => controller
                                        .startLeaf(row.leaf.id),
                                    child: const Text('Treinar'),
                                  ),
                                ),
                              ],
                            );
                          }).toList(),
                  ),
                ),
              ],
            ],
          ),
        ),
      ],
    );
  }

  Widget _diffChip(String label, String value) {
    final active = _diffFilter == value;
    return ChoiceChip(
      label: Text(label),
      selected: active,
      selectedColor: AppColors.wood,
      backgroundColor: AppColors.surfaceAlt,
      labelStyle: TextStyle(
        fontSize: 12,
        fontWeight: FontWeight.w700,
        color: active ? AppColors.card : AppColors.ink,
      ),
      onSelected: (_) => setState(() => _diffFilter = value),
    );
  }
}

class _PanelCard extends StatelessWidget {
  final Widget child;

  const _PanelCard({required this.child});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppColors.card,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.border, width: 1.5),
      ),
      child: child,
    );
  }
}

class _StatCol extends StatelessWidget {
  final String value;
  final String label;

  const _StatCol({required this.value, required this.label});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text(
          value,
          style: tabularStyle.copyWith(
            fontWeight: FontWeight.w800,
            fontSize: 14,
            color: AppColors.ink,
          ),
        ),
        Text(
          label,
          style: const TextStyle(fontSize: 11, color: AppColors.muted),
        ),
      ],
    );
  }
}

class _LeafCellPill extends StatelessWidget {
  final bool mastered;
  final int attempts;
  final int acc;

  const _LeafCellPill({
    required this.mastered,
    required this.attempts,
    required this.acc,
  });

  @override
  Widget build(BuildContext context) {
    final color = mastered
        ? AppColors.green
        : (attempts > 0 ? AppColors.blue : AppColors.muted);
    final label = mastered ? 'Dominado' : '$acc% ($attempts)';
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
      decoration: BoxDecoration(
        color: color.withAlpha(24),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Text(
        label,
        style: tabularStyle.copyWith(
          fontSize: 11.5,
          fontWeight: FontWeight.w700,
          color: color,
        ),
      ),
    );
  }
}

class _Participant {
  final PlayerProfile player;
  final bool isMe;
  final Color color;
  final String shortName;
  final NodeStats rootStats;

  const _Participant({
    required this.player,
    required this.isMe,
    required this.color,
    required this.shortName,
    required this.rootStats,
  });
}

class _RivalLeafData {
  final String uid;
  final LeafProgress? node;
  final bool mastered;
  final int attempts;
  final int acc;

  const _RivalLeafData({
    required this.uid,
    required this.node,
    required this.mastered,
    required this.attempts,
    required this.acc,
  });
}

class _LeafRow {
  final EditalNode leaf;
  final bool meMaster;
  final int myAttempts;
  final int myAcc;
  final List<_RivalLeafData> rivalsData;
  final bool allMastered;
  final bool noneMastered;
  final bool meAheadAll;
  final bool anyRivalAhead;
  final bool hasActivity;

  const _LeafRow({
    required this.leaf,
    required this.meMaster,
    required this.myAttempts,
    required this.myAcc,
    required this.rivalsData,
    required this.allMastered,
    required this.noneMastered,
    required this.meAheadAll,
    required this.anyRivalAhead,
    required this.hasActivity,
  });
}
