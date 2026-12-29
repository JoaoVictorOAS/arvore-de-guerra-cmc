import React from 'react';
import {
  Flame,
  Home,
  Shield,
  Swords,
  Target,
  Timer,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { getComboMultiplier, getLevelInfo, getMascot } from '../data/gamification';
import { useGame } from '../context/GameContext';
import type { MainTab } from '../types';

export const Header: React.FC = () => {
  const {
    profile,
    mainTab,
    setMainTab,
    setCurrentNodeId,
    setGoalModalOpen,
    dueReviewLeaves,
    errorNotes,
    alliances,
  } = useGame();

  const { current, next, progressPct } = getLevelInfo(profile.xp);
  const mascot = getMascot(profile.mascotId);
  const mult = getComboMultiplier(profile.streak);
  const unresolvedErrors = errorNotes.filter((e) => !e.resolved).length;

  const goHome = () => {
    setMainTab('tree');
    setCurrentNodeId('root');
  };

  const tabs: {
    id: MainTab;
    label: string;
    Icon: LucideIcon;
    badge?: number;
    badgeGreen?: boolean;
  }[] = [
    { id: 'tree', label: 'Ilhas', Icon: Home },
    { id: 'cycle', label: 'Ciclo 40/20', Icon: Timer },
    {
      id: 'review',
      label: 'Revisão',
      Icon: Shield,
      badge: dueReviewLeaves.length + unresolvedErrors,
    },
    {
      id: 'alliances',
      label: 'Alianças',
      Icon: Swords,
      badge: alliances.length || undefined,
      badgeGreen: true,
    },
    { id: 'profile', label: 'Perfil', Icon: Trophy },
  ];

  return (
    <header className="game-header">
      <div className="header-bar">
        {/* Left: Compact Brand + Level */}
        <button type="button" className="brand-btn" onClick={goHome} aria-label="Voltar ao menu inicial">
          <div className="brand-avatar">
            {mascot.usesImage ? (
              <img src="/assets/dragon_mascot.jpg" alt={mascot.name} />
            ) : (
              <span aria-hidden="true">{mascot.emoji}</span>
            )}
          </div>
          <div className="brand-copy">
            <span className="brand-title">Árvore de Guerra</span>
            <span className="level-pill">Nv. {current.level}</span>
          </div>
        </button>

        {/* Center: Single-row segmented navigation tabs */}
        <nav className="game-tabs" aria-label="Navegação principal">
          {tabs.map(({ id, label, Icon, badge, badgeGreen }) => (
            <button
              key={id}
              type="button"
              className={`tab-btn ${mainTab === id ? 'active' : ''}`}
              onClick={() => {
                if (id === 'tree') goHome();
                else setMainTab(id);
              }}
            >
              <Icon size={15} strokeWidth={2.2} aria-hidden="true" />
              <span>{label}</span>
              {badge !== undefined && badge > 0 && (
                <span className={`tab-badge ${badgeGreen ? 'green' : ''}`}>{badge}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Right: Compact HUD */}
        <div className="hud-stats">
          <div className="hud-xp" title={next ? `${profile.xp} / ${next.minXp} XP` : `${profile.xp} XP (Nível máx.)`}>
            <span className="hud-xp-val">{profile.xp} XP</span>
            <div className="hud-bar-track">
              <div className="hud-bar-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <div
            className={`hud-chip ${profile.streak >= 3 ? 'combo-hot' : ''}`}
            title={`Sequência atual: ${profile.streak} acertos${mult > 1 ? ` (${mult}x XP)` : ''}`}
          >
            <Flame size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>{profile.streak}</span>
          </div>

          <button
            type="button"
            className="hud-goal-btn"
            onClick={() => setGoalModalOpen(true)}
            aria-label={`Ajustar meta: ${profile.goalQty} questões, ${profile.goalPct}%`}
            title="Ajustar meta de domínio"
          >
            <Target size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>{profile.goalQty}/{profile.goalPct}%</span>
          </button>
        </div>
      </div>
    </header>
  );
};
