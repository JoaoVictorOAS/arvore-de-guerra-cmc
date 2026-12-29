import 'package:material_ui/material_ui.dart';

class AppColors {
  static const bg = Color(0xFFF6EFE2);
  static const card = Color(0xFFFFF9EE);
  static const surfaceAlt = Color(0xFFEDE2CE);
  static const border = Color(0xFFD6C5AA);
  static const ink = Color(0xFF2B1B10);
  static const muted = Color(0xFF6E543D);
  static const wood = Color(0xFF3B2414);
  static const green = Color(0xFF1D7A42);
  static const blue = Color(0xFF266088);
  static const gold = Color(0xFFBC831C);
  static const red = Color(0xFFB8422B);

  static const rivalColors = <Color>[
    Color(0xFFBC831C),
    Color(0xFF1D7A42),
    Color(0xFFB8422B),
    Color(0xFF7B3F74),
    Color(0xFF1F7A7A),
    Color(0xFF8C5A2B),
  ];
}

const tabularStyle = TextStyle(fontFeatures: [FontFeature.tabularFigures()]);

class TheoryScroll {
  final String summary;
  final List<String> keyPoints;
  final String? mnemonic;
  final String? examTrap;

  const TheoryScroll({
    required this.summary,
    required this.keyPoints,
    this.mnemonic,
    this.examTrap,
  });

  factory TheoryScroll.fromJson(Map<String, dynamic> json) {
    return TheoryScroll(
      summary: (json['summary'] ?? '').toString(),
      keyPoints: (json['keyPoints'] as List<dynamic>? ?? const [])
          .map((e) => e.toString())
          .toList(),
      mnemonic: json['mnemonic']?.toString(),
      examTrap: json['examTrap']?.toString(),
    );
  }
}

class EditalNode {
  final String id;
  final String title;
  final String? subtitle;
  final String? islandName;
  final String? islandColor;
  final String? editalRef;
  final TheoryScroll? theoryScroll;
  final List<EditalNode> children;

  const EditalNode({
    required this.id,
    required this.title,
    this.subtitle,
    this.islandName,
    this.islandColor,
    this.editalRef,
    this.theoryScroll,
    this.children = const [],
  });

  bool get isLeaf => children.isEmpty;

  factory EditalNode.fromJson(Map<String, dynamic> json) {
    final rawChildren = json['children'] as List<dynamic>? ?? const [];
    return EditalNode(
      id: (json['id'] ?? '').toString(),
      title: (json['title'] ?? '').toString(),
      subtitle: json['subtitle']?.toString(),
      islandName: json['islandName']?.toString(),
      islandColor: json['islandColor']?.toString(),
      editalRef: json['editalRef']?.toString(),
      theoryScroll: json['theoryScroll'] is Map<String, dynamic>
          ? TheoryScroll.fromJson(json['theoryScroll'] as Map<String, dynamic>)
          : null,
      children: rawChildren
          .whereType<Map<String, dynamic>>()
          .map(EditalNode.fromJson)
          .toList(),
    );
  }
}

class EditalIndex {
  final EditalNode root;
  final Map<String, EditalNode> nodeMap;
  final Map<String, String> parentMap;
  final List<EditalNode> allLeaves;

  EditalIndex._({
    required this.root,
    required this.nodeMap,
    required this.parentMap,
    required this.allLeaves,
  });

  factory EditalIndex.fromRoot(EditalNode root) {
    final nodeMap = <String, EditalNode>{};
    final parentMap = <String, String>{};
    final leaves = <EditalNode>[];

    void walk(EditalNode node, String? parentId) {
      nodeMap[node.id] = node;
      if (parentId != null) parentMap[node.id] = parentId;
      if (node.isLeaf && node.id != 'root') {
        leaves.add(node);
      } else {
        for (final child in node.children) {
          walk(child, node.id);
        }
      }
    }

    walk(root, null);
    return EditalIndex._(
      root: root,
      nodeMap: nodeMap,
      parentMap: parentMap,
      allLeaves: leaves,
    );
  }

  List<EditalNode> get branches => root.children;

  List<EditalNode> getLeavesUnder(String nodeId) {
    final start = nodeMap[nodeId];
    if (start == null) return const [];
    final out = <EditalNode>[];
    void walk(EditalNode n) {
      if (n.isLeaf) {
        if (n.id != 'root') out.add(n);
      } else {
        for (final c in n.children) {
          walk(c);
        }
      }
    }

    walk(start);
    return out;
  }
}

