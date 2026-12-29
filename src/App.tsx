import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { Header } from './components/Header';
import { IslandMapView } from './components/IslandMapView';
import { StudyCycleView } from './components/StudyCycleView';
import { ReviewAndErrorsView } from './components/ReviewAndErrorsView';
import { AllianceCompareView } from './components/AllianceCompareView';
import { ProfileAchievementsView } from './components/ProfileAchievementsView';
import { GoalModal } from './components/GoalModal';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { LoginGateView } from './components/LoginGateView';

const AppContent: React.FC = () => {
  const { user, authLoading, mainTab, toasts } = useGame();

  const clouds = (
    <div className="sky-clouds" aria-hidden="true">
      <div className="cloud cloud-1" />
      <div className="cloud cloud-2" />
      <div className="cloud cloud-3" />
    </div>
  );

  const toastLayer = (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast-item ${t.type}`}>
          {t.message}
        </div>
      ))}
    </div>
  );

  if (authLoading) {
    return (
      <div className="app-shell">
        {clouds}
        <main className="login-gate-wrap">
          <div className="login-gate-card" style={{ padding: 36, textAlign: 'center' }}>
            <div className="login-loading-mascot">
              <img src="/assets/dragon_mascot.jpg" alt="Carregando Árvore de Guerra" />
            </div>
            <h2 className="section-title" style={{ justifyContent: 'center', marginTop: 14 }}>
              Preparando as Ilhas...
            </h2>
            <p className="section-subtitle">Verificando sua conta Google.</p>
          </div>
        </main>
        {toastLayer}
      </div>
    );
  }

  if (!user) {
    return (
      <div className="app-shell">
        {clouds}
        <LoginGateView />
        {toastLayer}
      </div>
    );
  }

  return (
    <div className="app-shell">
      {clouds}
      <ConfettiCanvas />
      <Header />

      <main className="main-container">
        {mainTab === 'tree' && <IslandMapView />}
        {mainTab === 'cycle' && <StudyCycleView />}
        {mainTab === 'review' && <ReviewAndErrorsView />}
        {mainTab === 'alliances' && <AllianceCompareView />}
        {mainTab === 'profile' && <ProfileAchievementsView />}
      </main>

      <GoalModal />
      {toastLayer}
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}
