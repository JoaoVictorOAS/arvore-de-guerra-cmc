import React, { useState } from 'react';
import { Download, LogOut, Target, Upload } from 'lucide-react';
import { ACHIEVEMENTS_DEF, getLevelInfo, MASCOTS } from '../data/gamification';
import { useGame } from '../context/GameContext';

export const ProfileAchievementsView: React.FC = () => {
  const {
    profile,
    updateSettings,
    handleSignOut,
    setGoalModalOpen,
    geminiKey,
    setGeminiKey,
    exportProgressJson,
    importProgressJson,
    pushToast,
  } = useGame();

  const [nameInput, setNameInput] = useState(profile.displayName);
  const [importText, setImportText] = useState('');
  const { current, next, progressPct } = getLevelInfo(profile.xp);

  const handleDownloadBackup = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arvore-guerra-cmc-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Backup exportado.', 'success');
  };

  return (
    <div className="profile-two-col">
      {/* Left column: Account, Mascot & Settings */}
      <div className="stack-sm">
        <div className="panel-card compact">
          <div className="panel-head-row" style={{ marginBottom: 10 }}>
            <div>
              <h2 className="section-title" style={{ fontSize: 'var(--text-lg)' }}>Perfil</h2>
              <p className="muted-meta" style={{ margin: '2px 0 0' }}>
                {current.title} (Nv. {current.level}) • {profile.xp} XP ({progressPct}%{next ? ` até ${next.minXp}` : ''})
              </p>
            </div>
            <button type="button" className="btn-game btn-quiet btn-sm" onClick={handleSignOut}>
              <LogOut size={14} strokeWidth={2.2} aria-hidden="true" />
              Sair
            </button>
          </div>

          <div className="form-inline-row" style={{ marginBottom: 12 }}>
            <input
              type="text"
              className="game-input"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Nome de exibição"
              aria-label="Nome de exibição"
              style={{ flex: 1, minWidth: 150 }}
            />
            <button
              type="button"
              className="btn-game btn-green btn-sm"
              onClick={() => updateSettings({ displayName: nameInput.trim() || profile.displayName })}
            >
              Salvar
            </button>
            <button type="button" className="btn-game btn-quiet btn-sm" onClick={() => setGoalModalOpen(true)}>
              <Target size={14} strokeWidth={2.2} aria-hidden="true" />
              {profile.goalQty}/{profile.goalPct}%
            </button>
          </div>

          <div className="muted-meta" style={{ marginBottom: 6 }}>Guardião</div>
          <div className="mascot-grid compact">
            {MASCOTS.map((m) => {
              const active = profile.mascotId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`mascot-tile compact ${active ? 'active' : ''}`}
                  style={{ background: m.bgGradient, borderColor: active ? '#4f2c12' : m.borderColor }}
                  onClick={() => updateSettings({ mascotId: m.id })}
                >
                  <span className="mascot-emoji" aria-hidden="true">{m.emoji}</span>
                  <strong>{m.name}</strong>
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel-card compact">
          <div className="settings-stack compact">
            <label className="field-label">
              Chave Gemini (opcional, sessão atual)
              <input
                type="password"
                className="game-input"
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                placeholder="Cole sua chave Gemini"
              />
            </label>

            <div className="settings-section compact">
              <div className="form-inline-row" style={{ marginBottom: 8 }}>
                <span className="muted-meta" style={{ flex: 1 }}>Backup JSON</span>
                <button type="button" className="btn-game btn-quiet btn-sm" onClick={handleDownloadBackup}>
                  <Download size={14} strokeWidth={2.2} aria-hidden="true" />
                  Exportar
                </button>
              </div>
              <div className="form-inline-row">
                <input
                  type="text"
                  className="game-input"
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder="Cole o JSON do backup"
                  aria-label="JSON do backup"
                  style={{ flex: 1, minWidth: 160 }}
                />
                <button
                  type="button"
                  className="btn-game btn-quiet btn-sm"
                  disabled={!importText.trim()}
                  onClick={async () => {
                    const ok = await importProgressJson(importText);
                    if (ok) setImportText('');
                  }}
                >
                  <Upload size={14} strokeWidth={2.2} aria-hidden="true" />
                  Importar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right column: Compact Achievements */}
      <div className="panel-card compact">
        <h3 className="card-heading" style={{ fontSize: 'var(--text-base)', marginBottom: 10 }}>
          Medalhas ({profile.achievements.length}/{ACHIEVEMENTS_DEF.length})
        </h3>
        <div className="achievements-grid compact">
          {ACHIEVEMENTS_DEF.map((ach) => {
            const unlocked = profile.achievements.includes(ach.id);
            return (
              <div key={ach.id} className={`achievement-tile compact ${unlocked ? 'unlocked' : ''}`}>
                <span className="achievement-icon" aria-hidden="true">{ach.icon}</span>
                <div>
                  <strong>{ach.title}</strong>
                  <div className="muted-meta">{ach.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