class QuestionItem {
  final String? id;
  final String question;
  final List<String> options;
  final int correctIndex;
  final String explanation;
  final String? difficulty;
  final String? legalRef;
  final String source;

  const QuestionItem({
    this.id,
    required this.question,
    required this.options,
    required this.correctIndex,
    required this.explanation,
    this.difficulty,
    this.legalRef,
    this.source = 'local',
  });

  factory QuestionItem.fromJson(Map<String, dynamic> json, {String? overrideSource}) {
    final opts = (json['options'] as List<dynamic>? ?? const [])
        .map((e) => e.toString())
        .toList();
    return QuestionItem(
      id: json['id']?.toString(),
      question: (json['question'] ?? '').toString(),
      options: opts,
      correctIndex: (json['correctIndex'] as num?)?.toInt() ?? 0,
      explanation: (json['explanation'] ?? '').toString(),
      difficulty: json['difficulty']?.toString(),
      legalRef: json['legalRef']?.toString(),
      source: overrideSource ?? (json['source']?.toString() ?? 'local'),
    );
  }
}

class LeafProgress {
  final String status; // not_started | in_progress | mastered
  final int attempts;
  final int correct;
  final int srsStage;
  final int? lastReviewedMs;
  final int? nextReviewAtMs;
  final List<String> answeredHashes;

  const LeafProgress({
    this.status = 'not_started',
    this.attempts = 0,
    this.correct = 0,
    this.srsStage = 0,
    this.lastReviewedMs,
    this.nextReviewAtMs,
    this.answeredHashes = const [],
  });

  LeafProgress copyWith({
    String? status,
    int? attempts,
    int? correct,
    int? srsStage,
    int? lastReviewedMs,
    bool clearLastReviewed = false,
    int? nextReviewAtMs,
    bool clearNextReview = false,
    List<String>? answeredHashes,
  }) {
    return LeafProgress(
      status: status ?? this.status,
      attempts: attempts ?? this.attempts,
      correct: correct ?? this.correct,
      srsStage: srsStage ?? this.srsStage,
      lastReviewedMs:
          clearLastReviewed ? null : (lastReviewedMs ?? this.lastReviewedMs),
      nextReviewAtMs:
          clearNextReview ? null : (nextReviewAtMs ?? this.nextReviewAtMs),
      answeredHashes: answeredHashes ?? this.answeredHashes,
    );
  }

  factory LeafProgress.fromMap(Map<String, dynamic> map) {
    final hashes = (map['answeredHashes'] as List<dynamic>? ?? const [])
        .map((e) => e.toString())
        .toList();
    return LeafProgress(
      status: (map['status'] ?? 'not_started').toString(),
      attempts: (map['attempts'] as num?)?.toInt() ?? 0,
      correct: (map['correct'] as num?)?.toInt() ?? 0,
      srsStage: (map['srsStage'] as num?)?.toInt() ?? 0,
      lastReviewedMs: (map['lastReviewedMs'] as num?)?.toInt(),
      nextReviewAtMs: (map['nextReviewAtMs'] as num?)?.toInt(),
      answeredHashes: hashes,
    );
  }

  Map<String, dynamic> toMap() => {
        'status': status,
        'attempts': attempts,
        'correct': correct,
        'srsStage': srsStage,
        'lastReviewedMs': lastReviewedMs,
        'nextReviewAtMs': nextReviewAtMs,
        'answeredHashes': answeredHashes,
      };
}

class BranchStat {
  final int total;
  final int mastered;
  final int attempts;
  final int correct;

  const BranchStat({
    required this.total,
    required this.mastered,
    required this.attempts,
    required this.correct,
  });

  Map<String, dynamic> toMap() => {
        'total': total,
        'mastered': mastered,
        'attempts': attempts,
        'correct': correct,
      };
}

class NodeStats {
  final int total;
  final int mastered;
  final int inProgress;
  final int attempts;
  final int correct;
  final int pct;
  final int accuracy;
  final String status;

  const NodeStats({
    required this.total,
    required this.mastered,
    required this.inProgress,
    required this.attempts,
    required this.correct,
    required this.pct,
    required this.accuracy,
    required this.status,
  });
}

class PlayerProfile {
  final String uid;
  final String displayName;
  final String photoURL;
  final String mascotId;
  final int xp;
  final int streak;
  final int maxStreak;
  final int totalAttempts;
  final int totalCorrect;
  final int masteredCount;
  final int goalQty;
  final int goalPct;
  final bool hideDispensedIT;
  final String activePhase;
  final List<String> achievements;
  final Map<String, LeafProgress> nodes;
  final Map<String, BranchStat> branchStats;

