import React, { useState } from 'react';
import { CheckCircle2, Shield, Trash2 } from 'lucide-react';
import { ALL_LEAVES, NODE_MAP } from '../data/editalTree';
import { useGame } from '../context/GameContext';

export const ReviewAndErrorsView: React.FC = () => {
  const {
    profile,
    dueReviewLeaves,
    startLeaf,
    errorNotes,
    saveErrorNoteEdit,
    removeErrorNote,
  } = useGame();

  const [subTab, setSubTab] = useState<'srs' | 'errors'>('srs');
  const [errorFilter, setErrorFilter] = useState<'open' | 'all' | 'resolved'>('open');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState('');

  const masteredLeaves = ALL_LEAVES.filter((leaf) => {
    if (profile.hideDispensedIT && leaf.dispensed) return false;
    return profile.nodes[leaf.id]?.status === 'mastered';
  });

  const filteredErrors = errorNotes.filter((e) => {
    if (errorFilter === 'open') return !e.resolved;
    if (errorFilter === 'resolved') return e.resolved;
    return true;
  });

  return (
    <div className="stack-md">
      <div className="panel-card">
        <div className="panel-head-row">
          <div>
            <h2 className="section-title">Revisão e caderno de erros</h2>
            <p className="section-subtitle">
              Revisão espaçada (1, 3, 7, 15 e 30 dias) e erros salvos automaticamente.
            </p>
          </div>
          <div className="filter-row">
            <button
              type="button"
              className={`chip-toggle ${subTab === 'srs' ? 'active' : ''}`}
              onClick={() => setSubTab('srs')}
            >
              Revisão ({dueReviewLeaves.length})
            </button>
            <button
              type="button"
              className={`chip-toggle ${subTab === 'errors' ? 'active' : ''}`}
              onClick={() => setSubTab('errors')}
            >
              Erros ({errorNotes.filter((e) => !e.resolved).length})
            </button>
          </div>
        </div>
      </div>

      {subTab === 'srs' ? (
        <div className="panel-card">
          <div className="panel-head-row" style={{ marginBottom: 16 }}>
            <h3 className="card-heading" style={{ margin: 0 }}>
              Subtópicos dominados ({masteredLeaves.length})
            </h3>
            <button
              type="button"
              className="btn-game btn-quiet btn-sm"
              onClick={() => startLeaf('l-3-3-3', true)}
            >
              Revisar LGPD
            </button>
          </div>

          {masteredLeaves.length === 0 ? (
            <div className="empty-state">
              <Shield size={34} strokeWidth={2} color="#a8a29e" aria-hidden="true" />
              <p>Nenhum subtópico dominado ainda.</p>
            </div>
          ) : (
            <div className="plain-list">
              {masteredLeaves.map((leaf) => {
                const lp = profile.nodes[leaf.id];
                const isDue = dueReviewLeaves.includes(leaf.id);
                const nextDate = lp?.nextReviewAtMs
                  ? new Date(lp.nextReviewAtMs).toLocaleDateString('pt-BR')
                  : 'Hoje';
                return (
                  <div
                    key={leaf.id}
                    className={`plain-list-row clickable ${isDue ? 'due' : ''}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => startLeaf(leaf.id, true)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        startLeaf(leaf.id, true);
                      }
                    }}
                  >
                    <div>
                      <div className="node-meta-row">
                        {isDue ? (
                          <span className="node-status-pill in_progress">Revisar agora</span>
                        ) : (
                          <span className="muted-meta">Próxima: {nextDate}</span>
                        )}
                        <span className="muted-meta">Estágio {lp?.srsStage || 0}/5</span>
                      </div>
                      <div className="node-title" style={{ fontSize: 'var(--text-base)' }}>{leaf.title}</div>
                      <div className="muted-meta">
                        Acertos: {lp?.correct || 0}/{lp?.attempts || 0}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-game btn-green btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        startLeaf(leaf.id, true);
                      }}
                    >
                      Iniciar revisão
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="panel-card">
          <div className="panel-head-row" style={{ marginBottom: 16 }}>
            <h3 className="card-heading" style={{ margin: 0 }}>
              Erros salvos ({filteredErrors.length})
            </h3>
            <div className="filter-row">
              <button type="button" className={`chip-toggle ${errorFilter === 'open' ? 'active' : ''}`} onClick={() => setErrorFilter('open')}>
                Pendentes
              </button>
              <button type="button" className={`chip-toggle ${errorFilter === 'resolved' ? 'active' : ''}`} onClick={() => setErrorFilter('resolved')}>
                Superados
              </button>
              <button type="button" className={`chip-toggle ${errorFilter === 'all' ? 'active' : ''}`} onClick={() => setErrorFilter('all')}>
                Todos
              </button>
            </div>
          </div>

          {filteredErrors.length === 0 ? (
            <div className="empty-state">
              <p>Nenhum erro nesta lista.</p>
            </div>
          ) : (
            <div className="plain-list">
              {filteredErrors.map((err) => {
                const leafTitle = NODE_MAP[err.leafId]?.title || err.leafId;
                const isEditing = editingNoteId === err.id;
                return (
                  <article key={err.id} className="error-entry">
                    <div className="panel-head-row" style={{ marginBottom: 8 }}>
                      <div className="node-meta-row" style={{ marginBottom: 0 }}>
                        <span className="node-status-pill lgpd">{err.missCount}x</span>
                        <span className="muted-meta">{leafTitle}</span>
                        {err.resolved && <span className="node-status-pill mastered">Superado</span>}
                      </div>
                      <div className="toolbar-actions">
                        <button
                          type="button"
                          className="btn-game btn-quiet btn-sm"
                          onClick={() => saveErrorNoteEdit(err.id, { resolved: !err.resolved })}
                        >
                          <CheckCircle2 size={14} strokeWidth={2.2} aria-hidden="true" />
                          {err.resolved ? 'Reabrir' : 'Marcar superado'}
                        </button>
                        <button
                          type="button"
                          className="btn-game btn-quiet btn-sm"
                          onClick={() => removeErrorNote(err.id)}
                          aria-label="Excluir erro"
                        >
                          <Trash2 size={14} strokeWidth={2.2} color="#e11d48" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="error-question">{err.question}</div>
                    <div className="error-wrong">Sua resposta: {err.chosenWrong}</div>
                    <div className="error-right">Gabarito: {err.correctAnswer}</div>
                    <div className="error-explanation">{err.explanation}</div>

                    {isEditing ? (
                      <div className="stack-sm">
                        <textarea
                          className="game-textarea"
                          rows={2}
                          value={draftNote}
                          onChange={(e) => setDraftNote(e.target.value)}
                          placeholder="Escreva uma anotação para revisar depois"
                          aria-label="Anotação pessoal"
                        />
                        <div className="toolbar-actions">
                          <button
                            type="button"
                            className="btn-game btn-green btn-sm"
                            onClick={async () => {
                              await saveErrorNoteEdit(err.id, { userNote: draftNote });
                              setEditingNoteId(null);
                            }}
                          >
                            Salvar nota
                          </button>
                          <button
                            type="button"
                            className="btn-game btn-quiet btn-sm"
                            onClick={() => setEditingNoteId(null)}
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="panel-head-row" style={{ marginTop: 8 }}>
                        <span className="muted-meta">
                          {err.userNote ? `Nota: ${err.userNote}` : 'Sem anotação pessoal'}
                        </span>
                        <button
                          type="button"
                          className="btn-game btn-quiet btn-sm"
                          onClick={() => {
                            setEditingNoteId(err.id);
                            setDraftNote(err.userNote || '');
                          }}
                        >
                          {err.userNote ? 'Editar nota' : 'Adicionar nota'}
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
