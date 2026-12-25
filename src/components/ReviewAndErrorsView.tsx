import React, { useState } from 'react';
import { CheckCircle2, Shield, Trash2, BookMarked } from 'lucide-react';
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="panel-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h2 className="section-title">🛡️ Fila de Revisão (SRS) & Caderno de Erros</h2>
            <p className="section-subtitle">
              Revisão espaçada automática (1 → 3 → 7 → 15 → 30 dias) e captura automática de cada erro da Arena.
            </p>
          </div>
          <div className="filter-row">
            <button
              type="button"
              className={`chip-toggle ${subTab === 'srs' ? 'active' : ''}`}
              onClick={() => setSubTab('srs')}
            >
              🛡️ Revisão ({dueReviewLeaves.length} pendentes)
            </button>
            <button
              type="button"
              className={`chip-toggle ${subTab === 'errors' ? 'active' : ''}`}
              onClick={() => setSubTab('errors')}
            >
              📕 Caderno de Erros ({errorNotes.filter((e) => !e.resolved).length})
            </button>
          </div>
        </div>
      </div>

      {subTab === 'srs' ? (
        <div className="panel-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', color: '#4f2c12' }}>
              Subtópicos Dominados ({masteredLeaves.length})
            </h3>
            <button
              type="button"
              className="btn-game btn-blue btn-sm"
              onClick={() => startLeaf('l-3-3-3', true)}
            >
              🔒 Treinar LGPD (Opcional)
            </button>
          </div>

          {masteredLeaves.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 24, color: '#78716c', fontWeight: 700 }}>
              <Shield size={40} color="#a8a29e" />
              <p>Nenhum subtópico dominado ainda. Volte às Ilhas, bata sua meta na Arena e ele aparecerá aqui com agendamento automático de revisão!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {masteredLeaves.map((leaf) => {
                const lp = profile.nodes[leaf.id];
                const isDue = dueReviewLeaves.includes(leaf.id);
                const nextDate = lp?.nextReviewAtMs
                  ? new Date(lp.nextReviewAtMs).toLocaleDateString('pt-BR')
                  : 'Hoje';
                return (
                  <div key={leaf.id} className={`node-card ${isDue ? 'in_progress' : 'mastered'}`}>
                    <div>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                        <span className={`node-status-pill ${isDue ? 'in_progress' : 'mastered'}`}>
                          {isDue ? '⏰ Revisar agora' : `Próxima: ${nextDate}`}
                        </span>
                        <span className="node-status-pill not_started">
                          Estágio SRS {lp?.srsStage || 0}/5
                        </span>
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: '#292524' }}>
                        {leaf.title}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#57534e', fontWeight: 700 }}>
                        {leaf.editalRef} • Acertos totais: {lp?.correct || 0}/{lp?.attempts || 0}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-game btn-green btn-sm"
                      onClick={() => startLeaf(leaf.id, true)}
                    >
                      Treino Rápido →
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="panel-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', color: '#4f2c12' }}>
              <BookMarked size={20} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Erros Salvos ({filteredErrors.length})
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
            <p style={{ color: '#78716c', fontWeight: 700, textAlign: 'center', padding: 20 }}>
              Nenhum erro nesta lista. Continue treinando na Arena — qualquer erro será guardado aqui automaticamente para você revisar no domingo!
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {filteredErrors.map((err) => {
                const leafTitle = NODE_MAP[err.leafId]?.title || err.leafId;
                const isEditing = editingNoteId === err.id;
                return (
                  <div
                    key={err.id}
                    style={{
                      background: '#fff',
                      border: `3px solid ${err.resolved ? '#86efac' : '#fda4af'}`,
                      borderRadius: 18,
                      padding: 16,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <span className="node-status-pill lgpd">Erros: {err.missCount}x</span>
                        <span className="node-status-pill dispensed">{leafTitle}</span>
                        {err.resolved && <span className="node-status-pill mastered">Superado</span>}
                      </div>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className="btn-game btn-green btn-sm"
                          onClick={() => saveErrorNoteEdit(err.id, { resolved: !err.resolved })}
                        >
                          <CheckCircle2 size={14} /> {err.resolved ? 'Reabrir' : 'Marcar Superado'}
                        </button>
                        <button
                          type="button"
                          className="btn-game btn-rose btn-sm"
                          onClick={() => removeErrorNote(err.id)}
                          aria-label="Excluir erro"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <div style={{ fontWeight: 800, color: '#1f2937', marginBottom: 8 }}>{err.question}</div>
                    <div style={{ fontSize: '0.88rem', color: '#be123c', fontWeight: 700, marginBottom: 3 }}>
                      ✗ Sua última resposta: {err.chosenWrong}
                    </div>
                    <div style={{ fontSize: '0.88rem', color: '#15803d', fontWeight: 700, marginBottom: 6 }}>
                      ✓ Gabarito correto: {err.correctAnswer}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#57534e', background: '#fffbeb', padding: '8px 12px', borderRadius: 12, marginBottom: 10 }}>
                      {err.explanation}
                    </div>

                    {isEditing ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <textarea
                          className="game-textarea"
                          rows={2}
                          value={draftNote}
                          onChange={(e) => setDraftNote(e.target.value)}
                          placeholder="Escreva seu macete ou por que você caiu na pegadinha..."
                        />
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            type="button"
                            className="btn-game btn-blue btn-sm"
                            onClick={async () => {
                              await saveErrorNoteEdit(err.id, { userNote: draftNote });
                              setEditingNoteId(null);
                            }}
                          >
                            Salvar Nota
                          </button>
                          <button
                            type="button"
                            className="btn-game btn-wood btn-sm"
                            onClick={() => setEditingNoteId(null)}
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.84rem', color: '#78350f', fontWeight: 700 }}>
                          {err.userNote ? `📝 Minha nota: ${err.userNote}` : '📝 Sem anotação pessoal ainda.'}
                        </span>
                        <button
                          type="button"
                          className="btn-game btn-gold btn-sm"
                          onClick={() => {
                            setEditingNoteId(err.id);
                            setDraftNote(err.userNote || '');
                          }}
                        >
                          {err.userNote ? 'Editar Nota' : 'Adicionar Nota'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