  const PlayerProfile({
    required this.uid,
    required this.displayName,
    this.photoURL = '',
    this.mascotId = 'emerald',
    this.xp = 0,
    this.streak = 0,
    this.maxStreak = 0,
    this.totalAttempts = 0,
    this.totalCorrect = 0,
    this.masteredCount = 0,
    this.goalQty = 20,
    this.goalPct = 100,
    this.hideDispensedIT = false,
    this.activePhase = 'fase1',
    this.achievements = const [],
    this.nodes = const {},
    this.branchStats = const {},
  });

  PlayerProfile copyWith({
    String? uid,
    String? displayName,
    String? photoURL,
    String? mascotId,
    int? xp,
    int? streak,
    int? maxStreak,
    int? totalAttempts,
    int? totalCorrect,
    int? masteredCount,
    int? goalQty,
    int? goalPct,
    List<String>? achievements,
    Map<String, LeafProgress>? nodes,
    Map<String, BranchStat>? branchStats,
  }) {
    return PlayerProfile(
      uid: uid ?? this.uid,
      displayName: displayName ?? this.displayName,
      photoURL: photoURL ?? this.photoURL,
      mascotId: mascotId ?? this.mascotId,
      xp: xp ?? this.xp,
      streak: streak ?? this.streak,
      maxStreak: maxStreak ?? this.maxStreak,
      totalAttempts: totalAttempts ?? this.totalAttempts,
      totalCorrect: totalCorrect ?? this.totalCorrect,
      masteredCount: masteredCount ?? this.masteredCount,
      goalQty: goalQty ?? this.goalQty,
      goalPct: goalPct ?? this.goalPct,
      hideDispensedIT: false,
      activePhase: activePhase,
      achievements: achievements ?? this.achievements,
      nodes: nodes ?? this.nodes,
      branchStats: branchStats ?? this.branchStats,
    );
  }

  factory PlayerProfile.fromMap(Map<String, dynamic> map) {
    final rawNodes = map['nodes'] as Map<String, dynamic>? ?? const {};
    final parsedNodes = <String, LeafProgress>{};
    rawNodes.forEach((key, val) {
      if (val is Map<String, dynamic>) {
        parsedNodes[key] = LeafProgress.fromMap(val);
      }
    });
    return PlayerProfile(
      uid: (map['uid'] ?? '').toString(),
      displayName: (map['displayName'] ?? 'Guardião Legislativo').toString(),
      photoURL: (map['photoURL'] ?? '').toString(),
      mascotId: validMascotId(map['mascotId']?.toString()),
      xp: (map['xp'] as num?)?.toInt() ?? 0,
      streak: (map['streak'] as num?)?.toInt() ?? 0,
      maxStreak: (map['maxStreak'] as num?)?.toInt() ?? 0,
      totalAttempts: (map['totalAttempts'] as num?)?.toInt() ?? 0,
      totalCorrect: (map['totalCorrect'] as num?)?.toInt() ?? 0,
      masteredCount: (map['masteredCount'] as num?)?.toInt() ?? 0,
      goalQty: ((map['goalQty'] as num?)?.toInt() ?? 20).clamp(1, 200),
      goalPct: ((map['goalPct'] as num?)?.toInt() ?? 100).clamp(10, 100),
      hideDispensedIT: false,
      activePhase: map['activePhase'] == 'fase2' ? 'fase2' : 'fase1',
      achievements: (map['achievements'] as List<dynamic>? ?? const [])
          .map((e) => e.toString())
          .toList(),
      nodes: parsedNodes,
    );
  }
}

class ErrorNote {
  final String id;
  final String ownerId;
  final String leafId;
  final String questionHash;
  final String question;
  final String correctAnswer;
  final String chosenWrong;
  final String explanation;
  final String userNote;
  final int missCount;
  final bool resolved;

  const ErrorNote({
    required this.id,
    required this.ownerId,
    required this.leafId,
    required this.questionHash,
    required this.question,
    required this.correctAnswer,
    required this.chosenWrong,
    required this.explanation,
    required this.userNote,
    required this.missCount,
    required this.resolved,
  });

