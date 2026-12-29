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
  const [qtyInput, setQtyInput] = useState(String(profile.goalQty));
  const [pctInput, setPctInput] = useState(String(profile.goalPct));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (goalModalOpen) {
      setQtyInput(String(profile.goalQty));
      setPctInput(String(profile.goalPct));
      setSaving(false);
    }
    // Sync only when modal opens so live snapshots do not overwrite typing
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goalModalOpen]);

  if (!goalModalOpen) return null;

  const currentQtyNum = Number(qtyInput);
  const currentPctNum = Number(pctInput);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    const rawQty = qtyInput.trim() === '' ? NaN : Number(qtyInput);
    const rawPct = pctInput.trim() === '' ? NaN : Number(pctInput);
    const parsedQty = Number.isFinite(rawQty) ? rawQty : profile.goalQty;
    const parsedPct = Number.isFinite(rawPct) ? rawPct : profile.goalPct;
    setSaving(true);
    try {
      const ok = await updateGoal(parsedQty, parsedPct);
      if (ok) setGoalModalOpen(false);
    } finally {
      setSaving(false);
    }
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

        <form onSubmit={handleSave}>
          <div className="filter-row" style={{ marginBottom: 16 }}>
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className={`chip-toggle ${currentQtyNum === p.qty && currentPctNum === p.pct ? 'active' : ''}`}
                onClick={() => {
                  setQtyInput(String(p.qty));
                  setPctInput(String(p.pct));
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
                value={qtyInput}
                onChange={(e) => setQtyInput(e.target.value)}
              />
            </label>
            <label className="field-label">
              Acerto mínimo (%)
              <input
                type="number"
                min={10}
                max={100}
                className="game-input"
                value={pctInput}
                onChange={(e) => setPctInput(e.target.value)}
              />
            </label>
          </div>

          <div className="modal-footer-row">
            <button
              type="button"
              className="btn-game btn-quiet"
              disabled={saving}
              onClick={() => setGoalModalOpen(false)}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-game btn-green" disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar meta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
