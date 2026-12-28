import React from 'react';
import { getComboMultiplier, getLevelInfo, getMascot } from '../data/gamification';
import { useGame } from '../context/GameContext';
import type { MainTab } from '../types';

export const Header: React.FC = () => {
  const {
    user,
    profile,
    mainTab,
    setMainTab,
    setCurrentNodeId,
    setGoalModalOpen,
    dueReviewLeaves,
    errorNotes,
    alliances,
    handleSignIn,
  } = useGame();

  const { current, next, progressPct } = getLevelInfo(profile.xp);
  const mascot = getMascot(profile.mascotId);
  const mult = getComboMultiplier(profile.streak);
  const unresolvedErrors = errorNotes.filter((e) => !e.resolved).length;

  const tabs: { id: MainTab; label: string; icon: string; badge?: number; badgeGreen?: boolean }[] = [
    { id: 'tree', label: 'Ilhas & Árvore', icon: '🏝️' },
    { id: 'cycle', label: 'Ciclo 40/20', icon: '⏱️' },
    { id: 'review', label: 'Revisão & Erros', icon: '🛡️', badge: dueReviewLeaves.length + unresolvedErrors },
    { id: 'alliances', label: 'Alianças', icon: '⚔️', badge: alliances.length || undefined, badgeGreen: true },
    { id: 'profile', label: 'Conquistas & Perfil', icon: '🏆' },
  ];

  return (
    <header className="game-header">
      <div className="header-inner">
        <div className="header-top">
          <button
            type="button"
            className="brand-btn"
            onClick={() => {
              setMainTab('tree');
              setCurrentNodeId('root');
            }}
          >
            <div className="brand-avatar">
              {mascot.usesImage ? (
                <img src="/assets/dragon_mascot.jpg" alt={mascot.name} />
              ) : (
                <span>{mascot.emoji}</span>
              )}
            </div>
            <div>
              <h1 className="brand-title">Árvore de Guerra</h1>
              <div className="brand-sub">
                <span className="level-pill">Nv. {current.level}</span>
                <span>{current.title} • Câmara de Cuiabá</span>
              </div>
            </div>
          </button>

          <div className="hud-stats">
            <div className="hud-xp">
              <div className="hud-xp-row">
                <span>⭐ {profile.xp} XP</span>
                <span>{next ? `Próx: ${next.minXp}` : 'MAX!'}</span>
              </div>
              <div className="hud-bar-track">
                <div className="hud-bar-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <div className={`hud-chip ${profile.streak >= 3 ? 'combo-hot' : ''}`}>
              <span>🔥</span>
              <span>{profile.streak}x</span>
              {mult > 1 && <span style={{ fontSize: '0.72rem', opacity: 0.95 }}>({mult}x)</span>}
            </div>

            <button
              type="button"
              className="btn-game btn-gold btn-sm"
              onClick={() => setGoalModalOpen(true)}
            >
              🎯 {profile.goalQty}/{profile.goalPct}%
            </button>

            {!user ? (
              <button
                type="button"
                className="btn-game btn-green btn-sm"
                onClick={handleSignIn}
              >
                Entrar com Google
              </button>
            ) : (
              <button
                type="button"
                className="btn-game btn-wood btn-sm"
                onClick={() => setMainTab('profile')}
              >
                {mascot.emoji} {profile.displayName.split(' ')[0]}
              </button>
            )}
          </div>
        </div>

        <nav className="game-tabs" aria-label="Navegação principal">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn ${mainTab === tab.id ? 'active' : ''}`}
              onClick={() => setMainTab(tab.id)}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className={`tab-badge ${tab.badgeGreen ? 'green' : ''}`}>{tab.badge}</span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};
