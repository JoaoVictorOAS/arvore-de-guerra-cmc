import 'package:material_ui/material_ui.dart';

import '../models.dart';
import '../state/game_controller.dart';

class ReviewScreen extends StatefulWidget {
  final GameController controller;

  const ReviewScreen({super.key, required this.controller});

  @override
  State<ReviewScreen> createState() => _ReviewScreenState();
}

class _ReviewScreenState extends State<ReviewScreen> {
  int _subTab = 0; // 0 = SRS, 1 = Erros
  String _errorFilter = 'open'; // open | resolved | all
  String? _editingNoteId;
  final TextEditingController _noteCtrl = TextEditingController();

  @override
  void dispose() {
    _noteCtrl.dispose();
    super.dispose();
  }

  String _formatDate(int? ms) {
    if (ms == null) return 'Hoje';
    final d = DateTime.fromMillisecondsSinceEpoch(ms);
    final dd = d.day.toString().padLeft(2, '0');
    final mm = d.month.toString().padLeft(2, '0');
    final yyyy = d.year.toString();
    return '$dd/$mm/$yyyy';
  }

  @override
  Widget build(BuildContext context) {
    final controller = widget.controller;
    final idx = controller.index;
    if (idx == null) {
      return const Center(child: CircularProgressIndicator());
    }

    final dueLeaves = controller.dueReviewLeaves;
    final masteredLeaves = idx.allLeaves
        .where((l) => controller.profile.nodes[l.id]?.status == 'mastered')
        .toList();

    final filteredErrors = controller.errorNotes.where((e) {
      if (_errorFilter == 'open') return !e.resolved;
      if (_errorFilter == 'resolved') return e.resolved;
      return true;
    }).toList();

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
              const Text(
                'Revisão e Caderno de Erros',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.w800,
                  color: AppColors.ink,
                ),
              ),
              const SizedBox(height: 4),
              const Text(
                'Revisão espaçada (1, 3, 7, 15, 30 e 60 dias) e erros salvos automaticamente',
                style: TextStyle(fontSize: 12.5, color: AppColors.muted),
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: ChoiceChip(
                      label: SizedBox(
                        width: double.infinity,
                        child: Text(
                          'Revisão (${dueLeaves.length})',
                          textAlign: TextAlign.center,
                          style: tabularStyle.copyWith(
                            fontWeight: FontWeight.w700,
                            color: _subTab == 0 ? AppColors.card : AppColors.ink,
                          ),
                        ),
                      ),
                      selected: _subTab == 0,
                      selectedColor: AppColors.wood,
                      backgroundColor: AppColors.surfaceAlt,
                      onSelected: (_) => setState(() => _subTab = 0),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: ChoiceChip(
                      label: SizedBox(
                        width: double.infinity,
                        child: Text(
                          'Erros (${controller.openErrorCount})',
                          textAlign: TextAlign.center,
                          style: tabularStyle.copyWith(
                            fontWeight: FontWeight.w700,
                            color: _subTab == 1 ? AppColors.card : AppColors.ink,
                          ),
                        ),
                      ),
                      selected: _subTab == 1,
                      selectedColor: AppColors.wood,
                      backgroundColor: AppColors.surfaceAlt,
                      onSelected: (_) => setState(() => _subTab = 1),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        if (_subTab == 0)
          _buildSrsTab(controller, masteredLeaves, dueLeaves)
        else
          _buildErrorsTab(controller, idx, filteredErrors),
      ],
    );
  }

