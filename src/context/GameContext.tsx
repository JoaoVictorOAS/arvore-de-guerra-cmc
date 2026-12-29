import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  auth,
  isEmbeddedIframe,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import {
  addStudySession,
  buildDefaultNodes,
  computeSummaryFromNodes,
  createAlliance,
  deleteAlliance,
  deleteErrorNote,
  ensurePlayerProfile,
  fetchCloudBankSummary,
  fetchCloudQuestionsForLeaf,
  fetchPlayersByIds,
  joinAllianceByCode,
  leaveAlliance,
  savePlayerGoal,
  savePlayerProfile,
  subscribeAlliances,
  subscribeErrorNotes,
  subscribePlayer,
  subscribeStudySessions,
  updateErrorNoteUserFields,
  upsertErrorNote,
} from '../services/firestoreService';
import {
  ACHIEVEMENTS_DEF,
  computeNextReviewMs,
  getComboMultiplier,
  getLevelInfo,
} from '../data/gamification';
import { ALL_LEAVES, getLeavesUnder, SKILL_TREE } from '../data/editalTree';
import type {
  Alliance,
  ErrorNote,
  LeafProgress,
  MainTab,
  MascotId,
  NodeStats,
  PlayerProfile,
  QuestionItem,
  StudyPhase,
  StudySession,
} from '../types';

export interface ToastItem {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

interface GameContextValue {
  user: User | null;
  authLoading: boolean;
  authBannerError: string | null;
  embeddedPreview: boolean;
  profile: PlayerProfile;
  errorNotes: ErrorNote[];
  studySessions: StudySession[];
  alliances: Alliance[];
  allianceMembers: Record<string, PlayerProfile>;
  mainTab: MainTab;
  setMainTab: (tab: MainTab) => void;
  currentNodeId: string;
  setCurrentNodeId: (id: string) => void;
  reviewMode: boolean;
  startLeaf: (leafId: string, isReview?: boolean) => void;
  toasts: ToastItem[];
  pushToast: (message: string, type?: ToastItem['type']) => void;
  confettiTrigger: number;
  fireConfetti: () => void;
  goalModalOpen: boolean;
  setGoalModalOpen: (open: boolean) => void;
  geminiKey: string;
  setGeminiKey: (key: string) => void;
  questionCache: Record<string, QuestionItem[]>;
  appendQuestionsToCache: (leafId: string, items: QuestionItem[]) => void;
  cloudQuestionsByLeaf: Record<string, QuestionItem[]>;
  loadingCloudLeaf: string | null;
  cloudBankTotal: number;
  ensureCloudQuestionsForLeaf: (leafId: string) => Promise<void>;
  pendingInviteCode: string | null;
  clearPendingInviteCode: () => void;

