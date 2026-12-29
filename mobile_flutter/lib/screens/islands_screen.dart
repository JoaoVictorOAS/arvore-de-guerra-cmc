import 'package:material_ui/material_ui.dart';

import '../models.dart';
import '../state/game_controller.dart';

Future<void> showGoalDialog(BuildContext context, GameController controller) {
  return showDialog<void>(
    context: context,
    barrierDismissible: true,
    builder: (ctx) => _GoalDialog(controller: controller),
  );
}

class _GoalDialog extends StatefulWidget {
  final GameController controller;

  const _GoalDialog({required this.controller});

  @override
  State<_GoalDialog> createState() => _GoalDialogState();
}

class _GoalDialogState extends State<_GoalDialog> {
  static const _presets = [
    (label: '20 / 100%', qty: 20, pct: 100),
    (label: '10 / 90%', qty: 10, pct: 90),
    (label: '15 / 85%', qty: 15, pct: 85),
    (label: '5 / 80%', qty: 5, pct: 80),
  ];

  late final TextEditingController _qtyCtrl;
  late final TextEditingController _pctCtrl;
  bool _saving = false;

  @override
  void initState() {
    super.initState();
    _qtyCtrl = TextEditingController(text: '${widget.controller.profile.goalQty}');
    _pctCtrl = TextEditingController(text: '${widget.controller.profile.goalPct}');
  }

  @override
  void dispose() {
    _qtyCtrl.dispose();
    _pctCtrl.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    if (_saving) return;
    final parsedQty =
        int.tryParse(_qtyCtrl.text.trim()) ?? widget.controller.profile.goalQty;
    final parsedPct =
        int.tryParse(_pctCtrl.text.trim()) ?? widget.controller.profile.goalPct;
    setState(() => _saving = true);
    final ok = await widget.controller.updateGoal(parsedQty, parsedPct);
    if (!mounted) return;
    setState(() => _saving = false);
    if (ok) {
      Navigator.of(context).pop();
    }
  }

  @override
  Widget build(BuildContext context) {
    final currentQty = int.tryParse(_qtyCtrl.text.trim());
    final currentPct = int.tryParse(_pctCtrl.text.trim());

    return AlertDialog(
      backgroundColor: AppColors.card,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(18),
        side: const BorderSide(color: AppColors.border, width: 1.5),
      ),
      title: const Text(
        'Meta de domínio',
        style: TextStyle(color: AppColors.ink, fontWeight: FontWeight.w800),
      ),
      content: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: _presets.map((p) {
                final active = currentQty == p.qty && currentPct == p.pct;
                return ChoiceChip(
                  label: Text(p.label, style: tabularStyle),
                  selected: active,
                  selectedColor: AppColors.wood,
                  labelStyle: TextStyle(
                    color: active ? AppColors.card : AppColors.ink,
                    fontWeight: FontWeight.w700,
                    fontSize: 12.5,
                  ),
                  backgroundColor: AppColors.surfaceAlt,
                  onSelected: (_) {
                    setState(() {
                      _qtyCtrl.text = '${p.qty}';
                      _pctCtrl.text = '${p.pct}';
                    });
                  },
                );
              }).toList(),
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _qtyCtrl,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(
                      labelText: 'Questões mínimas',
                      hintText: '1..200',
                    ),
                    onChanged: (_) => setState(() {}),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: TextField(
                    controller: _pctCtrl,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(
                      labelText: 'Acerto mínimo (%)',
                      hintText: '10..100',
                    ),
                    onChanged: (_) => setState(() {}),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
      actions: [
        TextButton(
          onPressed: _saving ? null : () => Navigator.of(context).pop(),
          child: const Text('Cancelar'),
        ),
        ElevatedButton(
          onPressed: _saving ? null : _save,
          style: ElevatedButton.styleFrom(
            backgroundColor: AppColors.green,
            foregroundColor: AppColors.card,
          ),
          child: Text(_saving ? 'Salvando...' : 'Salvar meta'),
        ),
      ],
    );
  }
}

class IslandsScreen extends StatelessWidget {
  final GameController controller;

  const IslandsScreen({super.key, required this.controller});

