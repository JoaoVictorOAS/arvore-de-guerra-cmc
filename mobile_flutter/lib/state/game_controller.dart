import 'dart:async';
import 'dart:math';

import 'package:firebase_auth/firebase_auth.dart';
import 'package:material_ui/material_ui.dart';

import '../models.dart';
import '../services/firebase_service.dart';

class GameController extends ChangeNotifier {
  final FirebaseService _service = FirebaseService();
  final GlobalKey<ScaffoldMessengerState> messengerKey =
      GlobalKey<ScaffoldMessengerState>();

  EditalIndex? _index;
  Map<String, List<QuestionItem>> _offlineQuestions = const {};
  bool _assetsReady = false;
  bool _authLoading = true;
  bool _signingIn = false;
  String? _authError;

  User? _user;
  PlayerProfile _profile = const PlayerProfile(uid: '', displayName: 'Visitante');
  List<ErrorNote> _errorNotes = const [];
  List<Alliance> _alliances = const [];
  Map<String, PlayerProfile> _allianceMembers = const {};

  int _mainTabIndex = 0;
  String _currentNodeId = 'root';
  bool _reviewMode = false;

  final Map<String, List<QuestionItem>> _cloudQuestionsByLeaf = {};
  final Set<String> _loadedCloudLeaves = {};
  String? _loadingCloudLeaf;

  StreamSubscription<User?>? _authSub;
  StreamSubscription<PlayerProfile?>? _playerSub;
  StreamSubscription<List<ErrorNote>>? _errorsSub;
  StreamSubscription<List<Alliance>>? _alliancesSub;

  EditalIndex? get index => _index;
  bool get isReady => _assetsReady && !_authLoading;
  bool get signingIn => _signingIn;
  String? get authError => _authError;
  User? get user => _user;
  PlayerProfile get profile => _profile;
  List<ErrorNote> get errorNotes => _errorNotes;
  List<Alliance> get alliances => _alliances;
  Map<String, PlayerProfile> get allianceMembers => _allianceMembers;
  int get mainTabIndex => _mainTabIndex;
  String get currentNodeId => _currentNodeId;
  bool get reviewMode => _reviewMode;
  String? get loadingCloudLeaf => _loadingCloudLeaf;

  Future<void> init() async {
    try {
      final results = await Future.wait([
        _service.loadEditalIndex(),
        _service.loadOfflineQuestions(),
      ]);
      _index = results[0] as EditalIndex;
      _offlineQuestions = results[1] as Map<String, List<QuestionItem>>;
      _assetsReady = true;
    } catch (e) {
      _authError = 'Erro ao carregar dados do edital: $e';
      _assetsReady = true;
    }

    _authSub = _service.auth.authStateChanges().listen(_onAuthChanged);
    notifyListeners();
  }