  Widget _buildSrsTab(
    GameController controller,
    List<EditalNode> masteredLeaves,
    List<String> dueLeaves,
  ) {
    if (masteredLeaves.isEmpty) {
      return Container(
        padding: const EdgeInsets.all(24),
        decoration: BoxDecoration(
          color: AppColors.card,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: AppColors.border, width: 1.5),
        ),
        child: const Column(
          children: [
            Icon(Icons.shield_outlined, size: 34, color: AppColors.muted),
            SizedBox(height: 8),
            Text(
              'Nenhum subtópico dominado ainda',
              style: TextStyle(color: AppColors.muted, fontSize: 13.5),
            ),
          ],
        ),
      );
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.only(bottom: 8, left: 2),
          child: Text(
            'Subtópicos dominados (${masteredLeaves.length})',
            style: tabularStyle.copyWith(
              fontSize: 14,
              fontWeight: FontWeight.w800,
              color: AppColors.ink,
            ),
          ),
        ),
        ...masteredLeaves.map((leaf) {
          final lp = controller.profile.nodes[leaf.id];
          final isDue = dueLeaves.contains(leaf.id);
          final nextDate = _formatDate(lp?.nextReviewAtMs);
          return Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: InkWell(
              borderRadius: BorderRadius.circular(14),
              onTap: () => controller.startLeaf(leaf.id, isReview: true),
              child: Container(
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: AppColors.card,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(
                    color: isDue ? AppColors.gold : AppColors.border,
                    width: isDue ? 1.8 : 1.5,
                  ),
                ),
                child: Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Wrap(
                            spacing: 8,
                            runSpacing: 4,
                            crossAxisAlignment: WrapCrossAlignment.center,
                            children: [
                              Container(
                                padding: const EdgeInsets.symmetric(
                                    horizontal: 8, vertical: 2),
                                decoration: BoxDecoration(
                                  color: (isDue ? AppColors.gold : AppColors.blue)
                                      .withAlpha(28),
                                  borderRadius: BorderRadius.circular(12),
                                ),
                                child: Text(
                                  isDue
                                      ? 'Revisar agora'
                                      : 'Próxima: $nextDate',
                                  style: tabularStyle.copyWith(
                                    fontSize: 11.5,
                                    fontWeight: FontWeight.w700,
                                    color:
                                        isDue ? AppColors.gold : AppColors.blue,
                                  ),
                                ),
                              ),
                              Text(
                                'Estágio ${lp?.srsStage ?? 0}/5',
                                style: tabularStyle.copyWith(
                                  fontSize: 11.5,
                                  color: AppColors.muted,
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 6),
                          Text(
                            leaf.title,
                            style: const TextStyle(
                              fontSize: 14.5,
                              fontWeight: FontWeight.w700,
                              color: AppColors.ink,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            'Acertos: ${lp?.correct ?? 0}/${lp?.attempts ?? 0}',
                            style: tabularStyle.copyWith(
                              fontSize: 12,
                              color: AppColors.muted,
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(width: 8),
                    ElevatedButton(
                      onPressed: () =>
                          controller.startLeaf(leaf.id, isReview: true),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: AppColors.green,
                        foregroundColor: AppColors.card,
                        padding: const EdgeInsets.symmetric(
                            horizontal: 12, vertical: 10),
                      ),
                      child: const Text('Revisar'),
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

  Widget _buildErrorsTab(
    GameController controller,
    EditalIndex idx,
    List<ErrorNote> filteredErrors,
  ) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            _filterChip('Pendentes', 'open'),
            _filterChip('Superados', 'resolved'),
            _filterChip('Todos', 'all'),
          ],
        ),
        const SizedBox(height: 10),
        if (filteredErrors.isEmpty)
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(24),
            decoration: BoxDecoration(
              color: AppColors.card,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: AppColors.border, width: 1.5),
            ),
            child: const Column(
              children: [
                Icon(Icons.check_circle_outline,
                    size: 32, color: AppColors.muted),
                SizedBox(height: 8),
                Text(
                  'Nenhum erro nesta lista',
                  style: TextStyle(color: AppColors.muted, fontSize: 13.5),
                ),
              ],
            ),
          )
        else
          ...filteredErrors.map((err) {
            final leafTitle = idx.nodeMap[err.leafId]?.title ?? err.leafId;
            final isEditing = _editingNoteId == err.id;
            return Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Container(
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: AppColors.card,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: AppColors.border, width: 1.5),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(
                              horizontal: 8, vertical: 2),
                          decoration: BoxDecoration(
                            color: AppColors.red.withAlpha(25),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Text(
                            '${err.missCount}x',
                            style: tabularStyle.copyWith(
                              fontSize: 11.5,
                              fontWeight: FontWeight.w800,
                              color: AppColors.red,
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        if (err.resolved)
                          Container(
                            padding: const EdgeInsets.symmetric(
                                horizontal: 8, vertical: 2),
                            decoration: BoxDecoration(
                              color: AppColors.green.withAlpha(25),
                              borderRadius: BorderRadius.circular(12),
                            ),
                            child: const Text(
                              'Superado',
                              style: TextStyle(
                                fontSize: 11.5,
                                fontWeight: FontWeight.w700,
                                color: AppColors.green,
                              ),
                            ),
                          ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            leafTitle,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(
                              fontSize: 12,
                              color: AppColors.muted,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Text(
                      err.question,
                      style: const TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w700,
                        color: AppColors.ink,
                        height: 1.35,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      'Sua resposta: ${err.chosenWrong}',
                      style: const TextStyle(
                        fontSize: 12.5,
                        color: AppColors.red,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                    const SizedBox(height: 3),
                    Text(
                      'Gabarito: ${err.correctAnswer}',
                      style: const TextStyle(
                        fontSize: 12.5,
                        color: AppColors.green,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    if (err.explanation.isNotEmpty) ...[
                      const SizedBox(height: 6),
                      Text(
                        err.explanation,
                        style: const TextStyle(
                          fontSize: 12.5,
                          color: AppColors.muted,
                          height: 1.35,
                        ),
                      ),
                    ],
                    const SizedBox(height: 10),
                    if (isEditing) ...[
                      TextField(
                        controller: _noteCtrl,
                        maxLines: 3,
                        decoration: const InputDecoration(
                          hintText: 'Escreva uma anotação para revisar depois',
                          labelText: 'Anotação pessoal',
                        ),
                      ),
                      const SizedBox(height: 8),
                      Row(
                        children: [
                          ElevatedButton(
                            onPressed: () async {
                              await controller.saveErrorNoteEdit(
                                err.id,
                                userNote: _noteCtrl.text,
                              );
                              if (mounted) {
                                setState(() => _editingNoteId = null);
                              }
                            },
                            style: ElevatedButton.styleFrom(
                              backgroundColor: AppColors.green,
                              foregroundColor: AppColors.card,
                            ),
                            child: const Text('Salvar nota'),
                          ),
                          const SizedBox(width: 8),
                          TextButton(
                            onPressed: () =>
                                setState(() => _editingNoteId = null),
                            child: const Text('Cancelar'),
                          ),
                        ],
                      ),
                    ] else ...[
                      Text(
                        err.userNote.isNotEmpty
                            ? 'Nota: ${err.userNote}'
                            : 'Sem anotação pessoal',
                        style: const TextStyle(
                          fontSize: 12.5,
                          fontStyle: FontStyle.italic,
                          color: AppColors.ink,
                        ),
                      ),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 8,
                        runSpacing: 6,
                        children: [
                          OutlinedButton.icon(
                            onPressed: () {
                              setState(() {
                                _editingNoteId = err.id;
                                _noteCtrl.text = err.userNote;
                              });
                            },
                            icon: const Icon(Icons.edit_note, size: 16),
                            label: Text(
                              err.userNote.isNotEmpty
                                  ? 'Editar nota'
                                  : 'Adicionar nota',
                            ),
                          ),
                          OutlinedButton.icon(
                            onPressed: () => controller.saveErrorNoteEdit(
                              err.id,
                              resolved: !err.resolved,
                            ),
                            icon: const Icon(Icons.check_circle_outline, size: 16),
                            label: Text(
                              err.resolved ? 'Reabrir' : 'Marcar superado',
                            ),
                          ),
                          IconButton(
                            onPressed: () => controller.removeErrorNote(err.id),
                            icon: const Icon(Icons.delete_outline,
                                color: AppColors.red),
                            tooltip: 'Excluir erro',
                          ),
                        ],
                      ),
                    ],
                  ],
                ),
              ),
            );
          }),
      ],
    );
  }

  Widget _filterChip(String label, String value) {
    final active = _errorFilter == value;
    return ChoiceChip(
      label: Text(label),
      selected: active,
      selectedColor: AppColors.wood,
      backgroundColor: AppColors.surfaceAlt,
      labelStyle: TextStyle(
        color: active ? AppColors.card : AppColors.ink,
        fontWeight: FontWeight.w700,
        fontSize: 12.5,
      ),
      onSelected: (_) => setState(() => _errorFilter = value),
    );
  }
}
