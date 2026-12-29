import React, { useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Globe,
  Home,
  Scale,
  ScrollText,
  Swords,
} from 'lucide-react';
import { getPathToNode, NODE_MAP, PARENT_MAP, SKILL_TREE } from '../data/editalTree';
import { TOTAL_LOCAL_QUESTIONS } from '../data/questions';
import { useGame } from '../context/GameContext';
import type { EditalNode } from '../types';
import { TheoryScrollModal } from './TheoryScrollModal';
import { ArenaView } from './ArenaView';

function BranchIcon({ branchId, size = 24 }: { branchId: string; size?: number }) {
  switch (branchId) {
    case 'b-especificos':
      return <Scale size={size} strokeWidth={2.2} aria-hidden="true" />;
    case 'b-legislacao':
      return <ScrollText size={size} strokeWidth={2.2} aria-hidden="true" />;
    case 'b-basicos':
      return <BookOpen size={size} strokeWidth={2.2} aria-hidden="true" />;
    case 'b-gerais':
      return <Globe size={size} strokeWidth={2.2} aria-hidden="true" />;
    default:
      return <Home size={size} strokeWidth={2.2} aria-hidden="true" />;
  }
}

export const IslandMapView: React.FC = () => {
  const {
    profile,
    currentNodeId,
    setCurrentNodeId,
    startLeaf,
    getNodeStats,
    updateSettings,
    cloudBankTotal,
  } = useGame();

  const [scrollNode, setScrollNode] = useState<EditalNode | null>(null);

  const currentNode = NODE_MAP[currentNodeId] || SKILL_TREE;
  const isLeaf = !currentNode.children || currentNode.children.length === 0;
  const path = getPathToNode(currentNode.id);
  const parentId = PARENT_MAP[currentNode.id];
  const rootStats = getNodeStats('root');
  const totalBankQuestions = TOTAL_LOCAL_QUESTIONS + cloudBankTotal;

  const navBar = (
    <div className="breadcrumb-bar">
      <nav className="breadcrumb-list" aria-label="Caminho na árvore">
        {path.map((p, idx) => (
          <React.Fragment key={p.id}>
            {idx > 0 && <ChevronRight size={15} strokeWidth={2.2} color="#a66734" aria-hidden="true" />}
            <button
              type="button"
              className={`crumb-btn ${idx === path.length - 1 ? 'current' : ''}`}
              disabled={idx === path.length - 1}
              onClick={() => setCurrentNodeId(p.id)}
            >
              {p.title}
            </button>
          </React.Fragment>
        ))}
      </nav>
      <div className="breadcrumb-actions">
        {parentId && parentId !== 'root' && (
          <button
            type="button"
            className="btn-game btn-quiet btn-sm"
            onClick={() => setCurrentNodeId(parentId)}
          >
            <ArrowUp size={15} strokeWidth={2.2} aria-hidden="true" />
            Voltar um degrau
          </button>
        )}
        <button
          type="button"
          className="btn-game btn-quiet btn-sm"
          onClick={() => setCurrentNodeId('root')}
        >
          <Home size={15} strokeWidth={2.2} aria-hidden="true" />
          Menu inicial
        </button>
      </div>
    </div>
  );

  if (isLeaf && currentNode.id !== 'root') {
    return (
      <div>
        {navBar}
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

  if (currentNode.id === 'root') {
    return (
      <div>
        <section className="hero-banner">
          <img
            src="/assets/floating_islands_banner.jpg"
            alt="Ilhas flutuantes do edital"
            className="hero-banner-img"
          />
          <div className="hero-banner-scrim" />
          <div className="hero-banner-content">
            <div>
              <h2 className="hero-heading">Ilhas do Edital</h2>
              <p className="hero-desc">
                Câmara Municipal de Cuiabá, Técnico Legislativo. {totalBankQuestions.toLocaleString('pt-BR')} questões disponíveis no banco.
              </p>
              <div className="hero-progress-row">
                <div style={{ minWidth: 220 }}>
                  <div className="hero-progress-label">
                    {rootStats.mastered} de {rootStats.total} dominados ({rootStats.pct}%)
                  </div>
                  <div className="progress-track" style={{ borderColor: 'rgba(255,255,255,0.65)' }}>
                    <div className="progress-fill gold" style={{ width: `${rootStats.pct}%` }} />
                  </div>
                </div>
                <button
                  type="button"
                  className={`chip-toggle ${profile.hideDispensedIT ? 'active' : ''}`}
                  onClick={() => updateSettings({ hideDispensedIT: !profile.hideDispensedIT })}
                >
                  {profile.hideDispensedIT ? 'Informática oculta (LGPD ativa)' : 'Mostrar apenas LGPD em Informática'}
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
                  <div className="island-icon-bubble">
                    <BranchIcon branchId={branch.id} size={26} />
                  </div>
                  {branch.phase === 'fase2' && (
                    <span className="phase-badge f2">Fase 2</span>
                  )}
                </div>
                <div>
                  <div className="island-name">{branch.islandName}</div>
                  <h3 className="island-title">{branch.title}</h3>
                </div>
                <p className="island-desc">{branch.subtitle}</p>
                <div style={{ marginTop: 'auto', width: '100%' }}>
                  <div className="island-stats-line">
                    <span>{st.mastered}/{st.total} dominados</span>
                    <span>Acerto {st.accuracy}%</span>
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
      </div>
    );
  }

  const nodeStats = getNodeStats(currentNode.id);

  return (
    <div>
      {navBar}

      <div className="panel-card" style={{ marginBottom: 16 }}>
        <div className="panel-head-row">
          <div>
            <h2 className="section-title">
              <BranchIcon branchId={currentNode.id} size={22} />
              <span>
                {currentNode.islandName ? `${currentNode.islandName}: ` : ''}
                {currentNode.title}
              </span>
            </h2>
            {currentNode.subtitle && <p className="section-subtitle">{currentNode.subtitle}</p>}
          </div>

          <div className="inline-stats">
            <div className="stat-inline">
              <strong>{nodeStats.pct}%</strong>
              <span>domínio</span>
            </div>
            <div className="stat-inline">
              <strong>{nodeStats.accuracy}%</strong>
              <span>acertos</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tree-branch-list">
        {visibleChildren.map((child) => {
          const childIsLeaf = !child.children || child.children.length === 0;
          const st = getNodeStats(child.id);
          const leafData = profile.nodes[child.id];

          const openChild = () => {
            if (childIsLeaf) {
              startLeaf(child.id, false);
            } else {
              setCurrentNodeId(child.id);
            }
          };

          const hasExceptionBadge =
            st.status === 'mastered' ||
            st.status === 'in_progress' ||
            Boolean(child.optionalReview) ||
            Boolean(child.dispensed);

          return (
            <div
              key={child.id}
              className={`node-card clickable ${st.status}`}
              role="button"
              tabIndex={0}
              onClick={openChild}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openChild();
                }
              }}
            >
              <div style={{ flex: 1, minWidth: 220 }}>
                {(hasExceptionBadge || child.editalRef) && (
                  <div className="node-meta-row">
                    {st.status === 'mastered' && (
                      <span className="node-status-pill mastered">
                        <CheckCircle2 size={13} strokeWidth={2.4} aria-hidden="true" />
                        Dominado
                      </span>
                    )}
                    {st.status === 'in_progress' && (
                      <span className="node-status-pill in_progress">Em andamento</span>
                    )}
                    {child.optionalReview && (
                      <span className="node-status-pill lgpd">LGPD</span>
                    )}
                    {child.dispensed && (
                      <span className="node-status-pill neutral">Dispensado</span>
                    )}
                    {child.editalRef && (
                      <span className="muted-meta">{child.editalRef}</span>
                    )}
                  </div>
                )}

                <h3 className="node-title">{child.title}</h3>

                {childIsLeaf ? (
                  <div className="node-subline">
                    Respondidas: {leafData?.attempts || 0}/{profile.goalQty}, acertos: {leafData?.correct || 0} ({st.accuracy}%)
                  </div>
                ) : (
                  <div style={{ maxWidth: 320, marginTop: 8 }}>
                    <div className="island-stats-line">
                      <span>{st.mastered}/{st.total} dominados</span>
                      <span>{st.pct}%</span>
                    </div>
                    <div className="progress-track" style={{ height: 10 }}>
                      <div className="progress-fill" style={{ width: `${st.pct}%` }} />
                    </div>
                  </div>
                )}
              </div>

              <div className="node-actions">
                {childIsLeaf ? (
                  <>
                    {child.theoryScroll && (
                      <button
                        type="button"
                        className="btn-game btn-quiet btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setScrollNode(child);
                        }}
                      >
                        <BookOpen size={15} strokeWidth={2.2} aria-hidden="true" />
                        Teoria
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn-game btn-green btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        startLeaf(child.id, false);
                      }}
                    >
                      <Swords size={15} strokeWidth={2.2} aria-hidden="true" />
                      Arena
                    </button>
                  </>
                ) : (
                  <span className="node-open-hint" aria-hidden="true">
                    Explorar
                    <ChevronRight size={16} strokeWidth={2.2} />
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <TheoryScrollModal
        node={scrollNode}
        onClose={() => setScrollNode(null)}
        onStartArena={(id) => startLeaf(id, false)}
      />
    </div>
  );
};
