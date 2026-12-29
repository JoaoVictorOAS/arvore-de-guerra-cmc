import 'dart:convert';
import 'dart:math';

import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/services.dart' show rootBundle;
import 'package:google_sign_in/google_sign_in.dart';

import '../models.dart';

class FirebaseService {
  final GoogleSignIn _googleSignIn = GoogleSignIn();

  FirebaseFirestore get db => FirebaseFirestore.instanceFor(
        app: Firebase.app(),
        databaseId: 'arvore-guerra-cmc-db',
      );

  FirebaseAuth get auth => FirebaseAuth.instance;

  Future<EditalIndex> loadEditalIndex() async {
    final raw = await rootBundle.loadString('assets/data/edital_tree.json');
    final decoded = jsonDecode(raw) as Map<String, dynamic>;
    return EditalIndex.fromRoot(EditalNode.fromJson(decoded));
  }

  Future<Map<String, List<QuestionItem>>> loadOfflineQuestions() async {
    final raw = await rootBundle.loadString('assets/data/offline_questions.json');
    final decoded = jsonDecode(raw) as Map<String, dynamic>;
    final out = <String, List<QuestionItem>>{};
    decoded.forEach((leafId, value) {
      if (value is List) {
        final items = <QuestionItem>[];
        for (final entry in value) {
          if (entry is Map<String, dynamic>) {
            final q = QuestionItem.fromJson(entry, overrideSource: 'local');
            if (q.question.isNotEmpty && q.options.length == 4) {
              items.add(q);
            }
          }
        }
        out[leafId] = items;
      }
    });
    return out;
  }

  Future<User?> signInWithGoogle() async {
    final googleUser = await _googleSignIn.signIn();
    if (googleUser == null) return null;
    final googleAuth = await googleUser.authentication;
    final cred = GoogleAuthProvider.credential(
      accessToken: googleAuth.accessToken,
      idToken: googleAuth.idToken,
    );
    final result = await auth.signInWithCredential(cred);
    return result.user;
  }

  Future<void> signOut() async {
    try {
      await _googleSignIn.signOut();
    } catch (_) {}
    await auth.signOut();
  }

  Map<String, LeafProgress> buildDefaultNodes(EditalIndex index) {
    return {
      for (final leaf in index.allLeaves) leaf.id: const LeafProgress(),
    };
  }

  Map<String, BranchStat> computeBranchStats(
    Map<String, LeafProgress> nodes,
    EditalIndex index,
  ) {
    final out = <String, BranchStat>{};
    for (final branch in index.branches) {
      final leaves = index.getLeavesUnder(branch.id);
      var mastered = 0;
      var attempts = 0;
      var correct = 0;
      for (final leaf in leaves) {
        final p = nodes[leaf.id];
        if (p != null) {
          if (p.status == 'mastered') mastered += 1;
          attempts += p.attempts;
          correct += p.correct;
        }
      }
      out[branch.id] = BranchStat(
        total: leaves.length,
        mastered: mastered,
        attempts: attempts,
        correct: correct,
      );
    }
    return out;
  }

  ({
    int totalAttempts,
    int totalCorrect,
    int masteredCount,
    Map<String, BranchStat> branchStats,
  }) computeSummaryFromNodes(Map<String, LeafProgress> nodes, EditalIndex index) {
    var totalAttempts = 0;
    var totalCorrect = 0;
    var masteredCount = 0;
    for (final leaf in index.allLeaves) {
      final p = nodes[leaf.id];
      if (p == null) continue;
      totalAttempts += p.attempts;
      totalCorrect += p.correct;
      if (p.status == 'mastered') masteredCount += 1;
    }
    final branchStats = computeBranchStats(nodes, index);
    return (
      totalAttempts: totalAttempts,
      totalCorrect: totalCorrect,
      masteredCount: masteredCount,
      branchStats: branchStats,
    );
  }

