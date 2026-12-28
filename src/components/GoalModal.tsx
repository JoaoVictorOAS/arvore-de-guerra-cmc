import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useGame } from '../context/GameContext';

const PRESETS = [
  { label: '20/20 (100%)', qty: 20, pct: 100 },
  { label: '10/10 (90%)', qty: 10, pct: 90 },
  { label: '15 questões (85%)', qty: 15, pct: 85 },
  { label: '5 rápidas (80%)', qty: 5, pct: 80 },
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
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: '#4f2c12' }}>
            🎯 Meta de Domínio
          </h3>
          <button type="button" className="btn-game btn-wood btn-sm" onClick={() => setGoalModalOpen(false)}>
            <X size={16} />
          </button>
        </div>

        <p style={{ marginTop: 0, color: '#57534e', fontWeight: 600 }}>
          Defina quantas questões e qual aproveitamento mínimo você precisa para conquistar cada subtópico.
        </p>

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

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 18 }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontWeight: 700, color: '#4f2c12' }}>
            Qtd. mínima de questões
            <input
              type="number"
              min={1}
              max={200}
              className="game-input"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontWeight: 700, color: '#4f2c12' }}>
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

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="button" className="btn-game btn-wood" onClick={() => setGoalModalOpen(false)}>
            Cancelar
          </button>
          <button type="button" className="btn-game btn-green" onClick={handleSave}>
            Salvar Meta
          </button>
        </div>
      </div>
    </div>
  );
};
