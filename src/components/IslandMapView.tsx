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

const ISLAND_ART: Record<string, string> = {
  'b-especificos': '/assets/island_justica.jpg',
  'b-legislacao': '/assets/island_legislacao.jpg',
  'b-basicos': '/assets/island_sabio.jpg',
  'b-gerais': '/assets/island_pantanal.jpg',
};

function BranchIcon({ branchId, size = 20 }: { branchId: string; size?: number }) {
  switch (branchId) {
    case 'b-especificos':
      return <Scale size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'b-legislacao':
      return <ScrollText size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'b-basicos':
      return <BookOpen size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'b-gerais':
      return <Globe size={size} strokeWidth={1.85} aria-hidden="true" />;
    default:
      return <Home size={size} strokeWidth={1.85} aria-hidden="true" />;
  }
}

export const IslandMapView: React.FC = () => {
  const {
    profile,
    currentNodeId,
    setCurrentNodeId,
    startLeaf,
    getNodeStats,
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
            {idx > 0 && <ChevronRight size={14} strokeWidth={1.85} color="#8f6c43" aria-hidden="true" />}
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
            <ArrowUp size={14} strokeWidth={1.85} aria-hidden="true" />
            Voltar um degrau
          </button>
        )}
        <button
          type="button"
          className="btn-game btn-quiet btn-sm"
          onClick={() => setCurrentNodeId('root')}
        >
          <Home size={14} strokeWidth={1.85} aria-hidden="true" />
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

  const visibleChildren = currentNode.children || [];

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
                Câmara Municipal de Cuiabá, Técnico Legislativo • {totalBankQuestions.toLocaleString('pt-BR')} questões no banco
              </p>
              <div className="hero-progress-row">
                <div className="hero-progress-bar-wrap">
                  <div className="hero-progress-label">
                    {rootStats.mastered} de {rootStats.total} dominados ({rootStats.pct}%)
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill gold" style={{ width: `${rootStats.pct}%` }} />
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-mascot-frame">
              <img src="/assets/dragon_mascot.jpg" alt="Mascote Dragão Esmeralda" />
            </div>
          </div>
        </section>

        <div className="islands-grid">
          {(SKILL_TREE.children || []).map((branch) => {
            const st = getNodeStats(branch.id);
            const artSrc = ISLAND_ART[branch.id] || '/assets/floating_islands_banner.jpg';
            return (
              <button
                key={branch.id}
                type="button"
                className="island-card"
                onClick={() => setCurrentNodeId(branch.id)}
              >
                <div className="island-art-frame">
                  <img
                    src={artSrc}
                    alt={branch.islandName || branch.title}
                    className="island-art-img"
                  />
                  <div className="island-art-scrim" />
                  {branch.phase === 'fase2' && (
                    <span className="phase-badge island-phase-pos">Fase 2</span>
                  )}
                </div>

                <div className="island-card-body">
                  <div className="island-head-row">
                    <div className="island-crest-medallion">
                      <BranchIcon branchId={branch.id} size={20} />
                    </div>
                    <div>
                      <div className="island-name">{branch.islandName}</div>
                      <h3 className="island-title">{branch.title}</h3>
                    </div>
                  </div>

                  <p className="island-desc">{branch.subtitle}</p>

                  <div className="island-footer-stats">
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

      <div className="panel-card" style={{ marginBottom: 12 }}>
        <div className="panel-head-row">
          <div>
            <h2 className="section-title">
              <BranchIcon branchId={currentNode.id} size={20} />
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
            st.status === 'in_progress';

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
              <div className="node-card-body">
                {(hasExceptionBadge || child.editalRef) && (
                  <div className="node-meta-row">
                    {st.status === 'mastered' && (
                      <span className="node-status-pill mastered">
                        <CheckCircle2 size={13} strokeWidth={1.85} aria-hidden="true" />
                        Dominado
                      </span>
                    )}
                    {st.status === 'in_progress' && (
                      <span className="node-status-pill in_progress">Em andamento</span>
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
                  <div style={{ width: '100%', maxWidth: 320, marginTop: 8 }}>
                    <div className="island-stats-line">
                      <span>{st.mastered}/{st.total} dominados</span>
                      <span>{st.pct}%</span>
                    </div>
                    <div className="progress-track" style={{ height: 9 }}>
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
                        <BookOpen size={14} strokeWidth={1.85} aria-hidden="true" />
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
                      <Swords size={14} strokeWidth={1.85} aria-hidden="true" />
                      Arena
                    </button>
                  </>
                ) : (
                  <span className="node-open-hint" aria-hidden="true">
                    Explorar
                    <ChevronRight size={15} strokeWidth={1.85} />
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
