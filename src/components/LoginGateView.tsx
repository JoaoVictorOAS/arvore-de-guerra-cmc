import React, { useState } from 'react';
import { ExternalLink, LogIn } from 'lucide-react';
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
          <h1 className="login-title">Árvore de Guerra</h1>
          <p className="login-subtitle">
            Técnico Legislativo, Câmara Municipal de Cuiabá
          </p>

          {pendingInviteCode && (
            <div className="login-invite-pill">
              Convite de aliança: <strong>{pendingInviteCode}</strong>
            </div>
          )}

          <p className="login-copy">
            Entre com sua conta Google para salvar seu progresso, revisar seus erros e comparar sua árvore com amigos.
          </p>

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
              <LogIn size={17} strokeWidth={1.85} aria-hidden="true" />
              {signingIn ? 'Conectando...' : 'Entrar com Google'}
            </button>

            {(embeddedPreview || authBannerError) && (
              <a
                href={standaloneHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-game btn-quiet btn-sm"
              >
                <ExternalLink size={14} strokeWidth={1.85} aria-hidden="true" />
                Abrir no navegador
              </a>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
