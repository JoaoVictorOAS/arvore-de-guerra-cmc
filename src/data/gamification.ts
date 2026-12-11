import type { AchievementDef, MascotDef, PatentDef } from '../types';

export const MASCOTS: MascotDef[] = [
  {
    id: 'emerald',
    name: 'Dragão Esmeralda',
    emoji: '🐲',
    title: 'Guardião da Câmara',
    accent: '#16a34a',
    bgGradient: 'linear-gradient(135deg, #dcfce7 0%, #86efac 100%)',
    borderColor: '#15803d',
    usesImage: true,
  },
  {
    id: 'gold',
    name: 'Draco Dourado',
    emoji: '🐉',
    title: 'Orador do Plenário',
    accent: '#d97706',
    bgGradient: 'linear-gradient(135deg, #fef3c7 0%, #fcd34d 100%)',
    borderColor: '#b45309',
  },
  {
    id: 'sapphire',
    name: 'Coruja Safira',
    emoji: '🦉',
    title: 'Escriba das Leis',
    accent: '#0284c7',
    bgGradient: 'linear-gradient(135deg, #e0f2fe 0%, #7dd3fc 100%)',
    borderColor: '#0369a1',
  },
  {
    id: 'ruby',
    name: 'Fênix Rubi',
    emoji: '🦅',
    title: 'Imparável no Combo',
    accent: '#e11d48',
    bgGradient: 'linear-gradient(135deg, #ffe4e6 0%, #fda4af 100%)',
    borderColor: '#be123c',
  },
  {
    id: 'crystal',
    name: 'Sábio Cristal',
    emoji: '🦄',
    title: 'Mestre da Revisão',
    accent: '#0d9488',
    bgGradient: 'linear-gradient(135deg, #ccfbf1 0%, #5eead4 100%)',
    borderColor: '#0f766e',
  },
];

export function getMascot(id?: string): MascotDef {
  return MASCOTS.find((m) => m.id === id) || MASCOTS[0];
}

export const PATENTS: PatentDef[] = [
  { level: 1, minXp: 0, title: 'Calouro Legislativo', badge: '🥚' },
  { level: 2, minXp: 200, title: 'Auxiliar de Plenário', badge: '🐣' },
  { level: 3, minXp: 500, title: 'Técnico Júnior', badge: '🛡️' },
  { level: 4, minXp: 1000, title: 'Técnico Pleno', badge: '⚔️' },
  { level: 5, minXp: 1800, title: 'Técnico Sênior', badge: '🔥' },
  { level: 6, minXp: 3000, title: 'Comandante das Comissões', badge: '👑' },
  { level: 7, minXp: 4600, title: 'Mestre da Câmara de Cuiabá', badge: '🐲' },
];

export function getLevelInfo(xp: number) {
  let current = PATENTS[0];
  let next: PatentDef | null = PATENTS[1] || null;
  for (let i = 0; i < PATENTS.length; i++) {
    if (xp >= PATENTS[i].minXp) {
      current = PATENTS[i];
      next = PATENTS[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.max(0, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100)))
    : 100;
  return { current, next, progressPct };
}

export function getComboMultiplier(streak: number): number {
  if (streak >= 10) return 2.5;
  if (streak >= 5) return 2.0;
  if (streak >= 3) return 1.5;
  return 1.0;
}

export const SRS_INTERVAL_DAYS = [1, 3, 7, 15, 30, 60];

export function computeNextReviewMs(stage: number, baseMs = Date.now()): number {
  const safeStage = Math.max(0, Math.min(SRS_INTERVAL_DAYS.length - 1, stage));
  return baseMs + SRS_INTERVAL_DAYS[safeStage] * 24 * 60 * 60 * 1000;
}

export const ACHIEVEMENTS_DEF: AchievementDef[] = [
  { id: 'first_hit', icon: '🎯', title: 'Primeiro Acerto', desc: 'Acertou sua primeira questão na Arena.' },
  { id: 'combo_5', icon: '🔥', title: 'Chama x5', desc: 'Acertou 5 questões seguidas sem errar.' },
  { id: 'combo_10', icon: '⚡', title: 'Dragão Imparável', desc: 'Acertou 10 questões seguidas.' },
  { id: 'first_master', icon: '🌱', title: 'Primeira Ilha Conquistada', desc: 'Dominou seu primeiro subtópico.' },
  { id: 'perfect_100', icon: '💎', title: 'Perfeição Cristalina', desc: 'Dominou um subtópico com 100% de acerto.' },
  { id: 'branch_master', icon: '👑', title: 'Soberano do Ramo', desc: 'Dominou 100% dos subtópicos ativos de uma Ilha.' },
  { id: 'review_guardian', icon: '🛡️', title: 'Guardião da Memória', desc: 'Concluiu um treino rápido na Fila de Revisão.' },
  { id: 'timer_scholar', icon: '⏳', title: 'Rotina 40/20', desc: 'Registrou sua primeira sessão no Ciclo 40/20.' },
  { id: 'alliance_maker', icon: '🤝', title: 'Líder de Aliança', desc: 'Criou ou entrou em uma aliança de estudos.' },
];
