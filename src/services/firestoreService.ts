import {
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { ALL_LEAVES, SKILL_TREE, getLeavesUnder } from '../data/editalTree';
import type {
  Alliance,
  BranchStat,
  CloudBankSummary,
  ErrorNote,
  LeafProgress,
  MascotId,
  PlayerProfile,
  QuestionItem,
  StudyPhase,
  StudySession,
} from '../types';

export function buildDefaultNodes(): Record<string, LeafProgress> {
  const nodes: Record<string, LeafProgress> = {};
  for (const leaf of ALL_LEAVES) {
    nodes[leaf.id] = {
      status: 'not_started',
      attempts: 0,
      correct: 0,
      srsStage: 0,
      lastReviewedMs: null,
      nextReviewAtMs: null,
    };
  }
  return nodes;
}

export function computeBranchStats(
  nodes: Record<string, LeafProgress>,
  _hideDispensedIT = false
): Record<string, BranchStat> {
  const stats: Record<string, BranchStat> = {};
  for (const branch of SKILL_TREE.children || []) {
    const leaves = getLeavesUnder(branch.id, false);
    let mastered = 0;
    let attempts = 0;
    let correct = 0;
    for (const leaf of leaves) {
      const p = nodes[leaf.id];
      if (p) {
        if (p.status === 'mastered') mastered += 1;
        attempts += Number(p.attempts || 0);
        correct += Number(p.correct || 0);
      }
    }
    stats[branch.id] = {
      total: leaves.length,
      mastered,
      attempts,
      correct,
    };
  }
  return stats;
}

export function computeSummaryFromNodes(
  nodes: Record<string, LeafProgress>,
  _hideDispensedIT = false
) {
  let totalAttempts = 0;
  let totalCorrect = 0;
  let masteredCount = 0;
  const activeLeaves = getLeavesUnder('root', false);
  for (const leaf of activeLeaves) {
    const p = nodes[leaf.id];
    if (!p) continue;
    totalAttempts += Number(p.attempts || 0);
    totalCorrect += Number(p.correct || 0);
    if (p.status === 'mastered') masteredCount += 1;
  }
  const branchStats = computeBranchStats(nodes, false);
  return { totalAttempts, totalCorrect, masteredCount, branchStats };
}

export async function ensurePlayerProfile(
  uid: string,
  displayName: string,
  photoURL?: string | null
): Promise<PlayerProfile> {
  const ref = doc(db, 'players', uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as PlayerProfile;
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `players/${uid}`);
  }

  const defaultNodes = buildDefaultNodes();
  const summary = computeSummaryFromNodes(defaultNodes, false);
  const safeName = (displayName || '').trim().slice(0, 80) || 'Guardião Legislativo';
  const safePhoto = photoURL && /^https:\/\//.test(photoURL) ? photoURL.slice(0, 1024) : '';

  const payload = {
    uid,
    displayName: safeName,
    photoURL: safePhoto,
    mascotId: 'emerald' as MascotId,
    xp: 0,
    streak: 0,
    maxStreak: 0,
    totalAttempts: summary.totalAttempts,
    totalCorrect: summary.totalCorrect,
    masteredCount: summary.masteredCount,
    goalQty: 20,
    goalPct: 100,
    hideDispensedIT: false,
    activePhase: 'fase1' as StudyPhase,
    achievements: [],
    nodes: defaultNodes,
    branchStats: summary.branchStats,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(ref, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `players/${uid}`);
  }
  return payload as unknown as PlayerProfile;
}

export async function savePlayerProfile(profile: PlayerProfile): Promise<void> {
  const ref = doc(db, 'players', profile.uid);
  const summary = computeSummaryFromNodes(profile.nodes, false);
  const safePhoto =
    profile.photoURL && /^https:\/\//.test(profile.photoURL)
      ? profile.photoURL.slice(0, 1024)
      : '';

  const safeXp = Number.isFinite(Number(profile.xp)) ? Number(profile.xp) : 0;
  const safeStreak = Number.isFinite(Number(profile.streak)) ? Number(profile.streak) : 0;
  const safeMaxStreak = Number.isFinite(Number(profile.maxStreak)) ? Number(profile.maxStreak) : safeStreak;
  const safeGoalQty = Number.isFinite(Number(profile.goalQty)) ? Number(profile.goalQty) : 20;
  const safeGoalPct = Number.isFinite(Number(profile.goalPct)) ? Number(profile.goalPct) : 100;

  const updatePayload = {
    displayName: (profile.displayName || '').trim().slice(0, 80) || 'Guardião Legislativo',
    photoURL: safePhoto,
    mascotId: profile.mascotId,
    xp: Math.max(0, Math.round(safeXp)),
    streak: Math.max(0, Math.round(safeStreak)),
    maxStreak: Math.max(Math.max(0, Math.round(safeStreak)), Math.round(safeMaxStreak)),
    totalAttempts: summary.totalAttempts,
    totalCorrect: summary.totalCorrect,
    masteredCount: summary.masteredCount,
    goalQty: Math.max(1, Math.min(200, Math.round(safeGoalQty))),
    goalPct: Math.max(10, Math.min(100, Math.round(safeGoalPct))),
    hideDispensedIT: false,
    activePhase: profile.activePhase === 'fase2' ? 'fase2' : 'fase1',
    achievements: Array.from(new Set(profile.achievements)).slice(0, 40),
    nodes: profile.nodes,
    branchStats: summary.branchStats,
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(ref, updatePayload);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `players/${profile.uid}`);
  }
}