  String _safeName(String? raw) {
    final t = (raw ?? '').trim();
    if (t.isEmpty) return 'Guardião Legislativo';
    return t.length > 80 ? t.substring(0, 80) : t;
  }

  String _safePhoto(String? raw) {
    if (raw == null || raw.isEmpty) return '';
    if (!raw.startsWith('https://')) return '';
    return raw.length > 1024 ? raw.substring(0, 1024) : raw;
  }

  String _clampStr(String text, int maxLen) {
    return text.length > maxLen ? text.substring(0, maxLen) : text;
  }

  Future<PlayerProfile> ensurePlayerProfile(
    String uid,
    String? displayName,
    String? photoURL,
    EditalIndex index,
  ) async {
    final ref = db.collection('players').doc(uid);
    final snap = await ref.get();
    if (snap.exists && snap.data() != null) {
      return PlayerProfile.fromMap(snap.data()!);
    }

    final defaultNodes = buildDefaultNodes(index);
    final summary = computeSummaryFromNodes(defaultNodes, index);
    final name = _safeName(displayName);
    final photo = _safePhoto(photoURL);

    final payload = <String, dynamic>{
      'uid': uid,
      'displayName': name,
      'photoURL': photo,
      'mascotId': 'emerald',
      'xp': 0,
      'streak': 0,
      'maxStreak': 0,
      'totalAttempts': summary.totalAttempts,
      'totalCorrect': summary.totalCorrect,
      'masteredCount': summary.masteredCount,
      'goalQty': 20,
      'goalPct': 100,
      'hideDispensedIT': false,
      'activePhase': 'fase1',
      'achievements': <String>[],
      'nodes': defaultNodes.map((k, v) => MapEntry(k, v.toMap())),
      'branchStats': summary.branchStats.map((k, v) => MapEntry(k, v.toMap())),
      'createdAt': FieldValue.serverTimestamp(),
      'updatedAt': FieldValue.serverTimestamp(),
    };

    await ref.set(payload);
    return PlayerProfile(
      uid: uid,
      displayName: name,
      photoURL: photo,
      nodes: defaultNodes,
      branchStats: summary.branchStats,
    );
  }

  Future<void> savePlayerProfile(PlayerProfile profile, EditalIndex index) async {
    final ref = db.collection('players').doc(profile.uid);
    final summary = computeSummaryFromNodes(profile.nodes, index);
    final safeStreak = profile.streak.clamp(0, 100000);
    final safeMaxStreak = max(safeStreak, profile.maxStreak.clamp(0, 100000));
    final uniqueAch = profile.achievements.toSet().take(40).toList();

    final updatePayload = <String, dynamic>{
      'displayName': _safeName(profile.displayName),
      'photoURL': _safePhoto(profile.photoURL),
      'mascotId': validMascotId(profile.mascotId),
      'xp': profile.xp.clamp(0, 10000000),
      'streak': safeStreak,
      'maxStreak': safeMaxStreak,
      'totalAttempts': summary.totalAttempts,
      'totalCorrect': summary.totalCorrect,
      'masteredCount': summary.masteredCount,
      'goalQty': profile.goalQty.clamp(1, 200),
      'goalPct': profile.goalPct.clamp(10, 100),
      'hideDispensedIT': false,
      'activePhase': profile.activePhase == 'fase2' ? 'fase2' : 'fase1',
      'achievements': uniqueAch,
      'nodes': profile.nodes.map((k, v) => MapEntry(k, v.toMap())),
      'branchStats': summary.branchStats.map((k, v) => MapEntry(k, v.toMap())),
      'updatedAt': FieldValue.serverTimestamp(),
    };

    await ref.update(updatePayload);
  }

  Future<void> savePlayerGoal(String uid, int goalQty, int goalPct) async {
    await db.collection('players').doc(uid).update({
      'goalQty': goalQty.clamp(1, 200),
      'goalPct': goalPct.clamp(10, 100),
      'updatedAt': FieldValue.serverTimestamp(),
    });
  }

