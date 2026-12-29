export type StudyPhase = 'fase1' | 'fase2';

export type NodeStatus = 'not_started' | 'in_progress' | 'mastered';

export type MainTab = 'tree' | 'cycle' | 'review' | 'alliances' | 'profile';

export type MascotId = 'emerald' | 'gold' | 'sapphire' | 'ruby' | 'crystal';

export interface MascotDef {
  id: MascotId;
  name: string;
  emoji: string;
  title: string;
  accent: string;
  bgGradient: string;
  borderColor: string;
  usesImage?: boolean;
}

export interface TheoryScroll {
  summary: string;
  keyPoints: string[];
  mnemonic?: string;
  examTrap?: string;
}

export interface EditalNode {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
  islandName?: string;
  islandColor?: string;
  islandEdge?: string;
  editalRef?: string;
  phase?: StudyPhase;
  dispensed?: boolean;
  optionalReview?: boolean;
  defaultMastered?: boolean;
  theoryScroll?: TheoryScroll;
  children?: EditalNode[];
}

export interface QuestionItem {
  id?: string;
  question: string;
  options: [string, string, string, string] | string[];
  correctIndex: number;
  explanation: string;
  difficulty?: 'facil' | 'medio' | 'dificil';
  legalRef?: string;
  source?: 'local' | 'cloud' | 'gemini';
}

export interface CloudBankSummary {
  totalQuestions: number;
  totalBatches: number;
  byLeaf: Record<string, number>;
}

export interface LeafProgress {
  status: NodeStatus;
  attempts: number;
  correct: number;
  srsStage: number; // 0..5 -> 1d, 3d, 7d, 15d, 30d
  lastReviewedMs: number | null;
  nextReviewAtMs: number | null;
  answeredHashes?: string[];
}

export interface BranchStat {
  total: number;
  mastered: number;
  attempts: number;
  correct: number;
}

export interface PlayerProfile {
  uid: string;
  displayName: string;
  photoURL?: string;
  mascotId: MascotId;
  xp: number;
  streak: number;
  maxStreak: number;
  totalAttempts: number;
  totalCorrect: number;
  masteredCount: number;
  goalQty: number;
  goalPct: number;
  hideDispensedIT: boolean;
  activePhase: StudyPhase;
  achievements: string[];
  nodes: Record<string, LeafProgress>;
  branchStats: Record<string, BranchStat>;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ErrorNote {
  id: string;
  ownerId: string;
  leafId: string;
  questionHash: string;
  question: string;
  correctAnswer: string;
  chosenWrong: string;
  explanation: string;
  userNote: string;
  missCount: number;
  resolved: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudySession {
  id: string;
  ownerId: string;
  dayKey: string;
  phase: StudyPhase;
  branchId: string;
  blockType: 'theory' | 'questions';
  minutes: number;
  notes: string;
  createdAt?: unknown;
}

export interface Alliance {
  id: string;
  inviteCode: string;
  name: string;
  creatorId: string;
  creatorName: string;
  creatorMascot: MascotId;
  memberIds: string[];
  status: 'active' | 'closed';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PatentDef {
  level: number;
  minXp: number;
  title: string;
  badge: string;
}

export interface AchievementDef {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface NodeStats {
  total: number;
  mastered: number;
  inProgress: number;
  attempts: number;
  correct: number;
  pct: number;
  accuracy: number;
  status: NodeStatus;
}
