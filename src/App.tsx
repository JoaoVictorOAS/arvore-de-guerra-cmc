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

const AppContent: React.FC = () => {
  const { mainTab, toasts } = useGame();

  return (
    <div className="app-shell">
      <div className="sky-clouds" aria-hidden="true">
        <div className="cloud cloud-1" />
        <div className="cloud cloud-2" />
        <div className="cloud cloud-3" />
      </div>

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

      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-item ${t.type}`}>
            {t.message}
          </div>
        ))}
      </div>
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