  factory ErrorNote.fromDoc(String id, Map<String, dynamic> map) {
    return ErrorNote(
      id: id,
      ownerId: (map['ownerId'] ?? '').toString(),
      leafId: (map['leafId'] ?? '').toString(),
      questionHash: (map['questionHash'] ?? '').toString(),
      question: (map['question'] ?? '').toString(),
      correctAnswer: (map['correctAnswer'] ?? '').toString(),
      chosenWrong: (map['chosenWrong'] ?? '').toString(),
      explanation: (map['explanation'] ?? '').toString(),
      userNote: (map['userNote'] ?? '').toString(),
      missCount: (map['missCount'] as num?)?.toInt() ?? 1,
      resolved: map['resolved'] == true,
    );
  }
}

class Alliance {
  final String id;
  final String inviteCode;
  final String name;
  final String creatorId;
  final String creatorName;
  final String creatorMascot;
  final List<String> memberIds;
  final String status;

  const Alliance({
    required this.id,
    required this.inviteCode,
    required this.name,
    required this.creatorId,
    required this.creatorName,
    required this.creatorMascot,
    required this.memberIds,
    required this.status,
  });

  factory Alliance.fromDoc(String id, Map<String, dynamic> map) {
    return Alliance(
      id: id,
      inviteCode: (map['inviteCode'] ?? id).toString(),
      name: (map['name'] ?? '').toString(),
      creatorId: (map['creatorId'] ?? '').toString(),
      creatorName: (map['creatorName'] ?? '').toString(),
      creatorMascot: validMascotId(map['creatorMascot']?.toString()),
      memberIds: (map['memberIds'] as List<dynamic>? ?? const [])
          .map((e) => e.toString())
          .toList(),
      status: (map['status'] ?? 'active').toString(),
    );
  }
}

class MascotDef {
  final String id;
  final String name;
  final String title;
  final IconData icon;
  final Color accent;
  final Color tint;

  const MascotDef({
    required this.id,
    required this.name,
    required this.title,
    required this.icon,
    required this.accent,
    required this.tint,
  });
}

const mascots = <MascotDef>[
  MascotDef(
    id: 'emerald',
    name: 'Dragão Esmeralda',
    title: 'Guardião da Câmara',
    icon: Icons.shield_outlined,
    accent: Color(0xFF1D7A42),
    tint: Color(0xFFDDF3E4),
  ),
  MascotDef(
    id: 'gold',
    name: 'Draco Dourado',
    title: 'Orador do Plenário',
    icon: Icons.workspace_premium_outlined,
    accent: Color(0xFFBC831C),
    tint: Color(0xFFFAF0D7),
  ),
  MascotDef(
    id: 'sapphire',
    name: 'Coruja Safira',
    title: 'Escriba das Leis',
    icon: Icons.auto_stories_outlined,
    accent: Color(0xFF266088),
    tint: Color(0xFFDCEBF5),
  ),
  MascotDef(
    id: 'ruby',
    name: 'Fênix Rubi',
    title: 'Imparável no Combo',
    icon: Icons.local_fire_department_outlined,
    accent: Color(0xFFB8422B),
    tint: Color(0xFFF9DFD9),
  ),
  MascotDef(
    id: 'crystal',
    name: 'Sábio Cristal',
    title: 'Mestre da Revisão',
    icon: Icons.diamond_outlined,
    accent: Color(0xFF0F766E),
    tint: Color(0xFFD5F2EE),
  ),
];

String validMascotId(String? id) {
  return mascots.any((m) => m.id == id) ? id! : 'emerald';
}

MascotDef getMascot(String? id) {
  return mascots.firstWhere(
    (m) => m.id == id,
    orElse: () => mascots.first,
  );
}

class PatentDef {
  final int level;
  final int minXp;
  final String title;
  final IconData icon;

  const PatentDef({
    required this.level,
    required this.minXp,
    required this.title,
    required this.icon,
  });
}

const patents = <PatentDef>[
  PatentDef(level: 1, minXp: 0, title: 'Calouro Legislativo', icon: Icons.eco_outlined),
  PatentDef(level: 2, minXp: 200, title: 'Auxiliar de Plenário', icon: Icons.menu_book_outlined),
  PatentDef(level: 3, minXp: 500, title: 'Técnico Júnior', icon: Icons.shield_outlined),
  PatentDef(level: 4, minXp: 1000, title: 'Técnico Pleno', icon: Icons.gavel_outlined),
  PatentDef(level: 5, minXp: 1800, title: 'Técnico Sênior', icon: Icons.local_fire_department_outlined),
  PatentDef(level: 6, minXp: 3000, title: 'Comandante das Comissões', icon: Icons.military_tech_outlined),
  PatentDef(level: 7, minXp: 4600, title: 'Mestre da Câmara de Cuiabá', icon: Icons.workspace_premium_outlined),
];