export async function savePlayerGoal(
  uid: string,
  goalQty: number,
  goalPct: number
): Promise<void> {
  const ref = doc(db, 'players', uid);
  const safeQty = Math.max(1, Math.min(200, Math.round(Number.isFinite(goalQty) ? goalQty : 20)));
  const safePct = Math.max(10, Math.min(100, Math.round(Number.isFinite(goalPct) ? goalPct : 100)));
  try {
    await updateDoc(ref, {
      goalQty: safeQty,
      goalPct: safePct,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `players/${uid}`);
  }
}

export async function fetchPlayerById(uid: string): Promise<PlayerProfile | null> {
  try {
    const snap = await getDoc(doc(db, 'players', uid));
    return snap.exists() ? (snap.data() as PlayerProfile) : null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `players/${uid}`);
  }
}

export async function fetchPlayersByIds(uids: string[]): Promise<PlayerProfile[]> {
  const unique = Array.from(new Set(uids.filter(Boolean))).slice(0, 20);
  const results: PlayerProfile[] = [];
  for (const id of unique) {
    const p = await fetchPlayerById(id);
    if (p) results.push(p);
  }
  return results;
}

export function subscribePlayer(
  uid: string,
  onData: (profile: PlayerProfile | null) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'players', uid),
    (snap) => {
      onData(snap.exists() ? (snap.data() as PlayerProfile) : null);
    },
    (err) => handleFirestoreError(err, OperationType.GET, `players/${uid}`)
  );
}

export function subscribeErrorNotes(
  uid: string,
  onData: (notes: ErrorNote[]) => void
): Unsubscribe {
  const q = query(collection(db, 'error_notes'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ErrorNote, 'id'>) }));
      list.sort((a, b) => Number(b.missCount || 0) - Number(a.missCount || 0));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'error_notes')
  );
}

export async function upsertErrorNote(
  ownerId: string,
  input: {
    leafId: string;
    questionHash: string;
    question: string;
    correctAnswer: string;
    chosenWrong: string;
    explanation: string;
  }
): Promise<void> {
  const safeHash = input.questionHash.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 60) || 'item';
  const docId = `${ownerId}_${safeHash}`;
  const ref = doc(db, 'error_notes', docId);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const existing = snap.data() as ErrorNote;
      await updateDoc(ref, {
        chosenWrong: input.chosenWrong.slice(0, 800),
        missCount: Math.min(999, Number(existing.missCount || 0) + 1),
        resolved: false,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId,
        leafId: input.leafId.slice(0, 64),
        questionHash: input.questionHash.slice(0, 120),
        question: input.question.slice(0, 2000),
        correctAnswer: input.correctAnswer.slice(0, 800),
        chosenWrong: input.chosenWrong.slice(0, 800),
        explanation: input.explanation.slice(0, 2500),
        userNote: '',
        missCount: 1,
        resolved: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `error_notes/${docId}`);
  }
}

export async function updateErrorNoteUserFields(
  noteId: string,
  patch: { userNote?: string; resolved?: boolean }
): Promise<void> {
  const ref = doc(db, 'error_notes', noteId);
  const updateData: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (patch.userNote !== undefined) updateData.userNote = patch.userNote.slice(0, 1500);
  if (patch.resolved !== undefined) updateData.resolved = Boolean(patch.resolved);
  try {
    await updateDoc(ref, updateData);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `error_notes/${noteId}`);
  }
}

export async function deleteErrorNote(noteId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'error_notes', noteId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `error_notes/${noteId}`);
  }
}

export function subscribeStudySessions(
  uid: string,
  onData: (sessions: StudySession[]) => void
): Unsubscribe {
  const q = query(collection(db, 'study_sessions'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<StudySession, 'id'>),
      }));
      list.sort((a, b) => {
        const at = (a.createdAt as { seconds?: number } | undefined)?.seconds || 0;
        const bt = (b.createdAt as { seconds?: number } | undefined)?.seconds || 0;
        return bt - at;
      });
      onData(list.slice(0, 40));
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'study_sessions')
  );
}