  void showToast(String message, {bool isError = false, bool isSuccess = false}) {
    final messenger = messengerKey.currentState;
    if (messenger == null) return;
    messenger.hideCurrentSnackBar();
    messenger.showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: isError
            ? AppColors.red
            : (isSuccess ? AppColors.green : AppColors.wood),
        behavior: SnackBarBehavior.floating,
        duration: const Duration(seconds: 3),
      ),
    );
  }

  Map<String, LeafProgress> _normalizeNodes(Map<String, LeafProgress> raw) {
    final idx = _index;
    if (idx == null) return raw;
    final merged = <String, LeafProgress>{
      ..._service.buildDefaultNodes(idx),
      ...raw,
    };
    for (final id in const ['l-3-3-1', 'l-3-3-2']) {
      final n = merged[id];
      if (n != null &&
          n.status == 'mastered' &&
          n.attempts == 0 &&
          n.lastReviewedMs == null) {
        merged[id] = n.copyWith(status: 'not_started', srsStage: 0);
      }
    }
    return merged;
  }

  Future<void> _onAuthChanged(User? nextUser) async {
    _cancelFirestoreSubs();
    _user = nextUser;
    _authLoading = false;

    if (nextUser == null) {
      _profile = const PlayerProfile(uid: '', displayName: 'Visitante');
      _errorNotes = const [];
      _alliances = const [];
      _allianceMembers = const {};
      _cloudQuestionsByLeaf.clear();
      _loadedCloudLeaves.clear();
      _mainTabIndex = 0;
      _currentNodeId = 'root';
      _reviewMode = false;
      notifyListeners();
      return;
    }

    _authError = null;
    notifyListeners();

    final idx = _index;
    if (idx == null) return;

    try {
      final ensured = await _service.ensurePlayerProfile(
        nextUser.uid,
        nextUser.displayName,
        nextUser.photoURL,
        idx,
      );
      _profile = ensured.copyWith(nodes: _normalizeNodes(ensured.nodes));
      notifyListeners();

      _playerSub = _service.subscribePlayer(nextUser.uid).listen(
        (data) {
          if (data == null) return;
          _profile = data.copyWith(nodes: _normalizeNodes(data.nodes));
          notifyListeners();
        },
        onError: (_) {},
      );

      _errorsSub = _service.subscribeErrorNotes(nextUser.uid).listen(
        (notes) {
          _errorNotes = notes;
          notifyListeners();
        },
        onError: (_) {},
      );

      _alliancesSub = _service.subscribeAlliances(nextUser.uid).listen(
        (list) {
          _alliances = list;
          notifyListeners();
          final allIds = list.expand((a) => a.memberIds).toSet().toList();
          if (allIds.isNotEmpty) {
            refreshAllianceMembers(allIds);
          }
        },
        onError: (_) {},
      );
    } catch (e) {
      showToast('Erro ao sincronizar perfil na nuvem.', isError: true);
    }
  }

  void _cancelFirestoreSubs() {
    _playerSub?.cancel();
    _errorsSub?.cancel();
    _alliancesSub?.cancel();
    _playerSub = null;
    _errorsSub = null;
    _alliancesSub = null;
  }

  Future<void> signInWithGoogle() async {
    if (_signingIn) return;
    _signingIn = true;
    _authError = null;
    notifyListeners();
    try {
      final user = await _service.signInWithGoogle();
      if (user != null) {
        showToast(
          'Bem-vindo(a), ${user.displayName ?? 'Guardião'}!',
          isSuccess: true,
        );
      }
    } catch (e) {
      final detail = e.toString().replaceAll('\n', ' ').trim();
      final shortDetail = detail.length > 140 ? '${detail.substring(0, 140)}...' : detail;
      _authError = 'Não foi possível entrar com o Google. ($shortDetail)';
    } finally {
      _signingIn = false;
      notifyListeners();
    }
  }

  Future<void> signOut() async {
    await _service.signOut();
    showToast('Sessão encerrada.');
  }

  void setMainTab(int tabIndex) {
    _mainTabIndex = tabIndex.clamp(0, 3);
    notifyListeners();
  }

  void setCurrentNode(String nodeId, {bool isReview = false}) {
    _currentNodeId = nodeId;
    _reviewMode = isReview;
    notifyListeners();
  }

  void startLeaf(String leafId, {bool isReview = false}) {
    _reviewMode = isReview;
    _currentNodeId = leafId;
    _mainTabIndex = 0;
    notifyListeners();
  }

  void navigateUp() {
    final idx = _index;
    if (idx == null || _currentNodeId == 'root') return;
    final parent = idx.parentMap[_currentNodeId] ?? 'root';
    _currentNodeId = parent;
    _reviewMode = false;
    notifyListeners();
  }

  NodeStats getNodeStats(String nodeId, [PlayerProfile? targetProfile]) {
    final idx = _index;
    final p = targetProfile ?? _profile;
    if (idx == null) {
      return const NodeStats(
        total: 0,
        mastered: 0,
        inProgress: 0,
        attempts: 0,
        correct: 0,
        pct: 0,
        accuracy: 0,
        status: 'not_started',
      );
    }
    final leaves = idx.getLeavesUnder(nodeId);
    var mastered = 0;
    var inProgress = 0;
    var attempts = 0;
    var correct = 0;
    for (final leaf in leaves) {
      final lp = p.nodes[leaf.id];
      if (lp == null) continue;
      if (lp.status == 'mastered') {
        mastered += 1;
      } else if (lp.status == 'in_progress') {
        inProgress += 1;
      }
      attempts += max(0, lp.attempts);
      correct += max(0, lp.correct);
    }
    final total = leaves.length;
    final pct = total > 0 ? ((mastered / total) * 100).round() : 0;
    final accuracy = attempts > 0 ? ((correct / attempts) * 100).round() : 0;
    final status = (total > 0 && mastered == total)
        ? 'mastered'
        : (mastered > 0 || inProgress > 0 || attempts > 0)
            ? 'in_progress'
            : 'not_started';
    return NodeStats(
      total: total,
      mastered: mastered,
      inProgress: inProgress,
      attempts: attempts,
      correct: correct,
      pct: pct,
      accuracy: accuracy,
      status: status,
    );
  }

  List<String> get dueReviewLeaves {
    final idx = _index;
    if (idx == null) return const [];
    final now = DateTime.now().millisecondsSinceEpoch;
    return idx.allLeaves
        .where((leaf) {
          final lp = _profile.nodes[leaf.id];
          if (lp == null || lp.status != 'mastered') return false;
          if (lp.nextReviewAtMs == null) return true;
          return lp.nextReviewAtMs! <= now;
        })
        .map((l) => l.id)
        .toList();
  }

  int get openErrorCount => _errorNotes.where((e) => !e.resolved).length;

  List<QuestionItem> poolForLeaf(String leafId) {
    final local = _offlineQuestions[leafId] ?? const <QuestionItem>[];
    final cloud = _cloudQuestionsByLeaf[leafId] ?? const <QuestionItem>[];
    final seen = <String>{};
    final out = <QuestionItem>[];
    for (final q in [...local, ...cloud]) {
      final key = q.question.trim().toLowerCase().replaceAll(RegExp(r'\s+'), ' ');
      if (seen.add(key)) {
        out.add(q);
      }
    }
    return out;
  }

  Future<void> ensureCloudQuestionsForLeaf(String leafId) async {
    if (_user == null || leafId.isEmpty) return;
    if (_loadedCloudLeaves.contains(leafId)) return;
    _loadedCloudLeaves.add(leafId);
    _loadingCloudLeaf = leafId;
    notifyListeners();
    try {
      final items = await _service.fetchCloudQuestionsForLeaf(leafId);
      _cloudQuestionsByLeaf[leafId] = items;
    } catch (_) {
      _loadedCloudLeaves.remove(leafId);
    } finally {
      if (_loadingCloudLeaf == leafId) {
        _loadingCloudLeaf = null;
      }
      notifyListeners();
    }
  }

  Future<void> recordAnswer(
    String leafId,
    QuestionItem question,
    int chosenIndex, {
    bool isReview = false,
  }) async {
    final uid = _user?.uid;
    final idx = _index;
    if (uid == null || idx == null) return;

    final isCorrect = chosenIndex == question.correctIndex;
    final existing = _profile.nodes[leafId] ?? const LeafProgress();
    final nextAttempts = existing.attempts + 1;
    final nextCorrect = existing.correct + (isCorrect ? 1 : 0);
    final accuracy = ((nextCorrect / nextAttempts) * 100).round();
    final nowMs = DateTime.now().millisecondsSinceEpoch;

    final qHash = hashQuestionText(question.question);
    final prevHashes = existing.answeredHashes;
    var nextHashes = prevHashes.contains(qHash)
        ? prevHashes
        : [...prevHashes, qHash];
    if (nextHashes.length > 500) {
      nextHashes = nextHashes.sublist(nextHashes.length - 500);
    }

    var nextStatus = existing.status;
    var nextSrsStage = existing.srsStage;
    var nextReviewAtMs = existing.nextReviewAtMs;
    var newlyMastered = false;

    if (!isReview) {
      if (nextAttempts >= _profile.goalQty && accuracy >= _profile.goalPct) {
        if (existing.status != 'mastered') {
          newlyMastered = true;
        }
        nextStatus = 'mastered';
        nextSrsStage = max(nextSrsStage, 0);
        nextReviewAtMs = computeNextReviewMs(nextSrsStage, nowMs);
      } else if (existing.status != 'mastered') {
        nextStatus = 'in_progress';
      }
    } else {
      nextSrsStage = isCorrect ? min(5, nextSrsStage + 1) : 0;
      nextReviewAtMs = computeNextReviewMs(nextSrsStage, nowMs);
    }

    final nextStreak = isCorrect ? _profile.streak + 1 : 0;
    final nextMaxStreak = max(_profile.maxStreak, nextStreak);
    final mult = getComboMultiplier(nextStreak);
    final gainedXp = isCorrect
        ? ((isReview ? 15 : 20) * mult).round() + (newlyMastered ? 120 : 0)
        : 3;

    final oldLevel = getLevelInfo(_profile.xp).current.level;
    final newXp = _profile.xp + gainedXp;
    final newLevel = getLevelInfo(newXp).current.level;

    final nextNodes = Map<String, LeafProgress>.from(_profile.nodes);
    nextNodes[leafId] = LeafProgress(
      status: nextStatus,
      attempts: nextAttempts,
      correct: nextCorrect,
      srsStage: nextSrsStage,
      lastReviewedMs: nowMs,
      nextReviewAtMs: nextReviewAtMs,
      answeredHashes: nextHashes,
    );

    final summary = _service.computeSummaryFromNodes(nextNodes, idx);
    final nextAch = List<String>.from(_profile.achievements);
    final toUnlock = <String>[];
    if (isCorrect) toUnlock.add('first_hit');
    if (nextStreak >= 5) toUnlock.add('combo_5');
    if (nextStreak >= 10) toUnlock.add('combo_10');
    if (newlyMastered) {
      toUnlock.add('first_master');
      if (accuracy == 100) toUnlock.add('perfect_100');
    }
    if (isReview) toUnlock.add('review_guardian');

    for (final branch in idx.branches) {
      final bLeaves = idx.getLeavesUnder(branch.id);
      if (bLeaves.isNotEmpty &&
          bLeaves.every((l) => nextNodes[l.id]?.status == 'mastered')) {
        toUnlock.add('branch_master');
      }
    }

    for (final id in toUnlock) {
      if (!nextAch.contains(id)) {
        nextAch.add(id);
        final def = achievementsDef.where((a) => a.id == id).firstOrNull;
        if (def != null) {
          showToast('Medalha desbloqueada: ${def.title}!', isSuccess: true);
        }
      }
    }

    if (newlyMastered) {
      showToast(
        'Subtópico DOMINADO! +120 XP bônus e enviado para Revisão!',
        isSuccess: true,
      );
    } else if (newLevel > oldLevel) {
      showToast(
        'Subiu para o Nível $newLevel: ${getLevelInfo(newXp).current.title}!',
        isSuccess: true,
      );
    }

    _profile = _profile.copyWith(
      uid: uid,
      xp: newXp,
      streak: nextStreak,
      maxStreak: nextMaxStreak,
      nodes: nextNodes,
      achievements: nextAch,
      totalAttempts: summary.totalAttempts,
      totalCorrect: summary.totalCorrect,
      masteredCount: summary.masteredCount,
      branchStats: summary.branchStats,
    );
    notifyListeners();

    try {
      await _service.savePlayerProfile(_profile, idx);
      if (!isCorrect) {
        await _service.upsertErrorNote(
          ownerId: uid,
          leafId: leafId,
          questionHash: qHash,
          question: question.question,
          correctAnswer: question.options[question.correctIndex],
          chosenWrong: question.options[chosenIndex],
          explanation: question.explanation,
        );
      }
    } catch (_) {
      showToast('Falha ao salvar progresso na nuvem.', isError: true);
    }
  }

  Future<void> resetLeafProgress(String leafId) async {
    final uid = _user?.uid;
    final idx = _index;
    if (uid == null || idx == null) return;

    final nextNodes = Map<String, LeafProgress>.from(_profile.nodes);
    nextNodes[leafId] = const LeafProgress();
    final summary = _service.computeSummaryFromNodes(nextNodes, idx);
    _profile = _profile.copyWith(
      uid: uid,
      nodes: nextNodes,
      totalAttempts: summary.totalAttempts,
      totalCorrect: summary.totalCorrect,
      masteredCount: summary.masteredCount,
      branchStats: summary.branchStats,
    );
    notifyListeners();

    try {
      await _service.savePlayerProfile(_profile, idx);
      showToast('Tentativas do subtópico reiniciadas.');
    } catch (_) {
      showToast('Erro ao reiniciar subtópico.', isError: true);
    }
  }

  Future<void> markLeafMastered(String leafId) async {
    final uid = _user?.uid;
    final idx = _index;
    if (uid == null || idx == null) return;

    final prev = _profile.nodes[leafId] ?? const LeafProgress();
    final nowMs = DateTime.now().millisecondsSinceEpoch;
    final nextNodes = Map<String, LeafProgress>.from(_profile.nodes);
    nextNodes[leafId] = prev.copyWith(
      status: 'mastered',
      lastReviewedMs: nowMs,
      nextReviewAtMs: computeNextReviewMs(prev.srsStage, nowMs),
    );
    final summary = _service.computeSummaryFromNodes(nextNodes, idx);
    _profile = _profile.copyWith(
      uid: uid,
      nodes: nextNodes,
      totalAttempts: summary.totalAttempts,
      totalCorrect: summary.totalCorrect,
      masteredCount: summary.masteredCount,
      branchStats: summary.branchStats,
    );
    notifyListeners();

    try {
      await _service.savePlayerProfile(_profile, idx);
      showToast('Subtópico marcado como Dominado!', isSuccess: true);
    } catch (_) {
      showToast('Erro ao salvar domínio.', isError: true);
    }
  }

  Future<bool> updateGoal(int qty, int pct) async {
    final uid = _user?.uid;
    if (uid == null) return false;
    final prevProfile = _profile;
    final safeQty = qty.clamp(1, 200);
    final safePct = pct.clamp(10, 100);
    _profile = prevProfile.copyWith(goalQty: safeQty, goalPct: safePct);
    notifyListeners();

    try {
      await _service.savePlayerGoal(uid, safeQty, safePct);
      showToast('Nova meta salva: $safeQty questões ($safePct%)', isSuccess: true);
      return true;
    } catch (_) {
      _profile = prevProfile;
      notifyListeners();
      showToast('Não foi possível salvar a meta. Tente novamente.', isError: true);
      return false;
    }
  }

  Future<void> updateSettings({String? displayName, String? mascotId}) async {
    final uid = _user?.uid;
    final idx = _index;
    if (uid == null || idx == null) return;
    final prev = _profile;
    _profile = _profile.copyWith(
      uid: uid,
      displayName: displayName ?? _profile.displayName,
      mascotId: mascotId ?? _profile.mascotId,
    );
    notifyListeners();
    try {
      await _service.savePlayerProfile(_profile, idx);
      showToast('Configurações salvas!', isSuccess: true);
    } catch (_) {
      _profile = prev;
      notifyListeners();
      showToast('Erro ao salvar configurações.', isError: true);
    }
  }

  Future<void> saveErrorNoteEdit(
    String noteId, {
    String? userNote,
    bool? resolved,
  }) async {
    try {
      await _service.updateErrorNoteUserFields(
        noteId,
        userNote: userNote,
        resolved: resolved,
      );
      showToast('Caderno de Erros atualizado!', isSuccess: true);
    } catch (_) {
      showToast('Erro ao atualizar anotação.', isError: true);
    }
  }

  Future<void> removeErrorNote(String noteId) async {
    try {
      await _service.deleteErrorNote(noteId);
      showToast('Erro removido do caderno.');
    } catch (_) {
      showToast('Não foi possível excluir o erro.', isError: true);
    }
  }

  Future<void> refreshAllianceMembers(List<String> uids) async {
    if (_user == null) return;
    try {
      final profiles = await _service.fetchPlayersByIds(uids);
      final next = Map<String, PlayerProfile>.from(_allianceMembers);
      for (final p in profiles) {
        next[p.uid] = p;
      }
      _allianceMembers = next;
      notifyListeners();
    } catch (_) {}
  }

  Future<Alliance?> createAlliance(String name) async {
    final uid = _user?.uid;
    final idx = _index;
    if (uid == null || idx == null) return null;
    try {
      final alliance = await _service.createAlliance(_profile, name);
      final nextAch = List<String>.from(_profile.achievements);
      if (!nextAch.contains('alliance_maker')) {
        nextAch.add('alliance_maker');
        _profile = _profile.copyWith(achievements: nextAch);
        notifyListeners();
        await _service.savePlayerProfile(_profile, idx);
      }
      showToast('Aliança criada! Código: ${alliance.inviteCode}', isSuccess: true);
      return alliance;
    } catch (_) {
      showToast('Não foi possível criar a aliança.', isError: true);
      return null;
    }
  }

  Future<Alliance?> joinAlliance(String code) async {
    final uid = _user?.uid;
    final idx = _index;
    if (uid == null || idx == null) return null;
    try {
      final alliance = await _service.joinAllianceByCode(uid, code);
      final nextAch = List<String>.from(_profile.achievements);
      if (!nextAch.contains('alliance_maker')) {
        nextAch.add('alliance_maker');
        _profile = _profile.copyWith(achievements: nextAch);
        notifyListeners();
        await _service.savePlayerProfile(_profile, idx);
      }
      await refreshAllianceMembers(alliance.memberIds);
      showToast('Você entrou na aliança "${alliance.name}"!', isSuccess: true);
      return alliance;
    } catch (e) {
      showToast(
        e.toString().replaceFirst('Exception: ', ''),
        isError: true,
      );
      return null;
    }
  }

  Future<void> leaveAlliance(String allianceId) async {
    final uid = _user?.uid;
    if (uid == null) return;
    try {
      await _service.leaveAlliance(uid, allianceId);
      showToast('Você saiu da aliança.');
    } catch (_) {
      showToast('Erro ao sair da aliança.', isError: true);
    }
  }

  Future<void> deleteAlliance(String allianceId) async {
    try {
      await _service.deleteAlliance(allianceId);
      showToast('Aliança encerrada.');
    } catch (_) {
      showToast('Erro ao encerrar aliança.', isError: true);
    }
  }

  @override
  void dispose() {
    _authSub?.cancel();
    _cancelFirestoreSubs();
    super.dispose();
  }
}
