import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Save } from 'lucide-react';
import { getCycleForPhase, getTodayPlan } from '../data/studyCycle';
import { useGame } from '../context/GameContext';

function playBell() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.55);
  } catch {
    // Ignore audio errors on muted devices
  }
}

export const StudyCycleView: React.FC = () => {
  const {
    profile,
    updateSettings,
    studySessions,
    recordStudySession,
    setCurrentNodeId,
    setMainTab,
    pushToast,
  } = useGame();

  const cycle = useMemo(() => getCycleForPhase(profile.activePhase), [profile.activePhase]);
  const todayPlan = useMemo(() => getTodayPlan(profile.activePhase), [profile.activePhase]);

  const [blockType, setBlockType] = useState<'theory' | 'questions'>('theory');
  const [secondsLeft, setSecondsLeft] = useState(todayPlan.theoryMinutes * 60);
  const [running, setRunning] = useState(false);
  const [sessionNotes, setSessionNotes] = useState('');
  const initialMinsRef = useRef(todayPlan.theoryMinutes);

  useEffect(() => {
    const mins = blockType === 'theory' ? todayPlan.theoryMinutes : todayPlan.questionsMinutes;
    initialMinsRef.current = mins;
    setSecondsLeft(mins * 60);
    setRunning(false);
  }, [blockType, todayPlan.theoryMinutes, todayPlan.questionsMinutes]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          playBell();
          pushToast(
            blockType === 'theory'
              ? '⏰ 40 min de teoria concluídos! Hora dos 20 min de questões!'
              : '🎉 Bloco de questões concluído! Registre sua sessão abaixo.',
            'success'
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, blockType, pushToast]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const handleSaveSession = async () => {
    const elapsed = Math.max(
      1,
      Math.round((initialMinsRef.current * 60 - secondsLeft) / 60) || initialMinsRef.current
    );
    await recordStudySession({
      dayKey: todayPlan.dayKey,
      branchId: todayPlan.branchId,
      blockType,
      minutes: elapsed,
      notes: sessionNotes.trim() || `${todayPlan.focusTitle} (${blockType === 'theory' ? 'Teoria' : 'Questões'})`,
    });
    setSessionNotes('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="panel-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h2 className="section-title">⏱️ Ciclo Semanal 40/20 (7h/semana)</h2>
            <p className="section-subtitle">
              1h líquida por dia: ~40 min de teoria + ~20 min de questões. Informática dispensada (LGPD ativa no domingo).
            </p>
          </div>
          <div className="filter-row">
            <button
              type="button"
              className={`chip-toggle ${profile.activePhase === 'fase1' ? 'active' : ''}`}
              onClick={() => updateSettings({ activePhase: 'fase1' })}
            >
              Fase 1 (Base & Leis)
            </button>
            <button
              type="button"
              className={`chip-toggle ${profile.activePhase === 'fase2' ? 'active' : ''}`}
              onClick={() => updateSettings({ activePhase: 'fase2' })}
            >
              Fase 2 (+ Gerais MT)
            </button>
          </div>
        </div>
      </div>

      {/* Timer Widget */}
      <div className="timer-shell">
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', opacity: 0.95 }}>
          Hoje ({todayPlan.label}): <strong>{todayPlan.icon} {todayPlan.focusTitle}</strong>
        </div>

        <div className="filter-row" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className={`btn-game btn-sm ${blockType === 'theory' ? 'btn-gold' : 'btn-wood'}`}
            onClick={() => setBlockType('theory')}
          >
            📖 Teoria ({todayPlan.theoryMinutes} min)
          </button>
          <button
            type="button"
            className={`btn-game btn-sm ${blockType === 'questions' ? 'btn-gold' : 'btn-wood'}`}
            onClick={() => setBlockType('questions')}
          >
            ⚔️ Questões ({todayPlan.questionsMinutes} min)
          </button>
        </div>

        <div className="timer-clock">
          {mm}:{ss}
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            type="button"
            className="btn-game btn-green"
            onClick={() => setRunning((r) => !r)}
          >
            {running ? <Pause size={18} /> : <Play size={18} />}
            {running ? 'Pausar' : 'Iniciar'}
          </button>
          <button
            type="button"
            className="btn-game btn-wood"
            onClick={() => {
              setRunning(false);
              setSecondsLeft((blockType === 'theory' ? todayPlan.theoryMinutes : todayPlan.questionsMinutes) * 60);
            }}
          >
            <RotateCcw size={17} /> Resetar
          </button>
          <button
            type="button"
            className="btn-game btn-gold"
            onClick={() => {
              if (todayPlan.branchId === 'review') setMainTab('review');
              else {
                setCurrentNodeId(todayPlan.branchId);
                setMainTab('tree');
              }
            }}
          >
            Ir para matéria de hoje →
          </button>
        </div>

        <div style={{ width: '100%', maxWidth: 520, display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
          <input
            type="text"
            className="game-input"
            placeholder="Resumo rápido da sessão (ex.: li arts. 37-41 da CF e fiz 15 questões)"
            value={sessionNotes}
            onChange={(e) => setSessionNotes(e.target.value)}
            style={{ flex: 1, minWidth: 220 }}
          />
          <button type="button" className="btn-game btn-blue btn-sm" onClick={handleSaveSession}>
            <Save size={15} /> Registrar
          </button>
        </div>
      </div>

      {/* Weekly Plan Cards */}
      <div className="cycle-grid">
        {cycle.map((day) => {
          const isToday = day.dayKey === todayPlan.dayKey;
          return (
            <div key={day.dayKey} className={`cycle-day-card ${isToday ? 'today' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="node-status-pill" style={{ background: day.color, color: '#fff' }}>
                  {day.shortLabel}
                </span>
                {isToday && <span className="node-status-pill mastered">HOJE</span>}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 700, color: '#292524' }}>
                {day.icon} {day.focusTitle}
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#78716c' }}>
                {day.theoryMinutes} min teoria + {day.questionsMinutes} min questões
              </div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#57534e', lineHeight: 1.4 }}>{day.tip}</p>
              <button
                type="button"
                className="btn-game btn-gold btn-sm"
                style={{ marginTop: 'auto' }}
                onClick={() => {
                  if (day.branchId === 'review') setMainTab('review');
                  else {
                    setCurrentNodeId(day.branchId);
                    setMainTab('tree');
                  }
                }}
              >
                Abrir Ilha
              </button>
            </div>
          );
        })}
      </div>

      {/* Recent Sessions */}
      <div className="panel-card">
        <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-display)', color: '#4f2c12' }}>
          📜 Histórico de Sessões ({studySessions.length})
        </h3>
        {studySessions.length === 0 ? (
          <p style={{ margin: 0, color: '#78716c', fontWeight: 600 }}>
            Suas sessões registradas do cronômetro 40/20 aparecerão aqui.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {studySessions.slice(0, 12).map((s) => (
              <div
                key={s.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  flexWrap: 'wrap',
                  padding: '10px 14px',
                  background: '#fff',
                  border: '2px solid #e7e0d2',
                  borderRadius: 14,
                }}
              >
                <div>
                  <strong style={{ color: '#292524' }}>{s.notes}</strong>
                  <div style={{ fontSize: '0.78rem', color: '#78716c', fontWeight: 700 }}>
                    {s.blockType === 'theory' ? '📖 Teoria' : '⚔️ Questões'} • {s.phase === 'fase1' ? 'Fase 1' : 'Fase 2'}
                  </div>
                </div>
                <span className="node-status-pill dispensed">{s.minutes} min</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
