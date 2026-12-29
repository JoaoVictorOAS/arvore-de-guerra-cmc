import React from 'react';
import {
  Flame,
  Home,
  Shield,
  Swords,
  Target,
  Timer,
  Trophy,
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
    Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
    badge?: number;
    badgeGreen?: boolean;
  }[] = [
    { id: 'tree', label: 'Ilhas e árvore', Icon: Home },
    { id: 'cycle', label: 'Ciclo 40/20', Icon: Timer },
    {
      id: 'review',
      label: 'Revisão e erros',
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
      <div className="header-inner">
        <div className="header-top">
          <button type="button" className="brand-btn" onClick={goHome} aria-label="Voltar ao menu inicial">
            <div className="brand-avatar">
              {mascot.usesImage ? (
                <img src="/assets/dragon_mascot.jpg" alt={mascot.name} />
              ) : (
                <span aria-hidden="true">{mascot.emoji}</span>
              )}
            </div>
            <div>
              <h1 className="brand-title">Árvore de Guerra</h1>
              <div className="brand-sub">
                <span className="level-pill">Nv. {current.level}</span>
                <span>{current.title}</span>
              </div>
            </div>
          </button>

          <div className="hud-stats">
            <div className="hud-xp">
              <div className="hud-xp-row">
                <span>{profile.xp} XP</span>
                <span>{next ? `Próx. ${next.minXp}` : 'Máx.'}</span>
              </div>
              <div className="hud-bar-track">
                <div className="hud-bar-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <div className={`hud-chip ${profile.streak >= 3 ? 'combo-hot' : ''}`} title="Sequência atual de acertos">
              <Flame size={16} strokeWidth={2.2} aria-hidden="true" />
              <span>{profile.streak}x</span>
              {mult > 1 && <span style={{ fontSize: 'var(--text-xs)' }}>({mult}x)</span>}
            </div>

            <button
              type="button"
              className="btn-game btn-gold btn-sm"
              onClick={() => setGoalModalOpen(true)}
              aria-label={`Ajustar meta: ${profile.goalQty} questões, ${profile.goalPct}%`}
            >
              <Target size={15} strokeWidth={2.2} aria-hidden="true" />
              {profile.goalQty}/{profile.goalPct}%
            </button>

            <button
              type="button"
              className="btn-game btn-wood btn-sm"
              onClick={() => setMainTab('profile')}
            >
              {profile.displayName.split(' ')[0]}
            </button>
          </div>
        </div>

        <nav className="game-tabs" aria-label="Navegação principal">
          {tabs.map(({ id, label, Icon, badge, badgeGreen }) => (
            <button
              key={id}
              type="button"
              className={`tab-btn ${mainTab === id ? 'active' : ''}`}
              onClick={() => {
                if (id === 'tree') {
                  goHome();
                } else {
                  setMainTab(id);
                }
              }}
            >
              <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
              <span>{label}</span>
              {badge !== undefined && badge > 0 && (
                <span className={`tab-badge ${badgeGreen ? 'green' : ''}`}>{badge}</span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};
