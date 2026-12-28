import React, { useState } from 'react';
import { Download, KeyRound, LogOut, Upload } from 'lucide-react';
import { ACHIEVEMENTS_DEF, getLevelInfo, MASCOTS } from '../data/gamification';
import { useGame } from '../context/GameContext';

export const ProfileAchievementsView: React.FC = () => {
  const {
    user,
    profile,
    updateSettings,
    handleSignIn,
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
    pushToast('Backup JSON baixado!', 'success');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Account & Mascot */}
      <div className="panel-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
          <div>
            <h2 className="section-title">🏆 Perfil, Mascote & Conquistas</h2>
            <p className="section-subtitle">
              Patente atual: <strong>{current.badge} {current.title} (Nível {current.level})</strong> — {profile.xp} XP ({progressPct}% para o próximo nível{next ? `: ${next.minXp} XP` : ''})
            </p>
          </div>
          {user ? (
            <button type="button" className="btn-game btn-rose btn-sm" onClick={handleSignOut}>
              <LogOut size={15} /> Sair da Conta
            </button>
          ) : (
            <button type="button" className="btn-game btn-green btn-sm" onClick={handleSignIn}>
              Entrar com Google
            </button>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          <input
            type="text"
            className="game-input"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Seu apelido na Árvore de Guerra"
            style={{ maxWidth: 320 }}
          />
          <button
            type="button"
            className="btn-game btn-blue btn-sm"
            onClick={() => updateSettings({ displayName: nameInput.trim() || profile.displayName })}
          >
            Salvar Nome
          </button>
          <button type="button" className="btn-game btn-gold btn-sm" onClick={() => setGoalModalOpen(true)}>
            🎯 Meta: {profile.goalQty}q ({profile.goalPct}%)
          </button>
        </div>

        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#4f2c12', marginBottom: 8 }}>
          Escolha seu Guardião:
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
          {MASCOTS.map((m) => {
            const active = profile.mascotId === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => updateSettings({ mascotId: m.id })}
                style={{
                  background: m.bgGradient,
                  border: `3.5px solid ${active ? '#4f2c12' : m.borderColor}`,
                  borderRadius: 18,
                  padding: 12,
                  cursor: 'pointer',
                  textAlign: 'center',
                  boxShadow: active ? '0 0 0 3px #ffe26a, 0 5px 0 rgba(0,0,0,0.22)' : '0 4px 0 rgba(0,0,0,0.16)',
                }}
              >
                <div style={{ fontSize: 34 }}>{m.emoji}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.94rem', color: '#1f2937' }}>
                  {m.name}
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151' }}>{m.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="panel-card">
        <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-display)', color: '#4f2c12' }}>
          Medalhas Desbloqueadas ({profile.achievements.length}/{ACHIEVEMENTS_DEF.length})
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          {ACHIEVEMENTS_DEF.map((ach) => {
            const unlocked = profile.achievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                style={{
                  background: unlocked ? 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)' : '#f3f4f6',
                  border: `3px solid ${unlocked ? '#d97706' : '#cbd5e1'}`,
                  borderRadius: 18,
                  padding: 14,
                  opacity: unlocked ? 1 : 0.68,
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 30 }}>{ach.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#1f2937' }}>
                    {ach.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#4b5563' }}>{ach.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Preferences, Optional Gemini Key & Backup */}
      <div className="panel-card">
        <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-display)', color: '#4f2c12' }}>
          ⚙️ Preferências, Questões Inéditas & Backup
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, color: '#374151', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={profile.hideDispensedIT}
              onChange={(e) => updateSettings({ hideDispensedIT: e.target.checked })}
            />
            Ocultar tópicos dispensados de Informática (mantendo apenas a LGPD visível para revisão)
          </label>

          <div style={{ background: '#fff', border: '2.5px solid #e7e0d2', borderRadius: 16, padding: 14 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#4f2c12', marginBottom: 4 }}>
              <KeyRound size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Chave Gemini opcional (apenas na memória desta sessão)
            </div>
            <p style={{ margin: '0 0 8px', fontSize: '0.82rem', color: '#57534e', fontWeight: 600 }}>
              O banco offline já traz +180 questões prontas. Se quiser gerar ainda mais questões inéditas na Arena, informe sua chave aqui. Ela não é enviada para o servidor.
            </p>
            <input
              type="password"
              className="game-input"
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              placeholder="Cole sua chave Gemini (opcional)"
            />
          </div>

          <div style={{ background: '#fff', border: '2.5px solid #e7e0d2', borderRadius: 16, padding: 14 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#4f2c12', marginBottom: 8 }}>
              Exportar / Importar Backup (compatível com o protótipo anterior)
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
              <button type="button" className="btn-game btn-gold btn-sm" onClick={handleDownloadBackup}>
                <Download size={15} /> Baixar Backup JSON
              </button>
            </div>
            <textarea
              className="game-textarea"
              rows={3}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Cole aqui o JSON exportado para restaurar ou migrar seu progresso antigo..."
            />
            <button
              type="button"
              className="btn-game btn-blue btn-sm"
              style={{ marginTop: 8 }}
              disabled={!importText.trim()}
              onClick={async () => {
                const ok = await importProgressJson(importText);
                if (ok) setImportText('');
              }}
            >
              <Upload size={15} /> Importar para minha conta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
