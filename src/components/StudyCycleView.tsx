import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Pause, Play, RotateCcw, Save, Swords } from 'lucide-react';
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
              ? 'Bloco de teoria concluído. Hora das questões.'
              : 'Bloco de questões concluído. Registre sua sessão.',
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

  const openBranch = (branchId: string) => {
    if (branchId === 'review') setMainTab('review');
    else {
      setCurrentNodeId(branchId);
      setMainTab('tree');
    }
  };

  return (
    <div className="stack-md">
      <div className="panel-card">
        <div className="panel-head-row">
          <div>
            <h2 className="section-title">Ciclo semanal 40/20</h2>
            <p className="section-subtitle">
              1 hora por dia (7 horas/semana), com Informática dispensada e LGPD ativa aos domingos.
            </p>
          </div>
          <div className="filter-row">
            <button
              type="button"
              className={`chip-toggle ${profile.activePhase === 'fase1' ? 'active' : ''}`}
              onClick={() => updateSettings({ activePhase: 'fase1' })}
            >
              Fase 1
            </button>
            <button
              type="button"
              className={`chip-toggle ${profile.activePhase === 'fase2' ? 'active' : ''}`}
              onClick={() => updateSettings({ activePhase: 'fase2' })}
            >
              Fase 2
            </button>
          </div>
        </div>
      </div>

      {/* Timer Widget */}
      <div className="timer-shell">
        <div className="timer-heading">
          {todayPlan.label}: <strong>{todayPlan.focusTitle}</strong>
        </div>

        <div className="filter-row" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className={`chip-toggle timer-chip ${blockType === 'theory' ? 'active' : ''}`}
            onClick={() => setBlockType('theory')}
          >
            <BookOpen size={14} strokeWidth={2.2} aria-hidden="true" />
            Teoria ({todayPlan.theoryMinutes} min)
          </button>
          <button
            type="button"
            className={`chip-toggle timer-chip ${blockType === 'questions' ? 'active' : ''}`}
            onClick={() => setBlockType('questions')}
          >
            <Swords size={14} strokeWidth={2.2} aria-hidden="true" />
            Questões ({todayPlan.questionsMinutes} min)
          </button>
        </div>

        <div className="timer-clock">
          {mm}:{ss}
        </div>

        <div className="toolbar-actions" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className="btn-game btn-green"
            onClick={() => setRunning((r) => !r)}
          >
            {running ? <Pause size={17} strokeWidth={2.2} aria-hidden="true" /> : <Play size={17} strokeWidth={2.2} aria-hidden="true" />}
            {running ? 'Pausar' : 'Iniciar'}
          </button>
          <button
            type="button"
            className="btn-game btn-quiet"
            onClick={() => {
              setRunning(false);
              setSecondsLeft((blockType === 'theory' ? todayPlan.theoryMinutes : todayPlan.questionsMinutes) * 60);
            }}
          >
            <RotateCcw size={16} strokeWidth={2.2} aria-hidden="true" />
            Reiniciar
          </button>
          <button
            type="button"
            className="btn-game btn-quiet"
            onClick={() => openBranch(todayPlan.branchId)}
          >
            Estudar matéria de hoje
          </button>
        </div>

        <div className="timer-note-row">
          <input
            type="text"
            className="game-input"
            placeholder="Anotação da sessão"
            aria-label="Anotação da sessão"
            value={sessionNotes}
            onChange={(e) => setSessionNotes(e.target.value)}
            style={{ flex: 1, minWidth: 220 }}
          />
          <button type="button" className="btn-game btn-gold btn-sm" onClick={handleSaveSession}>
            <Save size={15} strokeWidth={2.2} aria-hidden="true" />
            Salvar sessão
          </button>
        </div>
      </div>

      {/* Weekly Plan Cards */}
      <div className="cycle-grid">
        {cycle.map((day) => {
          const isToday = day.dayKey === todayPlan.dayKey;
          return (
            <button
              key={day.dayKey}
              type="button"
              className={`cycle-day-card clickable ${isToday ? 'today' : ''}`}
              onClick={() => openBranch(day.branchId)}
            >
              <div className="cycle-day-top">
                <span className="cycle-day-code">{day.shortLabel}</span>
                {isToday && <span className="node-status-pill mastered">Hoje</span>}
              </div>
              <div className="cycle-day-title">{day.focusTitle}</div>
              <div className="muted-meta">
                {day.theoryMinutes} min teoria, {day.questionsMinutes} min questões
              </div>
              <p className="cycle-day-tip">{day.tip}</p>
            </button>
          );
        })}
      </div>

      {/* Recent Sessions */}
      <div className="panel-card">
        <h3 className="card-heading">Sessões registradas ({studySessions.length})</h3>
        {studySessions.length === 0 ? (
          <p className="muted-meta" style={{ margin: 0 }}>
            Nenhuma sessão registrada ainda.
          </p>
        ) : (
          <div className="plain-list">
            {studySessions.slice(0, 12).map((s) => (
              <div key={s.id} className="plain-list-row">
                <div>
                  <strong style={{ color: '#292524' }}>{s.notes}</strong>
                  <div className="muted-meta">
                    {s.blockType === 'theory' ? 'Teoria' : 'Questões'}, {s.phase === 'fase1' ? 'Fase 1' : 'Fase 2'}
                  </div>
                </div>
                <span className="node-status-pill neutral">{s.minutes} min</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
