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
    <div className="stack-md">
      {/* Account & Mascot */}
      <div className="panel-card">
        <div className="panel-head-row" style={{ marginBottom: 16 }}>
          <div>
            <h2 className="section-title">Perfil e conquistas</h2>
            <p className="section-subtitle">
              {current.title} (Nv. {current.level}), {profile.xp} XP ({progressPct}%{next ? ` até ${next.minXp} XP` : ''})
            </p>
          </div>
          <button type="button" className="btn-game btn-quiet btn-sm" onClick={handleSignOut}>
            <LogOut size={15} strokeWidth={2.2} aria-hidden="true" />
            Sair da conta
          </button>
        </div>

        <div className="form-inline-row" style={{ marginBottom: 20 }}>
          <input
            type="text"
            className="game-input"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Nome de exibição"
            aria-label="Nome de exibição"
            style={{ maxWidth: 320 }}
          />
          <button
            type="button"
            className="btn-game btn-green btn-sm"
            onClick={() => updateSettings({ displayName: nameInput.trim() || profile.displayName })}
          >
            Salvar nome
          </button>
          <button type="button" className="btn-game btn-quiet btn-sm" onClick={() => setGoalModalOpen(true)}>
            <Target size={15} strokeWidth={2.2} aria-hidden="true" />
            Meta: {profile.goalQty}/{profile.goalPct}%
          </button>
        </div>

        <div className="card-heading" style={{ fontSize: 'var(--text-base)' }}>Guardião</div>
        <div className="mascot-grid">
          {MASCOTS.map((m) => {
            const active = profile.mascotId === m.id;
            return (
              <button
                key={m.id}
                type="button"
                className={`mascot-tile ${active ? 'active' : ''}`}
                style={{ background: m.bgGradient, borderColor: active ? '#4f2c12' : m.borderColor }}
                onClick={() => updateSettings({ mascotId: m.id })}
              >
                <span className="mascot-emoji" aria-hidden="true">{m.emoji}</span>
                <strong>{m.name}</strong>
                <small>{m.title}</small>
              </button>
            );
          })}
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="panel-card">
        <h3 className="card-heading">
          Medalhas ({profile.achievements.length}/{ACHIEVEMENTS_DEF.length})
        </h3>
        <div className="achievements-grid">
          {ACHIEVEMENTS_DEF.map((ach) => {
            const unlocked = profile.achievements.includes(ach.id);
            return (
              <div key={ach.id} className={`achievement-tile ${unlocked ? 'unlocked' : ''}`}>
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

      {/* Preferences, Optional Gemini Key & Backup */}
      <div className="panel-card">
        <h3 className="card-heading">Preferências e backup</h3>

        <div className="settings-stack">
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={profile.hideDispensedIT}
              onChange={(e) => updateSettings({ hideDispensedIT: e.target.checked })}
            />
            <span>Ocultar Informática dispensada (manter apenas LGPD)</span>
          </label>

          <div className="settings-section">
            <label className="field-label">
              Chave Gemini (opcional, mantida apenas nesta sessão)
              <input
                type="password"
                className="game-input"
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                placeholder="Cole sua chave Gemini"
              />
            </label>
          </div>

          <div className="settings-section">
            <div className="form-inline-row" style={{ marginBottom: 12 }}>
              <button type="button" className="btn-game btn-quiet btn-sm" onClick={handleDownloadBackup}>
                <Download size={15} strokeWidth={2.2} aria-hidden="true" />
                Exportar backup
              </button>
            </div>
            <textarea
              className="game-textarea"
              rows={3}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Cole o JSON do backup aqui"
              aria-label="JSON do backup"
            />
            <button
              type="button"
              className="btn-game btn-quiet btn-sm"
              style={{ marginTop: 8 }}
              disabled={!importText.trim()}
              onClick={async () => {
                const ok = await importProgressJson(importText);
                if (ok) setImportText('');
              }}
            >
              <Upload size={15} strokeWidth={2.2} aria-hidden="true" />
              Importar backup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
