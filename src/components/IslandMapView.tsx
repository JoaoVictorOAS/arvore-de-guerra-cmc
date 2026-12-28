import React, { useState } from 'react';
import { ArrowUp, BookOpen, CheckCircle2, ChevronRight, Swords } from 'lucide-react';
import { getPathToNode, NODE_MAP, PARENT_MAP, SKILL_TREE } from '../data/editalTree';
import { useGame } from '../context/GameContext';
import type { EditalNode } from '../types';
import { TheoryScrollModal } from './TheoryScrollModal';
import { ArenaView } from './ArenaView';

export const IslandMapView: React.FC = () => {
  const {
    profile,
    currentNodeId,
    setCurrentNodeId,
    startLeaf,
    getNodeStats,
    updateSettings,
    user,
    handleSignIn,
    authBannerError,
    embeddedPreview,
  } = useGame();

  const [scrollNode, setScrollNode] = useState<EditalNode | null>(null);

  const currentNode = NODE_MAP[currentNodeId] || SKILL_TREE;
  const isLeaf = !currentNode.children || currentNode.children.length === 0;
  const path = getPathToNode(currentNode.id);
  const parentId = PARENT_MAP[currentNode.id];
  const rootStats = getNodeStats('root');

  if (isLeaf && currentNode.id !== 'root') {
    return (
      <div>
        <div className="breadcrumb-bar">
          <div className="breadcrumb-list">
            {path.map((p, idx) => (
              <React.Fragment key={p.id}>
                {idx > 0 && <ChevronRight size={15} color="#a66734" />}
                <button
                  type="button"
                  className={`crumb-btn ${idx === path.length - 1 ? 'current' : ''}`}
                  onClick={() => idx < path.length - 1 && setCurrentNodeId(p.id)}
                >
                  {p.icon ? `${p.icon} ` : ''}
                  {p.title}
                </button>
              </React.Fragment>
            ))}
          </div>
          {parentId && (
            <button
              type="button"
              className="btn-game btn-wood btn-sm"
              onClick={() => setCurrentNodeId(parentId)}
            >
              <ArrowUp size={15} /> Voltar um degrau
            </button>
          )}
        </div>
        <ArenaView leaf={currentNode} onOpenTheory={() => setScrollNode(currentNode)} />
        <TheoryScrollModal
          node={scrollNode}
          onClose={() => setScrollNode(null)}
          onStartArena={(id) => startLeaf(id, false)}
        />
      </div>
    );
  }

  const visibleChildren = (currentNode.children || []).filter((child) => {
    if (profile.hideDispensedIT && child.dispensed) return false;
    return true;
  });

  return (
    <div>
      {!user && (
        <div className="auth-banner">
          <div>
            <strong style={{ color: '#78350f', fontFamily: 'var(--font-display)', fontSize: '1rem' }}>
              💾 Explore livremente as 4 Ilhas!
            </strong>
            <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#92400e' }}>
              Ao responder questões ou salvar sua meta, entre com sua conta Google para guardar seu progresso e desafiar amigos.
            </div>
            {authBannerError && (
              <div style={{ marginTop: 4, fontSize: '0.82rem', color: '#be123c', fontWeight: 800 }}>
                {authBannerError}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn-game btn-green btn-sm" onClick={handleSignIn}>
              Entrar com Google
            </button>
            {embeddedPreview && typeof window !== 'undefined' && (
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-game btn-blue btn-sm"
              >
                Abrir em nova aba
              </a>
            )}
          </div>
        </div>
      )}

      {/* ROOT: Floating Islands Hero + 4 Island Cards */}
      {currentNode.id === 'root' ? (
        <>
          <section className="hero-banner">
            <img
              src="/assets/floating_islands_banner.jpg"
              alt="Ilhas flutuantes do conhecimento"
              className="hero-banner-img"
            />
            <div className="hero-banner-scrim" />
            <div className="hero-banner-content">
              <div>
                <div className="hero-kicker">
                  🏛️ Câmara Municipal de Cuiabá • Técnico Legislativo
                </div>
                <h2 className="hero-heading">Conquiste as Ilhas do Edital!</h2>
                <p className="hero-desc">
                  Navegação 100% livre sem travas. Escolha qualquer ilha, estude o Pergaminho de Teoria (40 min) e domine cada subtópico na Arena de Questões (20 min).
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
                  <div style={{ minWidth: 220 }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, marginBottom: 4, color: '#fef3c7' }}>
                      Progresso Geral: {rootStats.mastered}/{rootStats.total} folhas ({rootStats.pct}%)
                    </div>
                    <div className="progress-track" style={{ borderColor: '#fff' }}>
                      <div className="progress-fill gold" style={{ width: `${rootStats.pct}%` }} />
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`chip-toggle ${profile.hideDispensedIT ? 'active' : ''}`}
                    onClick={() => updateSettings({ hideDispensedIT: !profile.hideDispensedIT })}
                  >
                    {profile.hideDispensedIT ? '✅ Informática oculta (LGPD ativa)' : '👁️ Mostrando Informática completa'}
                  </button>
                </div>
              </div>
              <div className="hero-mascot-float">
                <img src="/assets/dragon_mascot.jpg" alt="Mascote Dragão Esmeralda" />
              </div>
            </div>
          </section>

          <div className="islands-grid">
            {(SKILL_TREE.children || []).map((branch) => {
              const st = getNodeStats(branch.id);
              return (
                <button
                  key={branch.id}
                  type="button"
                  className="island-card"
                  style={
                    {
                      '--island-color': branch.islandColor || '#22c55e',
                      '--island-edge': branch.islandEdge || '#15803d',
                    } as React.CSSProperties
                  }
                  onClick={() => setCurrentNodeId(branch.id)}
                >
                  <div className="island-card-top">
                    <div className="island-icon-bubble">{branch.icon}</div>
                    <span className={`phase-badge ${branch.phase === 'fase2' ? 'f2' : 'f1'}`}>
                      {branch.phase === 'fase2' ? 'Fase 2' : 'Fase 1'}
                    </span>
                  </div>
                  <div>
                    <div className="island-name">{branch.islandName}</div>
                    <h3 className="island-title">{branch.title}</h3>
                  </div>
                  <p className="island-desc">{branch.subtitle}</p>
                  <div style={{ marginTop: 'auto', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 800, color: '#44403c', marginBottom: 4 }}>
                      <span>{st.mastered}/{st.total} dominados</span>
                      <span>{st.pct}% • Acerto {st.accuracy}%</span>
                    </div>
                    <div className="progress-track">
                      <div
                        className={`progress-fill ${branch.phase === 'fase2' ? 'gold' : branch.id === 'b-especificos' ? 'blue' : ''}`}
                        style={{ width: `${st.pct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        /* BRANCH OR TOPIC VIEW */
        <>
          <div className="breadcrumb-bar">
            <div className="breadcrumb-list">
              {path.map((p, idx) => (
                <React.Fragment key={p.id}>
                  {idx > 0 && <ChevronRight size={15} color="#a66734" />}
                  <button
                    type="button"
                    className={`crumb-btn ${idx === path.length - 1 ? 'current' : ''}`}
                    onClick={() => idx < path.length - 1 && setCurrentNodeId(p.id)}
                  >
                    {p.icon ? `${p.icon} ` : ''}
                    {p.title}
                  </button>
                </React.Fragment>
              ))}
            </div>
            {parentId && (
              <button
                type="button"
                className="btn-game btn-wood btn-sm"
                onClick={() => setCurrentNodeId(parentId)}
              >
                <ArrowUp size={15} /> Voltar um degrau
              </button>
            )}
          </div>

          <div className="panel-card" style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                  <span className={`phase-badge ${currentNode.phase === 'fase2' ? 'f2' : 'f1'}`}>
                    {currentNode.phase === 'fase2' ? 'Fase 2' : 'Fase 1'}
                  </span>
                  {currentNode.editalRef && (
                    <span className="node-status-pill not_started">{currentNode.editalRef}</span>
                  )}
                </div>
                <h2 className="section-title">
                  {currentNode.icon} {currentNode.islandName ? `${currentNode.islandName}: ` : ''}
                  {currentNode.title}
                </h2>
                {currentNode.subtitle && <p className="section-subtitle">{currentNode.subtitle}</p>}
              </div>

              <div className="stats-mini-grid" style={{ minWidth: 250 }}>
                <div className="stat-pill-box">
                  <div className="stat-pill-val">{getNodeStats(currentNode.id).pct}%</div>
                  <div className="stat-pill-lbl">Domínio</div>
                </div>
                <div className="stat-pill-box">
                  <div className="stat-pill-val">{getNodeStats(currentNode.id).accuracy}%</div>
                  <div className="stat-pill-lbl">Acertos</div>
                </div>
              </div>
            </div>
          </div>

          <div className="tree-branch-list">
            {visibleChildren.map((child) => {
              const childIsLeaf = !child.children || child.children.length === 0;
              const st = getNodeStats(child.id);
              const leafData = profile.nodes[child.id];

              return (
                <div
                  key={child.id}
                  className={`node-card ${st.status}`}
                >
                  <div style={{ flex: 1, minWidth: 220 }}>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginBottom: 4 }}>
                      <span className={`node-status-pill ${st.status}`}>
                        {st.status === 'mastered' && <CheckCircle2 size={13} />}
                        {st.status === 'mastered'
                          ? 'Dominado'
                          : st.status === 'in_progress'
                            ? 'Em andamento'
                            : 'Não iniciado'}
                      </span>
                      {child.editalRef && (
                        <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#78716c' }}>
                          {child.editalRef}
                        </span>
                      )}
                      {child.optionalReview && (
                        <span className="node-status-pill lgpd">LGPD • Revisão ativa</span>
                      )}
                      {child.dispensed && (
                        <span className="node-status-pill dispensed">Dispensado</span>
                      )}
                    </div>
                    <h3 style={{ margin: '2px 0 4px', fontFamily: 'var(--font-display)', fontSize: '1.12rem', color: '#292524' }}>
                      {child.title}
                    </h3>
                    {childIsLeaf ? (
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#57534e' }}>
                        Respondidas: {leafData?.attempts || 0}/{profile.goalQty} • Acertos: {leafData?.correct || 0} ({st.accuracy}%)
                      </div>
                    ) : (
                      <div style={{ maxWidth: 320, marginTop: 6 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 800, color: '#57534e', marginBottom: 3 }}>
                          <span>{st.mastered}/{st.total} subtópicos dominados</span>
                          <span>{st.pct}%</span>
                        </div>
                        <div className="progress-track" style={{ height: 10 }}>
                          <div className="progress-fill" style={{ width: `${st.pct}%` }} />
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {childIsLeaf ? (
                      <>
                        {child.theoryScroll && (
                          <button
                            type="button"
                            className="btn-game btn-blue btn-sm"
                            onClick={() => setScrollNode(child)}
                          >
                            <BookOpen size={15} /> Teoria
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn-game btn-green btn-sm"
                          onClick={() => startLeaf(child.id, false)}
                        >
                          <Swords size={15} /> Arena
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="btn-game btn-gold btn-sm"
                        onClick={() => setCurrentNodeId(child.id)}
                      >
                        Explorar <ChevronRight size={16} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <TheoryScrollModal
        node={scrollNode}
        onClose={() => setScrollNode(null)}
        onStartArena={(id) => startLeaf(id, false)}
      />
    </div>
  );
};