  // Actions
  handleSignIn: () => Promise<User | null>;
  handleSignOut: () => Promise<void>;
  getNodeStats: (nodeId: string, targetProfile?: PlayerProfile) => NodeStats;
  dueReviewLeaves: string[];
  recordAnswer: (leafId: string, question: QuestionItem, chosenIndex: number, isReview?: boolean) => Promise<void>;
  resetLeafProgress: (leafId: string) => Promise<void>;
  markLeafMastered: (leafId: string) => Promise<void>;
  updateGoal: (qty: number, pct: number) => Promise<boolean>;
  updateSettings: (patch: Partial<Pick<PlayerProfile, 'displayName' | 'mascotId' | 'hideDispensedIT' | 'activePhase'>>) => Promise<void>;
  saveErrorNoteEdit: (noteId: string, patch: { userNote?: string; resolved?: boolean }) => Promise<void>;
  removeErrorNote: (noteId: string) => Promise<void>;
  recordStudySession: (input: { dayKey: string; branchId: string; blockType: 'theory' | 'questions'; minutes: number; notes: string }) => Promise<void>;
  handleCreateAlliance: (name: string) => Promise<Alliance | null>;
  handleJoinAlliance: (code: string) => Promise<Alliance | null>;
  handleLeaveAlliance: (allianceId: string) => Promise<void>;
  handleDeleteAlliance: (allianceId: string) => Promise<void>;
  refreshAllianceMembers: (uids: string[]) => Promise<void>;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => Promise<boolean>;
}

const GameContext = createContext<GameContextValue | null>(null);

export function hashQuestionText(text: string): string {
  let h = 5381;
  const s = text.trim().toLowerCase().slice(0, 300);
  for (let i = 0; i < s.length; i++) {
    h = (h * 33) ^ s.charCodeAt(i);
  }
  return `q_${(h >>> 0).toString(36)}`;
}

function normalizeLegacyITNodes(rawNodes: Record<string, LeafProgress>): Record<string, LeafProgress> {
  const merged = { ...buildDefaultNodes(), ...(rawNodes || {}) };
  for (const id of ['l-3-3-1', 'l-3-3-2']) {
    const n = merged[id];
    if (n && n.status === 'mastered' && Number(n.attempts || 0) === 0 && n.lastReviewedMs === null) {
      merged[id] = {
        ...n,
        status: 'not_started',
        srsStage: 0,
      };
    }
  }
  return merged;
}

function createPreviewProfile(): PlayerProfile {
  const nodes = buildDefaultNodes();
  const summary = computeSummaryFromNodes(nodes, false);
  return {
    uid: '',
    displayName: 'Visitante',
    photoURL: '',
    mascotId: 'emerald',
    xp: 0,
    streak: 0,
    maxStreak: 0,
    totalAttempts: summary.totalAttempts,
    totalCorrect: summary.totalCorrect,
    masteredCount: summary.masteredCount,
    goalQty: 20,
    goalPct: 100,
    hideDispensedIT: false,
    activePhase: 'fase1',
    achievements: [],
    nodes,
    branchStats: summary.branchStats,
  };
}

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authBannerError, setAuthBannerError] = useState<string | null>(null);
  const [profile, setProfile] = useState<PlayerProfile>(() => createPreviewProfile());
  const [errorNotes, setErrorNotes] = useState<ErrorNote[]>([]);
  const [studySessions, setStudySessions] = useState<StudySession[]>([]);
  const [alliances, setAlliances] = useState<Alliance[]>([]);
  const [allianceMembers, setAllianceMembers] = useState<Record<string, PlayerProfile>>({});

  const [mainTab, setMainTab] = useState<MainTab>('tree');
  const [currentNodeId, setCurrentNodeId] = useState<string>('root');
  const [reviewMode, setReviewMode] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [geminiKey, setGeminiKey] = useState('');
  const [questionCache, setQuestionCache] = useState<Record<string, QuestionItem[]>>({});
  const [cloudQuestionsByLeaf, setCloudQuestionsByLeaf] = useState<Record<string, QuestionItem[]>>({});
  const [loadingCloudLeaf, setLoadingCloudLeaf] = useState<string | null>(null);
  const [cloudBankTotal, setCloudBankTotal] = useState<number>(0);
  const loadedCloudLeavesRef = useRef<Set<string>>(new Set());
  const [pendingInviteCode, setPendingInviteCode] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const code = params.get('invite');
    return code ? code.trim().toUpperCase() : null;
  });

  const embeddedPreview = useMemo(() => isEmbeddedIframe(), []);
  const profileRef = useRef(profile);
  profileRef.current = profile;

  const pushToast = useCallback((message: string, type: ToastItem['type'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const fireConfetti = useCallback(() => {
    setConfettiTrigger((c) => c + 1);
  }, []);

  const clearPendingInviteCode = useCallback(() => {
    setPendingInviteCode(null);
    if (typeof window !== 'undefined' && window.location.search.includes('invite=')) {
      const url = new URL(window.location.href);
      url.searchParams.delete('invite');
      window.history.replaceState({}, '', url.pathname + url.search);
    }
  }, []);

  // Auth listener & strictly gated Firestore subscriptions
  useEffect(() => {
    let unsubPlayer: (() => void) | null = null;
    let unsubErrors: (() => void) | null = null;
    let unsubSessions: (() => void) | null = null;
    let unsubAlliances: (() => void) | null = null;

    const cleanupSubs = () => {
      unsubPlayer?.();
      unsubErrors?.();
      unsubSessions?.();
      unsubAlliances?.();
      unsubPlayer = null;
      unsubErrors = null;
      unsubSessions = null;
      unsubAlliances = null;
    };

    const unsubAuth = onAuthStateChanged(auth, async (nextUser) => {
      cleanupSubs();
      setUser(nextUser);
      setAuthLoading(false);

      if (!nextUser) {
        setProfile(createPreviewProfile());
        setErrorNotes([]);
        setStudySessions([]);
        setAlliances([]);
        setAllianceMembers({});
        setCloudQuestionsByLeaf({});
        setCloudBankTotal(0);
        loadedCloudLeavesRef.current.clear();
        return;
      }

      setAuthBannerError(null);
      try {
        const ensured = await ensurePlayerProfile(
          nextUser.uid,
          nextUser.displayName || 'Guardião Legislativo',
          nextUser.photoURL
        );
        const mergedNodes = normalizeLegacyITNodes(ensured.nodes || {});
        setProfile({ ...ensured, hideDispensedIT: false, nodes: mergedNodes });

        fetchCloudBankSummary()
          .then((summary) => {
            if (summary) setCloudBankTotal(summary.totalQuestions);
          })
          .catch((e) => console.warn('Resumo do banco indisponível:', e));

        unsubPlayer = subscribePlayer(nextUser.uid, (data) => {
          if (!data) return;
          setProfile({
            ...data,
            hideDispensedIT: false,
            nodes: normalizeLegacyITNodes(data.nodes || {}),
          });
        });
        unsubErrors = subscribeErrorNotes(nextUser.uid, setErrorNotes);
        unsubSessions = subscribeStudySessions(nextUser.uid, setStudySessions);
        unsubAlliances = subscribeAlliances(nextUser.uid, (list) => {
          setAlliances(list);
        });
      } catch (err) {
        console.error(err);
        pushToast('Não foi possível sincronizar seu perfil agora. Tente recarregar.', 'error');
      }
    });

    return () => {
      cleanupSubs();
      unsubAuth();
    };
  }, [pushToast]);

  // If user arrives via ?invite=CODE, jump to Alliances tab
  useEffect(() => {
    if (pendingInviteCode) {
      setMainTab('alliances');
    }
  }, [pendingInviteCode]);

  // Fetch member profiles when alliances change
  const refreshAllianceMembers = useCallback(async (uids: string[]) => {
    if (!auth.currentUser) return;
    try {
      const profiles = await fetchPlayersByIds(uids);
      setAllianceMembers((prev) => {
        const next = { ...prev };
        for (const p of profiles) {
          next[p.uid] = p;
        }
        return next;
      });
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    if (!user || alliances.length === 0) return;
    const allIds = Array.from(new Set(alliances.flatMap((a) => a.memberIds || [])));
    if (allIds.length > 0) {
      refreshAllianceMembers(allIds);
    }
  }, [user, alliances, refreshAllianceMembers]);

  const handleSignIn = useCallback(async (): Promise<User | null> => {
    setAuthBannerError(null);
    try {
      const cred = await signInWithGoogle();
      pushToast(`Bem-vindo(a), ${cred.user.displayName || 'Guardião'}!`, 'success');
      return cred.user;
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        code === 'auth/unauthorized-domain'
      ) {
        setAuthBannerError(
          code === 'auth/unauthorized-domain'
            ? 'Este endereço ainda está propagando a autorização de login. Aguarde ~60 segundos e recarregue.'
            : 'O popup de login foi fechado ou bloqueado pelo navegador. Abra em uma nova aba se estiver em preview embutido.'
        );
      } else {
        setAuthBannerError('Não foi possível entrar com o Google. Tente novamente.');
      }
      return null;
    }
  }, [pushToast]);

  const requireSignedInUser = useCallback(async (): Promise<User | null> => {
    if (auth.currentUser) return auth.currentUser;
    pushToast('Entre com sua conta Google para salvar seu progresso na nuvem!', 'warning');
    const signed = await handleSignIn();
    if (!signed) return null;
    const ensured = await ensurePlayerProfile(
      signed.uid,
      signed.displayName || 'Guardião Legislativo',
      signed.photoURL
    );
    const mergedNodes = normalizeLegacyITNodes(ensured.nodes || {});
    const nextProfile = { ...ensured, hideDispensedIT: false, nodes: mergedNodes };
    setProfile(nextProfile);
    profileRef.current = nextProfile;
    return signed;
  }, [handleSignIn, pushToast]);

  const handleSignOut = useCallback(async () => {
    await signOutUser();
    pushToast('Sessão encerrada com sucesso.', 'info');
  }, [pushToast]);

  const getNodeStats = useCallback(
    (nodeId: string, targetProfile?: PlayerProfile): NodeStats => {
      const p = targetProfile || profile;
      const nodesMap = p.nodes && typeof p.nodes === 'object' ? p.nodes : {};
      const leaves = getLeavesUnder(nodeId, false);
      let mastered = 0;
      let inProgress = 0;
      let attempts = 0;
      let correct = 0;
      for (const leaf of leaves) {
        const lp = nodesMap[leaf.id];
        if (!lp || typeof lp !== 'object') continue;
        if (lp.status === 'mastered') mastered += 1;
        else if (lp.status === 'in_progress') inProgress += 1;
        attempts += Number.isFinite(Number(lp.attempts)) ? Math.max(0, Number(lp.attempts)) : 0;
        correct += Number.isFinite(Number(lp.correct)) ? Math.max(0, Number(lp.correct)) : 0;
      }
      const total = leaves.length;
      const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
      const accuracy = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
      const status =
        total > 0 && mastered === total
          ? 'mastered'
          : mastered > 0 || inProgress > 0 || attempts > 0
            ? 'in_progress'
            : 'not_started';
      return { total, mastered, inProgress, attempts, correct, pct, accuracy, status };
    },
    [profile]
  );

  const dueReviewLeaves = useMemo(() => {
    const now = Date.now();
    return ALL_LEAVES.filter((leaf) => {
      const lp = profile.nodes[leaf.id];
      if (!lp || lp.status !== 'mastered') return false;
      if (!lp.nextReviewAtMs) return true;
      return lp.nextReviewAtMs <= now;
    }).map((l) => l.id);
  }, [profile.nodes]);

  const startLeaf = useCallback((leafId: string, isReview = false) => {
    setReviewMode(isReview);
    setCurrentNodeId(leafId);
    setMainTab('tree');
  }, []);

  const appendQuestionsToCache = useCallback((leafId: string, items: QuestionItem[]) => {
    setQuestionCache((prev) => ({
      ...prev,
      [leafId]: [...(prev[leafId] || []), ...items],
    }));
  }, []);

  const ensureCloudQuestionsForLeaf = useCallback(async (leafId: string) => {
    if (!auth.currentUser || !leafId) return;
    if (loadedCloudLeavesRef.current.has(leafId)) return;
    loadedCloudLeavesRef.current.add(leafId);
    setLoadingCloudLeaf(leafId);
    try {
      const items = await fetchCloudQuestionsForLeaf(leafId);
      setCloudQuestionsByLeaf((prev) => ({
        ...prev,
        [leafId]: items,
      }));
    } catch (err) {
      loadedCloudLeavesRef.current.delete(leafId);
      console.warn('Falha ao buscar lotes na nuvem:', err);
    } finally {
      setLoadingCloudLeaf((curr) => (curr === leafId ? null : curr));
    }
  }, []);

  const unlockAchievementsIfNeeded = (nextProfile: PlayerProfile, newlyUnlocked: string[]) => {
    for (const id of newlyUnlocked) {
      if (!nextProfile.achievements.includes(id)) {
        nextProfile.achievements.push(id);
        const def = ACHIEVEMENTS_DEF.find((a) => a.id === id);
        if (def) pushToast(`Medalha desbloqueada: ${def.icon} ${def.title}!`, 'success');
      }
    }
  };

  const recordAnswer = useCallback(
    async (leafId: string, question: QuestionItem, chosenIndex: number, isReview = false) => {
      const signed = await requireSignedInUser();
      if (!signed) return;

      const current = profileRef.current;
      const isCorrect = chosenIndex === question.correctIndex;
      const existingLeaf: LeafProgress = current.nodes[leafId] || {
        status: 'not_started',
        attempts: 0,
        correct: 0,
        srsStage: 0,
        lastReviewedMs: null,
        nextReviewAtMs: null,
      };

      const nextAttempts = existingLeaf.attempts + 1;
      const nextCorrect = existingLeaf.correct + (isCorrect ? 1 : 0);
      const accuracy = Math.round((nextCorrect / nextAttempts) * 100);
      const nowMs = Date.now();
      const qHash = hashQuestionText(question.question);
      const prevHashes = Array.isArray(existingLeaf.answeredHashes)
        ? existingLeaf.answeredHashes
        : [];
      const nextAnsweredHashes = prevHashes.includes(qHash)
        ? prevHashes
        : [...prevHashes, qHash].slice(-500);

      let nextStatus = existingLeaf.status;
      let nextSrsStage = existingLeaf.srsStage || 0;
      let nextReviewAtMs = existingLeaf.nextReviewAtMs;
      let newlyMastered = false;

      if (!isReview) {
        if (nextAttempts >= current.goalQty && accuracy >= current.goalPct) {
          if (existingLeaf.status !== 'mastered') {
            newlyMastered = true;
          }
          nextStatus = 'mastered';
          nextSrsStage = Math.max(nextSrsStage, 0);
          nextReviewAtMs = computeNextReviewMs(nextSrsStage, nowMs);
        } else if (existingLeaf.status !== 'mastered') {
          nextStatus = 'in_progress';
        }
      } else {
        nextSrsStage = isCorrect ? Math.min(5, nextSrsStage + 1) : 0;
        nextReviewAtMs = computeNextReviewMs(nextSrsStage, nowMs);
      }

      const nextStreak = isCorrect ? current.streak + 1 : 0;
      const nextMaxStreak = Math.max(current.maxStreak, nextStreak);
      const mult = getComboMultiplier(nextStreak);
      const gainedXp = isCorrect ? Math.round((isReview ? 15 : 20) * mult) + (newlyMastered ? 120 : 0) : 3;

      const oldLevel = getLevelInfo(current.xp).current.level;
      const newXp = current.xp + gainedXp;
      const newLevel = getLevelInfo(newXp).current.level;

      const nextNodes: Record<string, LeafProgress> = {
        ...current.nodes,
        [leafId]: {
          status: nextStatus,
          attempts: nextAttempts,
          correct: nextCorrect,
          srsStage: nextSrsStage,
          lastReviewedMs: nowMs,
          nextReviewAtMs,
          answeredHashes: nextAnsweredHashes,
        },
      };

      const summary = computeSummaryFromNodes(nextNodes, false);
      const nextProfile: PlayerProfile = {
        ...current,
        uid: signed.uid,
        xp: newXp,
        streak: nextStreak,
        maxStreak: nextMaxStreak,
        nodes: nextNodes,
        achievements: [...current.achievements],
        totalAttempts: summary.totalAttempts,
        totalCorrect: summary.totalCorrect,
        masteredCount: summary.masteredCount,
        branchStats: summary.branchStats,
      };

      const toUnlock: string[] = [];
      if (isCorrect) toUnlock.push('first_hit');
      if (nextStreak >= 5) toUnlock.push('combo_5');
      if (nextStreak >= 10) toUnlock.push('combo_10');
      if (newlyMastered) {
        toUnlock.push('first_master');
        if (accuracy === 100) toUnlock.push('perfect_100');
        fireConfetti();
        pushToast('Subtópico DOMINADO! +120 XP bônus e enviado para a Fila de Revisão!', 'success');
      }
      if (isReview) toUnlock.push('review_guardian');

      for (const branch of SKILL_TREE.children || []) {
        const bLeaves = getLeavesUnder(branch.id, false);
        if (bLeaves.length > 0 && bLeaves.every((l) => nextNodes[l.id]?.status === 'mastered')) {
          toUnlock.push('branch_master');
        }
      }

      unlockAchievementsIfNeeded(nextProfile, toUnlock);

      if (newLevel > oldLevel) {
        fireConfetti();
        pushToast(`Subiu para o Nível ${newLevel}: ${getLevelInfo(newXp).current.title}!`, 'success');
      }

      setProfile(nextProfile);
      profileRef.current = nextProfile;

      await savePlayerProfile(nextProfile);

      if (!isCorrect) {
        await upsertErrorNote(signed.uid, {
          leafId,
          questionHash: qHash,
          question: question.question,
          correctAnswer: question.options[question.correctIndex] || '',
          chosenWrong: question.options[chosenIndex] || '',
          explanation: question.explanation,
        });
      }
    },
    [fireConfetti, pushToast, requireSignedInUser]
  );

  const resetLeafProgress = useCallback(
    async (leafId: string) => {
      const signed = await requireSignedInUser();
      if (!signed) return;
      const current = profileRef.current;
      const nextNodes = {
        ...current.nodes,
        [leafId]: {
          status: 'not_started' as const,
          attempts: 0,
          correct: 0,
          srsStage: 0,
          lastReviewedMs: null,
          nextReviewAtMs: null,
          answeredHashes: [],
        },
      };
      const nextProfile: PlayerProfile = { ...current, uid: signed.uid, nodes: nextNodes };
      setProfile(nextProfile);
      profileRef.current = nextProfile;
      await savePlayerProfile(nextProfile);
      pushToast('Tentativa do subtópico resetada.', 'info');
    },
    [pushToast, requireSignedInUser]
  );

  const markLeafMastered = useCallback(
    async (leafId: string) => {
      const signed = await requireSignedInUser();
      if (!signed) return;
      const current = profileRef.current;
      const prevLeaf = current.nodes[leafId] || {
        status: 'not_started' as const,
        attempts: 0,
        correct: 0,
        srsStage: 0,
        lastReviewedMs: null,
        nextReviewAtMs: null,
      };
      const nextNodes = {
        ...current.nodes,
        [leafId]: {
          ...prevLeaf,
          status: 'mastered' as const,
          lastReviewedMs: Date.now(),
          nextReviewAtMs: computeNextReviewMs(prevLeaf.srsStage || 0),
        },
      };
      const nextProfile: PlayerProfile = { ...current, uid: signed.uid, nodes: nextNodes };
      setProfile(nextProfile);
      profileRef.current = nextProfile;
      await savePlayerProfile(nextProfile);
      fireConfetti();
      pushToast('Subtópico marcado como Dominado!', 'success');
    },
    [fireConfetti, pushToast, requireSignedInUser]
  );

  const updateGoal = useCallback(
    async (qty: number, pct: number): Promise<boolean> => {
      const signed = await requireSignedInUser();
      if (!signed) return false;
      const prevProfile = profileRef.current;
      const baseQty = Number.isFinite(Number(qty)) ? Number(qty) : prevProfile.goalQty || 20;
      const basePct = Number.isFinite(Number(pct)) ? Number(pct) : prevProfile.goalPct || 100;
      const safeQty = Math.max(1, Math.min(200, Math.round(baseQty)));
      const safePct = Math.max(10, Math.min(100, Math.round(basePct)));
      const nextProfile = {
        ...prevProfile,
        uid: signed.uid,
        goalQty: safeQty,
        goalPct: safePct,
      };
      setProfile(nextProfile);
      profileRef.current = nextProfile;
      try {
        await savePlayerGoal(signed.uid, safeQty, safePct);
        pushToast(`Nova meta salva: ${safeQty} questões (${safePct}%)`, 'success');
        return true;
      } catch (err) {
        console.error('Erro ao salvar meta de domínio:', err);
        setProfile(prevProfile);
        profileRef.current = prevProfile;
        pushToast('Não foi possível salvar a meta. Tente novamente.', 'error');
        return false;
      }
    },
    [pushToast, requireSignedInUser]
  );

  const updateSettings = useCallback(
    async (patch: Partial<Pick<PlayerProfile, 'displayName' | 'mascotId' | 'hideDispensedIT' | 'activePhase'>>) => {
      const signed = await requireSignedInUser();
      if (!signed) return;
      const nextProfile = { ...profileRef.current, uid: signed.uid, ...patch };
      setProfile(nextProfile);
      profileRef.current = nextProfile;
      await savePlayerProfile(nextProfile);
      pushToast('Configurações salvas na sua conta!', 'success');
    },
    [pushToast, requireSignedInUser]
  );

  const saveErrorNoteEdit = useCallback(
    async (noteId: string, patch: { userNote?: string; resolved?: boolean }) => {
      const signed = await requireSignedInUser();
      if (!signed) return;
      await updateErrorNoteUserFields(noteId, patch);
      pushToast('Caderno de Erros atualizado!', 'success');
    },
    [pushToast, requireSignedInUser]
  );

  const removeErrorNote = useCallback(
    async (noteId: string) => {
      const signed = await requireSignedInUser();
      if (!signed) return;
      await deleteErrorNote(noteId);
      pushToast('Erro removido do caderno.', 'info');
    },
    [pushToast, requireSignedInUser]
  );

  const recordStudySession = useCallback(
    async (input: {
      dayKey: string;
      branchId: string;
      blockType: 'theory' | 'questions';
      minutes: number;
      notes: string;
    }) => {
      const signed = await requireSignedInUser();
      if (!signed) return;
      await addStudySession(signed.uid, {
        ...input,
        phase: profileRef.current.activePhase,
      });

      const nextProfile: PlayerProfile = {
        ...profileRef.current,
        uid: signed.uid,
        xp: profileRef.current.xp + (input.blockType === 'theory' ? 35 : 25),
        achievements: [...profileRef.current.achievements],
      };
      unlockAchievementsIfNeeded(nextProfile, ['timer_scholar']);
      setProfile(nextProfile);
      profileRef.current = nextProfile;
      await savePlayerProfile(nextProfile);
      pushToast('Sessão 40/20 registrada e XP adicionado!', 'success');
    },
    [pushToast, requireSignedInUser]
  );

  const handleCreateAlliance = useCallback(
    async (name: string): Promise<Alliance | null> => {
      const signed = await requireSignedInUser();
      if (!signed) return null;
      const alliance = await createAlliance(profileRef.current, name);
      const nextProfile: PlayerProfile = {
        ...profileRef.current,
        uid: signed.uid,
        achievements: [...profileRef.current.achievements],
      };
      unlockAchievementsIfNeeded(nextProfile, ['alliance_maker']);
      setProfile(nextProfile);
      profileRef.current = nextProfile;
      await savePlayerProfile(nextProfile);
      pushToast(`Aliança criada! Código: ${alliance.inviteCode}`, 'success');
      return alliance;
    },
    [pushToast, requireSignedInUser]
  );

  const handleJoinAlliance = useCallback(
    async (code: string): Promise<Alliance | null> => {
      const signed = await requireSignedInUser();
      if (!signed) return null;
      try {
        const alliance = await joinAllianceByCode(signed.uid, code);
        const nextProfile: PlayerProfile = {
          ...profileRef.current,
          uid: signed.uid,
          achievements: [...profileRef.current.achievements],
        };
        unlockAchievementsIfNeeded(nextProfile, ['alliance_maker']);
        setProfile(nextProfile);
        profileRef.current = nextProfile;
        await savePlayerProfile(nextProfile);
        await refreshAllianceMembers(alliance.memberIds);
        pushToast(`Você entrou na aliança "${alliance.name}"!`, 'success');
        return alliance;
      } catch (err) {
        pushToast(err instanceof Error ? err.message : 'Erro ao entrar na aliança.', 'error');
        return null;
      }
    },
    [pushToast, refreshAllianceMembers, requireSignedInUser]
  );

  const handleLeaveAlliance = useCallback(
    async (allianceId: string) => {
      const signed = await requireSignedInUser();
      if (!signed) return;
      await leaveAlliance(signed.uid, allianceId);
      pushToast('Você saiu da aliança.', 'info');
    },
    [pushToast, requireSignedInUser]
  );

  const handleDeleteAlliance = useCallback(
    async (allianceId: string) => {
      const signed = await requireSignedInUser();
      if (!signed) return;
      await deleteAlliance(allianceId);
      pushToast('Aliança encerrada.', 'info');
    },
    [pushToast, requireSignedInUser]
  );

  const exportProgressJson = useCallback(() => {
    const p = profileRef.current;
    return JSON.stringify(
      {
        version: 'cmc-v3',
        exportedAt: new Date().toISOString(),
        displayName: p.displayName,
        mascotId: p.mascotId,
        xp: p.xp,
        streak: p.streak,
        maxStreak: p.maxStreak,
        goal: { qty: p.goalQty, pct: p.goalPct },
        activePhase: p.activePhase,
        hideDispensedIT: p.hideDispensedIT,
        achievements: p.achievements,
        nodes: p.nodes,
      },
      null,
      2
    );
  }, []);

  const importProgressJson = useCallback(
    async (raw: string): Promise<boolean> => {
      const signed = await requireSignedInUser();
      if (!signed) return false;
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') throw new Error('JSON inválido.');

        // Supports both new cmc-v3 and legacy prototype format (arvore_guerra_cuiaba_v2)
        const baseNodes = buildDefaultNodes();
        const incomingNodes = (parsed.nodes || {}) as Record<string, Partial<LeafProgress>>;
        for (const leaf of ALL_LEAVES) {
          const old = incomingNodes[leaf.id];
          if (!old) continue;
          baseNodes[leaf.id] = {
            status:
              old.status === 'mastered' || old.status === 'in_progress'
                ? old.status
                : 'not_started',
            attempts: Math.max(0, Number(old.attempts || 0)),
            correct: Math.max(0, Number(old.correct || 0)),
            srsStage: Math.max(0, Math.min(5, Number(old.srsStage || 0))),
            lastReviewedMs: old.lastReviewedMs ?? null,
            nextReviewAtMs: old.nextReviewAtMs ?? null,
          };
        }

        const nextProfile: PlayerProfile = {
          ...profileRef.current,
          uid: signed.uid,
          displayName: typeof parsed.displayName === 'string' ? parsed.displayName.slice(0, 80) : profileRef.current.displayName,
          mascotId: (['emerald', 'gold', 'sapphire', 'ruby', 'crystal'].includes(parsed.mascotId)
            ? parsed.mascotId
            : profileRef.current.mascotId) as MascotId,
          xp: Math.max(profileRef.current.xp, Number(parsed.xp || 0)),
          maxStreak: Math.max(profileRef.current.maxStreak, Number(parsed.maxStreak || 0)),
          goalQty: Number(parsed.goal?.qty || parsed.goalQty || profileRef.current.goalQty),
          goalPct: Number(parsed.goal?.pct || parsed.goalPct || profileRef.current.goalPct),
          activePhase: (parsed.activePhase === 'fase2' ? 'fase2' : 'fase1') as StudyPhase,
          achievements: Array.from(
            new Set([
              ...profileRef.current.achievements,
              ...(Array.isArray(parsed.achievements) ? parsed.achievements : []),
            ])
          ),
          nodes: baseNodes,
        };

        setProfile(nextProfile);
        profileRef.current = nextProfile;
        await savePlayerProfile(nextProfile);
        fireConfetti();
        pushToast('Backup importado e salvo na sua conta!', 'success');
        return true;
      } catch (err) {
        pushToast(err instanceof Error ? err.message : 'Arquivo JSON inválido.', 'error');
        return false;
      }
    },
    [fireConfetti, pushToast, requireSignedInUser]
  );

  return (
    <GameContext.Provider
      value={{
        user,
        authLoading,
        authBannerError,
        embeddedPreview,
        profile,
        errorNotes,
        studySessions,
        alliances,
        allianceMembers,
        mainTab,
        setMainTab,
        currentNodeId,
        setCurrentNodeId,
        reviewMode,
        startLeaf,
        toasts,
        pushToast,
        confettiTrigger,
        fireConfetti,
        goalModalOpen,
        setGoalModalOpen,
        geminiKey,
        setGeminiKey,
        questionCache,
        appendQuestionsToCache,
        cloudQuestionsByLeaf,
        loadingCloudLeaf,
        cloudBankTotal,
        ensureCloudQuestionsForLeaf,
        pendingInviteCode,
        clearPendingInviteCode,
        handleSignIn,
        handleSignOut,
        getNodeStats,
        dueReviewLeaves,
        recordAnswer,
        resetLeafProgress,
        markLeafMastered,
        updateGoal,
        updateSettings,
        saveErrorNoteEdit,
        removeErrorNote,
        recordStudySession,
        handleCreateAlliance,
        handleJoinAlliance,
        handleLeaveAlliance,
        handleDeleteAlliance,
        refreshAllianceMembers,
        exportProgressJson,
        importProgressJson,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