class LevelInfo {
  final PatentDef current;
  final PatentDef? next;
  final int progressPct;

  const LevelInfo({
    required this.current,
    required this.next,
    required this.progressPct,
  });
}

LevelInfo getLevelInfo(int xp) {
  var current = patents.first;
  PatentDef? next = patents[1];
  for (var i = 0; i < patents.length; i++) {
    if (xp >= patents[i].minXp) {
      current = patents[i];
      next = i + 1 < patents.length ? patents[i + 1] : null;
    }
  }
  final pct = next == null
      ? 100
      : (((xp - current.minXp) / (next.minXp - current.minXp)) * 100)
          .round()
          .clamp(0, 100);
  return LevelInfo(current: current, next: next, progressPct: pct);
}

double getComboMultiplier(int streak) {
  if (streak >= 10) return 2.5;
  if (streak >= 5) return 2.0;
  if (streak >= 3) return 1.5;
  return 1.0;
}

const srsIntervalDays = <int>[1, 3, 7, 15, 30, 60];

int computeNextReviewMs(int stage, [int? baseMs]) {
  final safeStage = stage.clamp(0, srsIntervalDays.length - 1);
  final now = baseMs ?? DateTime.now().millisecondsSinceEpoch;
  return now + srsIntervalDays[safeStage] * 24 * 60 * 60 * 1000;
}

class AchievementDef {
  final String id;
  final IconData icon;
  final String title;
  final String desc;

  const AchievementDef({
    required this.id,
    required this.icon,
    required this.title,
    required this.desc,
  });
}

const achievementsDef = <AchievementDef>[
  AchievementDef(
    id: 'first_hit',
    icon: Icons.gps_fixed,
    title: 'Primeiro Acerto',
    desc: 'Acertou sua primeira questão na Arena.',
  ),
  AchievementDef(
    id: 'combo_5',
    icon: Icons.local_fire_department_outlined,
    title: 'Chama x5',
    desc: 'Acertou 5 questões seguidas sem errar.',
  ),
  AchievementDef(
    id: 'combo_10',
    icon: Icons.bolt_outlined,
    title: 'Dragão Imparável',
    desc: 'Acertou 10 questões seguidas.',
  ),
  AchievementDef(
    id: 'first_master',
    icon: Icons.spa_outlined,
    title: 'Primeira Ilha Conquistada',
    desc: 'Dominou seu primeiro subtópico.',
  ),
  AchievementDef(
    id: 'perfect_100',
    icon: Icons.diamond_outlined,
    title: 'Perfeição Cristalina',
    desc: 'Dominou um subtópico com 100% de acerto.',
  ),
  AchievementDef(
    id: 'branch_master',
    icon: Icons.workspace_premium_outlined,
    title: 'Soberano do Ramo',
    desc: 'Dominou 100% dos subtópicos ativos de uma Ilha.',
  ),
  AchievementDef(
    id: 'review_guardian',
    icon: Icons.shield_outlined,
    title: 'Guardião da Memória',
    desc: 'Concluiu um treino rápido na Fila de Revisão.',
  ),
  AchievementDef(
    id: 'alliance_maker',
    icon: Icons.groups_outlined,
    title: 'Líder de Aliança',
    desc: 'Criou ou entrou em uma aliança de estudos.',
  ),
];

String hashQuestionText(String text) {
  var h = 5381;
  final trimmed = text.trim().toLowerCase();
  final s = trimmed.length > 300 ? trimmed.substring(0, 300) : trimmed;
  for (var i = 0; i < s.length; i++) {
    h = ((h * 33) ^ s.codeUnitAt(i)) & 0xFFFFFFFF;
  }
  return 'q_${h.toRadixString(36)}';
}

IconData branchIcon(String branchId) {
  switch (branchId) {
    case 'b-especificos':
      return Icons.balance_outlined;
    case 'b-legislacao':
      return Icons.gavel_outlined;
    case 'b-basicos':
      return Icons.menu_book_outlined;
    case 'b-gerais':
      return Icons.public_outlined;
    default:
      return Icons.park_outlined;
  }
}

Color parseHexColor(String? hex, Color fallback) {
  if (hex == null || hex.isEmpty) return fallback;
  final clean = hex.replaceFirst('#', '');
  if (clean.length != 6) return fallback;
  final val = int.tryParse('FF$clean', radix: 16);
  return val != null ? Color(val) : fallback;
}