  Stream<PlayerProfile?> subscribePlayer(String uid) {
    return db.collection('players').doc(uid).snapshots().map((snap) {
      if (!snap.exists || snap.data() == null) return null;
      return PlayerProfile.fromMap(snap.data()!);
    });
  }

  Future<List<PlayerProfile>> fetchPlayersByIds(List<String> uids) async {
    final unique = uids.where((id) => id.isNotEmpty).toSet().take(20);
    final results = <PlayerProfile>[];
    for (final id in unique) {
      try {
        final snap = await db.collection('players').doc(id).get();
        if (snap.exists && snap.data() != null) {
          results.add(PlayerProfile.fromMap(snap.data()!));
        }
      } catch (_) {}
    }
    return results;
  }

  Stream<List<ErrorNote>> subscribeErrorNotes(String uid) {
    return db
        .collection('error_notes')
        .where('ownerId', isEqualTo: uid)
        .snapshots()
        .map((snap) {
      final list = snap.docs
          .map((d) => ErrorNote.fromDoc(d.id, d.data()))
          .toList()
        ..sort((a, b) => b.missCount.compareTo(a.missCount));
      return list;
    });
  }

  Future<void> upsertErrorNote({
    required String ownerId,
    required String leafId,
    required String questionHash,
    required String question,
    required String correctAnswer,
    required String chosenWrong,
    required String explanation,
  }) async {
    final cleaned = questionHash.replaceAll(RegExp(r'[^a-zA-Z0-9_-]'), '');
    final safeHash = cleaned.isEmpty
        ? 'item'
        : (cleaned.length > 60 ? cleaned.substring(0, 60) : cleaned);
    final docId = '${ownerId}_$safeHash';
    final ref = db.collection('error_notes').doc(docId);

    final snap = await ref.get();
    if (snap.exists && snap.data() != null) {
      final existingCount = (snap.data()!['missCount'] as num?)?.toInt() ?? 0;
      await ref.update({
        'chosenWrong': _clampStr(chosenWrong, 800),
        'missCount': min(999, existingCount + 1),
        'resolved': false,
        'updatedAt': FieldValue.serverTimestamp(),
      });
    } else {
      final safeQuestion = question.trim().isEmpty ? '-' : _clampStr(question, 2000);
      await ref.set({
        'ownerId': ownerId,
        'leafId': _clampStr(leafId, 64),
        'questionHash': _clampStr(questionHash, 120),
        'question': safeQuestion,
        'correctAnswer': _clampStr(correctAnswer, 800),
        'chosenWrong': _clampStr(chosenWrong, 800),
        'explanation': _clampStr(explanation, 2500),
        'userNote': '',
        'missCount': 1,
        'resolved': false,
        'createdAt': FieldValue.serverTimestamp(),
        'updatedAt': FieldValue.serverTimestamp(),
      });
    }
  }

  Future<void> updateErrorNoteUserFields(
    String noteId, {
    String? userNote,
    bool? resolved,
  }) async {
    final data = <String, dynamic>{
      'updatedAt': FieldValue.serverTimestamp(),
    };
    if (userNote != null) data['userNote'] = _clampStr(userNote, 1500);
    if (resolved != null) data['resolved'] = resolved;
    await db.collection('error_notes').doc(noteId).update(data);
  }

  Future<void> deleteErrorNote(String noteId) async {
    await db.collection('error_notes').doc(noteId).delete();
  }

