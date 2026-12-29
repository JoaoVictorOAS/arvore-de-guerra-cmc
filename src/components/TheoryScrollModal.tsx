import React from 'react';
import { AlertTriangle, Lightbulb, X } from 'lucide-react';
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
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="scroll-modal-title">
        <div className="modal-header-row">
          <div>
            <h3 id="scroll-modal-title" className="section-title">
              {node.title}
            </h3>
            {node.editalRef && (
              <div className="muted-meta">{node.editalRef}</div>
            )}
          </div>
          <button type="button" className="btn-game btn-quiet btn-sm" onClick={onClose} aria-label="Fechar pergaminho">
            <X size={16} strokeWidth={1.85} aria-hidden="true" />
          </button>
        </div>

        <p className="scroll-summary">{scroll.summary}</p>

        <div className="scroll-block">
          <div className="scroll-block-title">Pontos-chave</div>
          <ul className="scroll-points">
            {scroll.keyPoints.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>

        {scroll.mnemonic && (
          <div className="scroll-callout good">
            <Lightbulb size={17} strokeWidth={1.85} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Mnemônico: </strong>
              <span>{scroll.mnemonic}</span>
            </div>
          </div>
        )}

        {scroll.examTrap && (
          <div className="scroll-callout warn">
            <AlertTriangle size={17} strokeWidth={1.85} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Pegadinha de prova: </strong>
              <span>{scroll.examTrap}</span>
            </div>
          </div>
        )}

        <div className="modal-footer-row">
          <button type="button" className="btn-game btn-quiet" onClick={onClose}>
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
            Abrir arena
          </button>
        </div>
      </div>
    </div>
  );
};
