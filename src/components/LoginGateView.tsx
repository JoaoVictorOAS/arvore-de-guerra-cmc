import React, { useState } from 'react';
import { ShieldCheck, ExternalLink, Lock } from 'lucide-react';
import { useGame } from '../context/GameContext';

export const LoginGateView: React.FC = () => {
  const {
    handleSignIn,
    authBannerError,
    embeddedPreview,
    pendingInviteCode,
  } = useGame();

  const [signingIn, setSigningIn] = useState(false);

  const onEnterClick = async () => {
    if (signingIn) return;
    setSigningIn(true);
    try {
      await handleSignIn();
    } finally {
      setSigningIn(false);
    }
  };

  const standaloneHref = typeof window !== 'undefined' ? window.location.href : '#';

  return (
    <main className="login-gate-wrap">
      <div className="login-gate-card">
        <div className="login-banner">
          <img
            src="/assets/floating_islands_banner.jpg"
            alt="Ilhas Flutuantes da Árvore de Guerra"
            className="login-banner-img"
          />
          <div className="login-banner-scrim" />
          <div className="login-mascot-ring">
            <img src="/assets/dragon_mascot.jpg" alt="Dragão Esmeralda Guardião" />
          </div>
        </div>

        <div className="login-body">
          <div className="hero-kicker" style={{ marginBottom: 10 }}>
            <Lock size={13} /> Acesso Exclusivo com Conta Google
          </div>

          <h1 className="login-title">Árvore de Guerra</h1>
          <p className="login-subtitle">
            Técnico Legislativo • Câmara Municipal de Cuiabá (MT)
          </p>

          {pendingInviteCode && (
            <div className="login-invite-pill">
              ⚔️ Convite de Aliança detectado: <strong>{pendingInviteCode}</strong>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, marginTop: 2 }}>
                Entre com sua conta Google para aceitar o desafio e comparar suas árvores!
              </div>
            </div>
          )}

          <p className="login-copy">
            Para começar sua jornada, salvar seu progresso na nuvem, desbloquear conquistas e comparar sua árvore com amigos, entre com sua conta Google.
          </p>

          <div className="login-highlights">
            <div className="login-highlight-item">
              <span>🏝️</span>
              <div>
                <strong>4 Ilhas do Edital</strong>
                <small>49 subtópicos livres</small>
              </div>
            </div>
            <div className="login-highlight-item">
              <span>⏱️</span>
              <div>
                <strong>Ciclo 40/20</strong>
                <small>Fase 1 & Fase 2</small>
              </div>
            </div>
            <div className="login-highlight-item">
              <span>📚</span>
              <div>
                <strong>180+ Questões</strong>
                <small>Offline + Caderno</small>
              </div>
            </div>
            <div className="login-highlight-item">
              <span>⚔️</span>
              <div>
                <strong>Alianças</strong>
                <small>Duelo lado a lado</small>
              </div>
            </div>
          </div>

          {authBannerError && (
            <div className="login-error-box" role="alert">
              {authBannerError}
            </div>
          )}

          <div className="login-actions">
            <button
              type="button"
              className="btn-game btn-green login-cta-btn"
              disabled={signingIn}
              onClick={onEnterClick}
            >
              <ShieldCheck size={20} />
              {signingIn ? 'Conectando...' : 'Entrar com Google para Começar'}
            </button>

            {(embeddedPreview || authBannerError) && (
              <a
                href={standaloneHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-game btn-blue btn-sm"
              >
                <ExternalLink size={15} /> Abrir no navegador para entrar
              </a>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
