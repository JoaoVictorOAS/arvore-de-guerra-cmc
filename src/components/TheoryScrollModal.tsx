import React from 'react';
import { X, BookOpen, Sparkles, AlertTriangle } from 'lucide-react';
import type { EditalNode } from '../types';

interface Props {
  node: EditalNode | null;
  onClose: () => void;
  onStartArena: (leafId: string) => void;
}

export const TheoryScrollModal: React.FC<Props> = ({ node, onClose, onStartArena }) => {
  if (!node || !node.theoryScroll) return null;
  const scroll = node.theoryScroll;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
          <div>
            <span className="node-status-pill dispensed" style={{ marginBottom: 6 }}>
              <BookOpen size={13} /> Pergaminho de Teoria • 40 min
            </span>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', color: '#4f2c12', fontSize: '1.35rem' }}>
              {node.title}
            </h3>
            {node.editalRef && (
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#8b5a2b', marginTop: 2 }}>
                {node.editalRef}
              </div>
            )}
          </div>
          <button type="button" className="btn-game btn-wood btn-sm" onClick={onClose} aria-label="Fechar">
            <X size={16} />
          </button>
        </div>

        <div style={{ background: '#fff', border: '2.5px solid #e7e0d2', borderRadius: 16, padding: 14, marginBottom: 12 }}>
          <p style={{ margin: 0, fontWeight: 700, color: '#374151', lineHeight: 1.5 }}>{scroll.summary}</p>
        </div>

        <div style={{ marginBottom: 12 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#4f2c12', marginBottom: 8 }}>
            Pontos-chave para dominar:
          </div>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 7, color: '#1f2937', fontWeight: 600 }}>
            {scroll.keyPoints.map((pt, i) => (
              <li key={i} style={{ lineHeight: 1.45 }}>{pt}</li>
            ))}
          </ul>
        </div>

        {scroll.mnemonic && (
          <div style={{ background: '#dcfce7', border: '2.5px solid #16a34a', borderRadius: 16, padding: 12, marginBottom: 10, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <Sparkles size={18} color="#15803d" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ color: '#14532d' }}>Mnemônico: </strong>
              <span style={{ color: '#166534', fontWeight: 700 }}>{scroll.mnemonic}</span>
            </div>
          </div>
        )}

        {scroll.examTrap && (
          <div style={{ background: '#ffe4e6', border: '2.5px solid #e11d48', borderRadius: 16, padding: 12, marginBottom: 16, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <AlertTriangle size={18} color="#be123c" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ color: '#881337' }}>Pegadinha de prova: </strong>
              <span style={{ color: '#9f1239', fontWeight: 700 }}>{scroll.examTrap}</span>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <button type="button" className="btn-game btn-wood" onClick={onClose}>
            Fechar
          </button>
          <button
            type="button"
            className="btn-game btn-green"
            onClick={() => {
              onClose();
              onStartArena(node.id);
            }}
          >
            ⚔️ Ir para a Arena (20 min)
          </button>
        </div>
      </div>
    </div>
  );
};
