import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useGame } from '../context/GameContext';

const PRESETS = [
  { label: '20 / 100%', qty: 20, pct: 100 },
  { label: '10 / 90%', qty: 10, pct: 90 },
  { label: '15 / 85%', qty: 15, pct: 85 },
  { label: '5 / 80%', qty: 5, pct: 80 },
];

export const GoalModal: React.FC = () => {
  const { goalModalOpen, setGoalModalOpen, profile, updateGoal } = useGame();
  const [qty, setQty] = useState(profile.goalQty);
  const [pct, setPct] = useState(profile.goalPct);

  useEffect(() => {
    setQty(profile.goalQty);
    setPct(profile.goalPct);
  }, [profile.goalQty, profile.goalPct, goalModalOpen]);

  if (!goalModalOpen) return null;

  const handleSave = async () => {
    await updateGoal(qty, pct);
    setGoalModalOpen(false);
  };

  return (
    <div className="modal-backdrop" onClick={() => setGoalModalOpen(false)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="goal-modal-title">
        <div className="modal-header-row">
          <h3 id="goal-modal-title" className="section-title">
            Meta de domínio
          </h3>
          <button
            type="button"
            className="btn-game btn-quiet btn-sm"
            onClick={() => setGoalModalOpen(false)}
            aria-label="Fechar janela"
          >
            <X size={16} strokeWidth={1.85} aria-hidden="true" />
          </button>
        </div>

        <div className="filter-row" style={{ marginBottom: 16 }}>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className={`chip-toggle ${qty === p.qty && pct === p.pct ? 'active' : ''}`}
              onClick={() => {
                setQty(p.qty);
                setPct(p.pct);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          <label className="field-label">
            Questões mínimas
            <input
              type="number"
              min={1}
              max={200}
              className="game-input"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
          </label>
          <label className="field-label">
            Acerto mínimo (%)
            <input
              type="number"
              min={10}
              max={100}
              className="game-input"
              value={pct}
              onChange={(e) => setPct(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="modal-footer-row">
          <button type="button" className="btn-game btn-quiet" onClick={() => setGoalModalOpen(false)}>
            Cancelar
          </button>
          <button type="button" className="btn-game btn-green" onClick={handleSave}>
            Salvar meta
          </button>
        </div>
      </div>
    </div>
  );
};