  @override
  Widget build(BuildContext context) {
    final idx = controller.index;
    if (idx == null) {
      return const Center(child: CircularProgressIndicator());
    }

    final currentId = controller.currentNodeId;
    final currentNode = idx.nodeMap[currentId] ?? idx.root;

    if (currentNode.id == 'root') {
      return _BranchesOverview(controller: controller, index: idx);
    }
    if (currentNode.isLeaf) {
      return _ArenaView(
        key: ValueKey('${currentNode.id}_${controller.reviewMode}'),
        controller: controller,
        leaf: currentNode,
      );
    }
    return _NodeChildrenView(
      controller: controller,
      index: idx,
      node: currentNode,
    );
  }
}

class _BranchesOverview extends StatelessWidget {
  final GameController controller;
  final EditalIndex index;

  const _BranchesOverview({
    required this.controller,
    required this.index,
  });

  @override
  Widget build(BuildContext context) {
    final rootStats = controller.getNodeStats('root');

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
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
                  const Expanded(
                    child: Text(
                      'Ilhas do Edital',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.w800,
                        color: AppColors.ink,
                      ),
                    ),
                  ),
                  OutlinedButton.icon(
                    onPressed: () => showGoalDialog(context, controller),
                    icon: const Icon(Icons.track_changes, size: 16),
                    label: Text(
                      'Meta ${controller.profile.goalQty}/${controller.profile.goalPct}%',
                      style: tabularStyle.copyWith(fontWeight: FontWeight.w700),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Dominados: ${rootStats.mastered}/${rootStats.total}',
                    style: tabularStyle.copyWith(
                      color: AppColors.muted,
                      fontSize: 12.5,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                  Text(
                    '${rootStats.pct}% da árvore • acerto ${rootStats.accuracy}%',
                    style: tabularStyle.copyWith(
                      color: AppColors.muted,
                      fontSize: 12.5,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 6),
              ClipRRect(
                borderRadius: BorderRadius.circular(6),
                child: LinearProgressIndicator(
                  value: rootStats.pct / 100,
                  minHeight: 8,
                  backgroundColor: AppColors.surfaceAlt,
                  color: AppColors.green,
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        ...index.branches.map((branch) {
          final st = controller.getNodeStats(branch.id);
          final color = parseHexColor(branch.islandColor, AppColors.blue);
          return Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: InkWell(
              borderRadius: BorderRadius.circular(16),
              onTap: () => controller.setCurrentNode(branch.id),
              child: Container(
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
                        Container(
                          width: 42,
                          height: 42,
                          decoration: BoxDecoration(
                            color: color.withAlpha(28),
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(color: color.withAlpha(90)),
                          ),
                          child: Icon(branchIcon(branch.id), color: color),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                branch.islandName ?? branch.title,
                                style: TextStyle(
                                  fontSize: 11.5,
                                  fontWeight: FontWeight.w800,
                                  color: color,
                                ),
                              ),
                              Text(
                                branch.title,
                                style: const TextStyle(
                                  fontSize: 15.5,
                                  fontWeight: FontWeight.w800,
                                  color: AppColors.ink,
                                ),
                              ),
                            ],
                          ),
                        ),
                        const Icon(Icons.chevron_right, color: AppColors.muted),
                      ],
                    ),
                    if (branch.subtitle != null && branch.subtitle!.isNotEmpty) ...[
                      const SizedBox(height: 8),
                      Text(
                        branch.subtitle!,
                        style: const TextStyle(
                          fontSize: 12.5,
                          color: AppColors.muted,
                          height: 1.35,
                        ),
                      ),
                    ],
                    const SizedBox(height: 10),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          '${st.mastered}/${st.total} dominados',
                          style: tabularStyle.copyWith(
                            fontSize: 12,
                            color: AppColors.muted,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        Text(
                          '${st.pct}% • acerto ${st.accuracy}%',
                          style: tabularStyle.copyWith(
                            fontSize: 12,
                            color: AppColors.ink,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 6),
                    ClipRRect(
                      borderRadius: BorderRadius.circular(5),
                      child: LinearProgressIndicator(
                        value: st.pct / 100,
                        minHeight: 7,
                        backgroundColor: AppColors.surfaceAlt,
                        color: color,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        }),
      ],
    );
  }
}

class _NodeChildrenView extends StatelessWidget {
  final GameController controller;
  final EditalIndex index;
  final EditalNode node;

  const _NodeChildrenView({
    required this.controller,
    required this.index,
    required this.node,
  });

  @override
  Widget build(BuildContext context) {
    final st = controller.getNodeStats(node.id);
    return Column(
      children: [
        _SubNavHeader(
          title: node.title,
          subtitle: node.editalRef ??
              '${st.mastered}/${st.total} dominados • acerto ${st.accuracy}%',
          onBack: controller.navigateUp,
        ),
        Expanded(
          child: ListView.separated(
            padding: const EdgeInsets.all(14),
            itemCount: node.children.length,
            separatorBuilder: (_, _) => const SizedBox(height: 10),
            itemBuilder: (context, i) {
              final child = node.children[i];
              final childStats = controller.getNodeStats(child.id);
              final lp = controller.profile.nodes[child.id];
              final isLeaf = child.isLeaf;
              final status = isLeaf
                  ? (lp?.status ?? 'not_started')
                  : childStats.status;

              return InkWell(
                borderRadius: BorderRadius.circular(14),
                onTap: () => controller.setCurrentNode(child.id),
                child: Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: AppColors.card,
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(
                      color: status == 'mastered'
                          ? AppColors.green.withAlpha(130)
                          : AppColors.border,
                      width: 1.5,
                    ),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          _StatusBadge(status: status),
                          const SizedBox(width: 8),
                          if (child.editalRef != null)
                            Expanded(
                              child: Text(
                                child.editalRef!,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(
                                  fontSize: 11.5,
                                  color: AppColors.muted,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            )
                          else
                            const Spacer(),
                          const Icon(Icons.chevron_right, color: AppColors.muted),
                        ],
                      ),
                      const SizedBox(height: 8),
                      Text(
                        child.title,
                        style: const TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.w700,
                          color: AppColors.ink,
                        ),
                      ),
                      const SizedBox(height: 6),
                      if (isLeaf)
                        Row(
                          children: [
                            Text(
                              'Tentativas: ${lp?.attempts ?? 0} • Acerto: ${childStats.accuracy}%',
                              style: tabularStyle.copyWith(
                                fontSize: 12,
                                color: AppColors.muted,
                              ),
                            ),
                            const Spacer(),
                            if (child.theoryScroll != null)
                              TextButton.icon(
                                onPressed: () =>
                                    _showTheoryDialog(context, child),
                                style: TextButton.styleFrom(
                                  visualDensity: VisualDensity.compact,
                                  foregroundColor: AppColors.blue,
                                ),
                                icon: const Icon(Icons.menu_book_outlined, size: 16),
                                label: const Text('Pergaminho'),
                              ),
                          ],
                        )
                      else ...[
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              '${childStats.mastered}/${childStats.total} dominados',
                              style: tabularStyle.copyWith(
                                fontSize: 12,
                                color: AppColors.muted,
                              ),
                            ),
                            Text(
                              '${childStats.pct}%',
                              style: tabularStyle.copyWith(
                                fontSize: 12,
                                fontWeight: FontWeight.w700,
                                color: AppColors.ink,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 5),
                        ClipRRect(
                          borderRadius: BorderRadius.circular(4),
                          child: LinearProgressIndicator(
                            value: childStats.pct / 100,
                            minHeight: 6,
                            backgroundColor: AppColors.surfaceAlt,
                            color: status == 'mastered'
                                ? AppColors.green
                                : AppColors.blue,
                          ),
                        ),
                      ],
                    ],
                  ),
                ),
              );
            },
          ),
        ),
      ],
    );
  }
}