  String _generateInviteCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    final rnd = Random.secure();
    final buf = StringBuffer('CMC');
    for (var i = 0; i < 6; i++) {
      buf.write(chars[rnd.nextInt(chars.length)]);
    }
    return buf.toString();
  }

  Stream<List<Alliance>> subscribeAlliances(String uid) {
    return db
        .collection('alliances')
        .where('memberIds', arrayContains: uid)
        .snapshots()
        .map((snap) =>
            snap.docs.map((d) => Alliance.fromDoc(d.id, d.data())).toList());
  }

  Future<Alliance> createAlliance(PlayerProfile creator, String rawName) async {
    final inviteCode = _generateInviteCode();
    final name = rawName.trim().isEmpty
        ? 'Clã Técnico Cuiabá'
        : _clampStr(rawName.trim(), 80);
    final creatorName = _safeName(creator.displayName);
    final creatorMascot = validMascotId(creator.mascotId);

    final ref = db.collection('alliances').doc(inviteCode);
    await ref.set({
      'inviteCode': inviteCode,
      'name': name,
      'creatorId': creator.uid,
      'creatorName': creatorName,
      'creatorMascot': creatorMascot,
      'memberIds': [creator.uid],
      'status': 'active',
      'createdAt': FieldValue.serverTimestamp(),
      'updatedAt': FieldValue.serverTimestamp(),
    });

    return Alliance(
      id: inviteCode,
      inviteCode: inviteCode,
      name: name,
      creatorId: creator.uid,
      creatorName: creatorName,
      creatorMascot: creatorMascot,
      memberIds: [creator.uid],
      status: 'active',
    );
  }

  Future<Alliance> joinAllianceByCode(String uid, String rawCode) async {
    final code = rawCode.trim().toUpperCase().replaceAll(RegExp(r'[^A-Z0-9]'), '');
    if (code.length < 4 || code.length > 24) {
      throw Exception('Código de convite inválido.');
    }

    final ref = db.collection('alliances').doc(code);
    final snap = await ref.get();
    if (!snap.exists || snap.data() == null) {
      throw Exception('Aliança não encontrada. Confira o código com seu amigo.');
    }

    final alliance = Alliance.fromDoc(code, snap.data()!);
    if (alliance.status != 'active') {
      throw Exception('Este convite foi encerrado pelo criador.');
    }
    if (alliance.memberIds.contains(uid)) {
      return alliance;
    }
    if (alliance.memberIds.length >= 20) {
      throw Exception('Esta aliança já atingiu o limite de 20 jogadores.');
    }

    await ref.update({
      'memberIds': FieldValue.arrayUnion([uid]),
      'updatedAt': FieldValue.serverTimestamp(),
    });

    return Alliance(
      id: alliance.id,
      inviteCode: alliance.inviteCode,
      name: alliance.name,
      creatorId: alliance.creatorId,
      creatorName: alliance.creatorName,
      creatorMascot: alliance.creatorMascot,
      memberIds: [...alliance.memberIds, uid],
      status: alliance.status,
    );
  }

  Future<void> leaveAlliance(String uid, String allianceId) async {
    await db.collection('alliances').doc(allianceId).update({
      'memberIds': FieldValue.arrayRemove([uid]),
      'updatedAt': FieldValue.serverTimestamp(),
    });
  }

  Future<void> deleteAlliance(String allianceId) async {
    await db.collection('alliances').doc(allianceId).delete();
  }

  Future<List<QuestionItem>> fetchCloudQuestionsForLeaf(String leafId) async {
    final snap = await db
        .collection('question_batches')
        .where('leafId', isEqualTo: leafId)
        .get();

    final batches = snap.docs.map((d) => d.data()).toList()
      ..sort((a, b) =>
          ((a['batchNumber'] as num?)?.toInt() ?? 0)
              .compareTo((b['batchNumber'] as num?)?.toInt() ?? 0));

    final result = <QuestionItem>[];
    for (final batch in batches) {
      final rawQuestions = batch['questions'];
      if (rawQuestions is! List) continue;
      for (final item in rawQuestions) {
        if (item is Map<String, dynamic>) {
          final qText = item['question'];
          final opts = item['options'];
          final corr = item['correctIndex'];
          if (qText is String &&
              opts is List &&
              opts.length == 4 &&
              corr is num) {
            result.add(QuestionItem.fromJson(item, overrideSource: 'cloud'));
          }
        }
      }
    }
    return result;
  }
}