export async function addStudySession(
  ownerId: string,
  input: {
    dayKey: string;
    phase: StudyPhase;
    branchId: string;
    blockType: 'theory' | 'questions';
    minutes: number;
    notes: string;
  }
): Promise<void> {
  const ref = doc(collection(db, 'study_sessions'));
  try {
    await setDoc(ref, {
      ownerId,
      dayKey: input.dayKey.slice(0, 16),
      phase: input.phase,
      branchId: input.branchId.slice(0, 64),
      blockType: input.blockType,
      minutes: Math.max(1, Math.min(240, Math.round(input.minutes))),
      notes: input.notes.slice(0, 400),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `study_sessions/${ref.id}`);
  }
}

export function generateInviteCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'CMC';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function subscribeAlliances(
  uid: string,
  onData: (alliances: Alliance[]) => void
): Unsubscribe {
  const q = query(collection(db, 'alliances'), where('memberIds', 'array-contains', uid));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Alliance, 'id'>),
      }));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'alliances')
  );
}

export async function createAlliance(
  creator: PlayerProfile,
  name: string
): Promise<Alliance> {
  const inviteCode = generateInviteCode();
  const ref = doc(db, 'alliances', inviteCode);
  const payload = {
    inviteCode,
    name: (name.trim() || 'Clã Técnico Cuiabá').slice(0, 80),
    creatorId: creator.uid,
    creatorName: creator.displayName.slice(0, 80),
    creatorMascot: creator.mascotId,
    memberIds: [creator.uid],
    status: 'active' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(ref, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `alliances/${inviteCode}`);
  }
  return { id: inviteCode, ...payload };
}

export async function joinAllianceByCode(
  uid: string,
  rawCode: string
): Promise<Alliance> {
  const code = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (code.length < 4 || code.length > 24) {
    throw new Error('Código de convite inválido.');
  }

  const ref = doc(db, 'alliances', code);
  let snap;
  try {
    snap = await getDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `alliances/${code}`);
  }

  if (!snap.exists()) {
    throw new Error('Aliança não encontrada. Confira o código de convite com seu amigo.');
  }

  const data = snap.data() as Omit<Alliance, 'id'>;
  if (data.status !== 'active') {
    throw new Error('Este convite foi encerrado pelo criador.');
  }
  if (data.memberIds.includes(uid)) {
    return { id: code, ...data };
  }
  if (data.memberIds.length >= 20) {
    throw new Error('Esta aliança já atingiu o limite de 20 jogadores.');
  }

  try {
    await updateDoc(ref, {
      memberIds: arrayUnion(uid),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `alliances/${code}`);
  }

  return {
    id: code,
    ...data,
    memberIds: [...data.memberIds, uid],
  };
}

export async function leaveAlliance(uid: string, allianceId: string): Promise<void> {
  const ref = doc(db, 'alliances', allianceId);
  try {
    await updateDoc(ref, {
      memberIds: arrayRemove(uid),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `alliances/${allianceId}`);
  }
}

export async function deleteAlliance(allianceId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'alliances', allianceId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `alliances/${allianceId}`);
  }
}

export async function getAllErrorNoteIdsForExport(uid: string): Promise<ErrorNote[]> {
  const q = query(collection(db, 'error_notes'), where('ownerId', '==', uid));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ErrorNote, 'id'>) }));
}

export async function fetchCloudBankSummary(): Promise<CloudBankSummary | null> {
  const ref = doc(db, 'question_bank_meta', 'summary');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data() as Partial<CloudBankSummary>;
    return {
      totalQuestions: Number(data.totalQuestions || 0),
      totalBatches: Number(data.totalBatches || 0),
      byLeaf: data.byLeaf && typeof data.byLeaf === 'object' ? data.byLeaf : {},
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, 'question_bank_meta/summary');
  }
}

export async function fetchCloudQuestionsForLeaf(leafId: string): Promise<QuestionItem[]> {
  const q = query(collection(db, 'question_batches'), where('leafId', '==', leafId));
  try {
    const snap = await getDocs(q);
    const batches = snap.docs
      .map((d) => d.data() as { batchNumber?: number; questions?: QuestionItem[] })
      .sort((a, b) => Number(a.batchNumber || 0) - Number(b.batchNumber || 0));

    const result: QuestionItem[] = [];
    for (const batch of batches) {
      if (!Array.isArray(batch.questions)) continue;
      for (const item of batch.questions) {
        if (
          item &&
          typeof item.question === 'string' &&
          Array.isArray(item.options) &&
          item.options.length === 4 &&
          typeof item.correctIndex === 'number'
        ) {
          result.push({
            ...item,
            source: 'cloud',
          });
        }
      }
    }
    return result;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `question_batches/${leafId}`);
  }
}