class _ArenaView extends StatefulWidget {
  final GameController controller;
  final EditalNode leaf;

  const _ArenaView({
    super.key,
    required this.controller,
    required this.leaf,
  });

  @override
  State<_ArenaView> createState() => _ArenaViewState();
}

class _ArenaViewState extends State<_ArenaView> {
  static const _letters = ['A', 'B', 'C', 'D'];

  int _cursor = 0;
  int? _selected;
  QuestionItem? _lockedQuestion;
  final List<String> _skippedHashes = [];

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      widget.controller.ensureCloudQuestionsForLeaf(widget.leaf.id);
    });
  }

  @override
  Widget build(BuildContext context) {
    final controller = widget.controller;
    final leaf = widget.leaf;
    final reviewMode = controller.reviewMode;
    final profile = controller.profile;
    final lp = profile.nodes[leaf.id] ?? const LeafProgress();
    final pool = controller.poolForLeaf(leaf.id);
    final answeredSet = lp.answeredHashes.toSet();
    final unansweredPool = pool
        .where((q) => !answeredSet.contains(hashQuestionText(q.question)))
        .toList();
    final answeredInPoolCount = pool.length - unansweredPool.length;

    QuestionItem? currentQuestion;
    if (_lockedQuestion != null) {
      currentQuestion = _lockedQuestion;
    } else if (reviewMode) {
      currentQuestion = pool.isNotEmpty ? pool[_cursor % pool.length] : null;
    } else if (unansweredPool.isNotEmpty) {
      final skippedSet = _skippedHashes.toSet();
      final unskipped = unansweredPool
          .where((q) => !skippedSet.contains(hashQuestionText(q.question)))
          .toList();
      if (unskipped.isNotEmpty) {
        currentQuestion = unskipped.first;
      } else {
        currentQuestion = unansweredPool[_cursor % unansweredPool.length];
      }
    }

    final accuracy =
        lp.attempts > 0 ? ((lp.correct / lp.attempts) * 100).round() : 0;
    final qtyProgress =
        (lp.attempts / (profile.goalQty > 0 ? profile.goalQty : 1)).clamp(0.0, 1.0);
    final loadingCloud = controller.loadingCloudLeaf == leaf.id;

    return Column(
      children: [
        _SubNavHeader(
          title: leaf.title,
          subtitle: leaf.editalRef,
          onBack: controller.navigateUp,
        ),
        Expanded(
          child: ListView(
            padding: const EdgeInsets.all(14),
            children: [
              // Clean Arena Header Card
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
                    Wrap(
                      spacing: 6,
                      runSpacing: 6,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      children: [
                        if (reviewMode)
                          const _PillTag(
                            label: 'Revisão SRS',
                            color: AppColors.blue,
                            icon: Icons.shield_outlined,
                          ),
                        if (lp.status == 'mastered')
                          const _PillTag(
                            label: 'Dominado',
                            color: AppColors.green,
                            icon: Icons.check_circle_outline,
                          ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        if (leaf.theoryScroll != null)
                          OutlinedButton.icon(
                            onPressed: () => _showTheoryDialog(context, leaf),
                            icon: const Icon(Icons.menu_book_outlined, size: 16),
                            label: const Text('Pergaminho'),
                          ),
                        OutlinedButton.icon(
                          onPressed: () => showGoalDialog(context, controller),
                          icon: const Icon(Icons.track_changes, size: 16),
                          label: const Text('Meta'),
                        ),
                        OutlinedButton.icon(
                          onPressed: () {
                            setState(() {
                              _selected = null;
                              _lockedQuestion = null;
                              _skippedHashes.clear();
                              _cursor = 0;
                            });
                            controller.resetLeafProgress(leaf.id);
                          },
                          icon: const Icon(Icons.refresh, size: 16),
                          label: const Text('Reiniciar'),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Flexible(
                          child: Text(
                            'Tentativas: ${lp.attempts}/${profile.goalQty}, acerto: $accuracy%',
                            style: tabularStyle.copyWith(
                              fontSize: 12.5,
                              fontWeight: FontWeight.w700,
                              color: AppColors.ink,
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Text(
                          'Meta: ${profile.goalQty} (${profile.goalPct}%)',
                          style: tabularStyle.copyWith(
                            fontSize: 12.5,
                            fontWeight: FontWeight.w600,
                            color: AppColors.muted,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 6),
                    ClipRRect(
                      borderRadius: BorderRadius.circular(5),
                      child: LinearProgressIndicator(
                        value: qtyProgress,
                        minHeight: 8,
                        backgroundColor: AppColors.surfaceAlt,
                        color: lp.status == 'mastered'
                            ? AppColors.green
                            : AppColors.blue,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 12),

              // Victory Banner when mastered
              if (lp.status == 'mastered' && !reviewMode) ...[
                Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: const Color(0xFFE5F4EA),
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(color: AppColors.green.withAlpha(110)),
                  ),
                  child: Column(
                    children: [
                      const Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Icon(Icons.emoji_events_outlined,
                              color: AppColors.green, size: 22),
                          SizedBox(width: 8),
                          Text(
                            'Subtópico dominado',
                            style: TextStyle(
                              fontSize: 15.5,
                              fontWeight: FontWeight.w800,
                              color: AppColors.green,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 4),
                      const Text(
                        'Enviado para a Fila de Revisão. Você pode continuar treinando ou voltar.',
                        textAlign: TextAlign.center,
                        style: TextStyle(fontSize: 12.5, color: AppColors.ink),
                      ),
                      const SizedBox(height: 10),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          OutlinedButton.icon(
                            onPressed: controller.navigateUp,
                            icon: const Icon(Icons.arrow_upward, size: 16),
                            label: const Text('Voltar'),
                          ),
                          const SizedBox(width: 10),
                          ElevatedButton.icon(
                            onPressed: () => controller.setCurrentNode('root'),
                            style: ElevatedButton.styleFrom(
                              backgroundColor: AppColors.green,
                              foregroundColor: AppColors.card,
                            ),
                            icon: const Icon(Icons.home_outlined, size: 16),
                            label: const Text('Menu inicial'),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
              ],

              // Question Area
              if (currentQuestion != null)
                _buildQuestionCard(
                  context,
                  controller,
                  leaf,
                  lp,
                  currentQuestion,
                  pool.length,
                  answeredInPoolCount,
                  reviewMode,
                )
              else if (loadingCloud)
                _EmptyCard(
                  icon: Icons.cloud_download_outlined,
                  message: 'Carregando questões da nuvem...',
                  loading: true,
                )
              else if (!reviewMode && pool.isNotEmpty && unansweredPool.isEmpty)
                Container(
                  padding: const EdgeInsets.all(20),
                  decoration: BoxDecoration(
                    color: AppColors.card,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: AppColors.border, width: 1.5),
                  ),
                  child: Column(
                    children: [
                      const Icon(Icons.task_alt, size: 36, color: AppColors.green),
                      const SizedBox(height: 10),
                      Text(
                        'Você já respondeu todas as ${pool.length} questões disponíveis deste subtópico.',
                        textAlign: TextAlign.center,
                        style: const TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w600,
                          color: AppColors.ink,
                        ),
                      ),
                      const SizedBox(height: 14),
                      ElevatedButton.icon(
                        onPressed: () =>
                            controller.startLeaf(leaf.id, isReview: true),
                        style: ElevatedButton.styleFrom(
                          backgroundColor: AppColors.green,
                          foregroundColor: AppColors.card,
                        ),
                        icon: const Icon(Icons.replay),
                        label: const Text('Revisar questões'),
                      ),
                    ],
                  ),
                )
              else
                const _EmptyCard(
                  icon: Icons.quiz_outlined,
                  message: 'Nenhuma questão carregada para este subtópico.',
                ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildQuestionCard(
    BuildContext context,
    GameController controller,
    EditalNode leaf,
    LeafProgress lp,
    QuestionItem q,
    int poolLen,
    int answeredInPoolCount,
    bool reviewMode,
  ) {
    final qPos = reviewMode
        ? 'Questão ${_cursor + 1}'
        : 'Questão ${(_lockedQuestion != null ? answeredInPoolCount : answeredInPoolCount + 1).clamp(1, poolLen)}/$poolLen';
    final sourceLabel = q.source == 'cloud' ? 'nuvem' : 'offline';

    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppColors.card,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.border, width: 1.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Wrap(
            spacing: 8,
            runSpacing: 6,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              Text(
                '$qPos ($sourceLabel)',
                style: tabularStyle.copyWith(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  color: AppColors.muted,
                ),
              ),
              if (q.difficulty != null && q.difficulty!.isNotEmpty)
                _PillTag(label: q.difficulty!, color: AppColors.muted),
              if (q.legalRef != null && q.legalRef!.isNotEmpty)
                _PillTag(label: q.legalRef!, color: AppColors.blue),
            ],
          ),
          const SizedBox(height: 12),
          Text(
            q.question,
            style: const TextStyle(
              fontSize: 15.5,
              fontWeight: FontWeight.w700,
              color: AppColors.ink,
              height: 1.4,
            ),
          ),
          const SizedBox(height: 14),
          ...List.generate(q.options.length, (i) {
            final isAnswered = _selected != null;
            final isCorrectOpt = i == q.correctIndex;
            final isChosen = i == _selected;

            Color bg = AppColors.bg;
            Color border = AppColors.border;
            Color badgeBg = AppColors.surfaceAlt;
            Color badgeFg = AppColors.ink;

            if (isAnswered) {
              if (isCorrectOpt) {
                bg = const Color(0xFFE1F3E7);
                border = AppColors.green;
                badgeBg = AppColors.green;
                badgeFg = AppColors.card;
              } else if (isChosen) {
                bg = const Color(0xFFFBE6E2);
                border = AppColors.red;
                badgeBg = AppColors.red;
                badgeFg = AppColors.card;
              }
            }

            return Padding(
              padding: const EdgeInsets.only(bottom: 9),
              child: InkWell(
                borderRadius: BorderRadius.circular(12),
                onTap: isAnswered
                    ? null
                    : () async {
                        setState(() {
                          _lockedQuestion = q;
                          _selected = i;
                        });
                        await controller.recordAnswer(
                          leaf.id,
                          q,
                          i,
                          isReview: reviewMode,
                        );
                      },
                child: Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: bg,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: border, width: 1.5),
                  ),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        width: 26,
                        height: 26,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          color: badgeBg,
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: Text(
                          _letters[i],
                          style: TextStyle(
                            fontWeight: FontWeight.w800,
                            fontSize: 13,
                            color: badgeFg,
                          ),
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Padding(
                          padding: const EdgeInsets.only(top: 2),
                          child: Text(
                            q.options[i],
                            style: const TextStyle(
                              fontSize: 14,
                              color: AppColors.ink,
                              height: 1.35,
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            );
          }),

          if (_selected != null) ...[
            const SizedBox(height: 6),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: _selected == q.correctIndex
                    ? const Color(0xFFE5F4EA)
                    : const Color(0xFFFBE9E6),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(
                  color: (_selected == q.correctIndex
                          ? AppColors.green
                          : AppColors.red)
                      .withAlpha(110),
                ),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    _selected == q.correctIndex
                        ? 'Resposta correta'
                        : 'Resposta incorreta, salva no Caderno de Erros',
                    style: TextStyle(
                      fontWeight: FontWeight.w800,
                      fontSize: 13.5,
                      color: _selected == q.correctIndex
                          ? AppColors.green
                          : AppColors.red,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    q.explanation,
                    style: const TextStyle(
                      fontSize: 13,
                      color: AppColors.ink,
                      height: 1.35,
                    ),
                  ),
                ],
              ),
            ),
          ],

          const SizedBox(height: 14),
          Row(
            children: [
              if (lp.status != 'mastered')
                OutlinedButton(
                  onPressed: () => controller.markLeafMastered(leaf.id),
                  child: const Text('Marcar dominado'),
                ),
              const Spacer(),
              ElevatedButton(
                onPressed: () {
                  if (reviewMode) {
                    setState(() {
                      _selected = null;
                      _lockedQuestion = null;
                      _cursor += 1;
                    });
                    return;
                  }
                  if (_selected != null) {
                    setState(() {
                      _selected = null;
                      _lockedQuestion = null;
                    });
                  } else {
                    final qHash = hashQuestionText(q.question);
                    final unansweredCount = controller
                        .poolForLeaf(leaf.id)
                        .where((item) => !lp.answeredHashes
                            .contains(hashQuestionText(item.question)))
                        .length;
                    setState(() {
                      if (!_skippedHashes.contains(qHash)) {
                        _skippedHashes.add(qHash);
                      }
                      if (_skippedHashes.length >= unansweredCount) {
                        _skippedHashes.clear();
                        _cursor += 1;
                      }
                    });
                  }
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.green,
                  foregroundColor: AppColors.card,
                ),
                child: Text(
                  _selected != null ? 'Próxima questão' : 'Pular questão',
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

void _showTheoryDialog(BuildContext context, EditalNode leaf) {
  final ts = leaf.theoryScroll;
  if (ts == null) return;
  showDialog<void>(
    context: context,
    builder: (ctx) => AlertDialog(
      backgroundColor: AppColors.card,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(18),
        side: const BorderSide(color: AppColors.border, width: 1.5),
      ),
      title: Text(
        leaf.title,
        style: const TextStyle(
          color: AppColors.ink,
          fontWeight: FontWeight.w800,
          fontSize: 16.5,
        ),
      ),
      content: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              ts.summary,
              style: const TextStyle(
                fontSize: 13.5,
                color: AppColors.ink,
                height: 1.4,
              ),
            ),
            const SizedBox(height: 12),
            const Text(
              'Pontos-chave',
              style: TextStyle(
                fontWeight: FontWeight.w800,
                fontSize: 13,
                color: AppColors.wood,
              ),
            ),
            const SizedBox(height: 6),
            ...ts.keyPoints.map(
              (pt) => Padding(
                padding: const EdgeInsets.only(bottom: 5),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('• ',
                        style: TextStyle(
                            fontWeight: FontWeight.w800,
                            color: AppColors.green)),
                    Expanded(
                      child: Text(
                        pt,
                        style: const TextStyle(
                          fontSize: 13,
                          color: AppColors.ink,
                          height: 1.35,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
            if (ts.mnemonic != null && ts.mnemonic!.isNotEmpty) ...[
              const SizedBox(height: 10),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: const Color(0xFFFAF0D7),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Text(
                  'Mnemônico: ${ts.mnemonic}',
                  style: const TextStyle(
                    fontSize: 12.5,
                    fontWeight: FontWeight.w700,
                    color: AppColors.ink,
                  ),
                ),
              ),
            ],
            if (ts.examTrap != null && ts.examTrap!.isNotEmpty) ...[
              const SizedBox(height: 8),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: const Color(0xFFFBE9E6),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Text(
                  'Pegadinha de prova: ${ts.examTrap}',
                  style: const TextStyle(
                    fontSize: 12.5,
                    fontWeight: FontWeight.w700,
                    color: AppColors.red,
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
      actions: [
        ElevatedButton(
          onPressed: () => Navigator.of(ctx).pop(),
          style: ElevatedButton.styleFrom(
            backgroundColor: AppColors.wood,
            foregroundColor: AppColors.card,
          ),
          child: const Text('Fechar'),
        ),
      ],
    ),
  );
}

class _SubNavHeader extends StatelessWidget {
  final String title;
  final String? subtitle;
  final VoidCallback onBack;

  const _SubNavHeader({
    required this.title,
    this.subtitle,
    required this.onBack,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
      decoration: const BoxDecoration(
        color: AppColors.surfaceAlt,
        border: Border(bottom: BorderSide(color: AppColors.border)),
      ),
      child: Row(
        children: [
          IconButton(
            onPressed: onBack,
            icon: const Icon(Icons.arrow_back, color: AppColors.wood),
            tooltip: 'Voltar',
          ),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontWeight: FontWeight.w800,
                    fontSize: 14.5,
                    color: AppColors.ink,
                  ),
                ),
                if (subtitle != null && subtitle!.isNotEmpty)
                  Text(
                    subtitle!,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: tabularStyle.copyWith(
                      fontSize: 11.5,
                      color: AppColors.muted,
                    ),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _StatusBadge extends StatelessWidget {
  final String status;

  const _StatusBadge({required this.status});

  @override
  Widget build(BuildContext context) {
    late final String label;
    late final Color color;
    switch (status) {
      case 'mastered':
        label = 'Dominado';
        color = AppColors.green;
        break;
      case 'in_progress':
        label = 'Em progresso';
        color = AppColors.blue;
        break;
      default:
        label = 'Não iniciado';
        color = AppColors.muted;
    }
    return _PillTag(label: label, color: color);
  }
}

class _PillTag extends StatelessWidget {
  final String label;
  final Color color;
  final IconData? icon;

  const _PillTag({
    required this.label,
    required this.color,
    this.icon,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(
        color: color.withAlpha(25),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: color.withAlpha(90)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (icon != null) ...[
            Icon(icon, size: 13, color: color),
            const SizedBox(width: 4),
          ],
          Text(
            label,
            style: TextStyle(
              fontSize: 11.5,
              fontWeight: FontWeight.w700,
              color: color,
            ),
          ),
        ],
      ),
    );
  }
}

class _EmptyCard extends StatelessWidget {
  final IconData icon;
  final String message;
  final bool loading;

  const _EmptyCard({
    required this.icon,
    required this.message,
    this.loading = false,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: AppColors.card,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.border, width: 1.5),
      ),
      child: Column(
        children: [
          if (loading)
            const CircularProgressIndicator()
          else
            Icon(icon, size: 32, color: AppColors.muted),
          const SizedBox(height: 10),
          Text(
            message,
            textAlign: TextAlign.center,
            style: const TextStyle(color: AppColors.muted, fontSize: 13.5),
          ),
        ],
      ),
    );
  }
}
