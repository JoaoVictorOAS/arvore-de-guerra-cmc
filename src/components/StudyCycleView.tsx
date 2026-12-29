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
    <div className="stack-sm">
      {/* Compact Horizontal Timer + Phase Toggle */}
      <div className="timer-shell compact">
        <div className="timer-left">
          <div className="timer-top-meta">
            <span className="timer-heading">
              {todayPlan.label}: <strong>{todayPlan.focusTitle}</strong>
            </span>
            <div className="filter-row">
              <button
                type="button"
                className={`chip-toggle timer-chip ${profile.activePhase === 'fase1' ? 'active' : ''}`}
                onClick={() => updateSettings({ activePhase: 'fase1' })}
              >
                Fase 1
              </button>
              <button
                type="button"
                className={`chip-toggle timer-chip ${profile.activePhase === 'fase2' ? 'active' : ''}`}
                onClick={() => updateSettings({ activePhase: 'fase2' })}
              >
                Fase 2
              </button>
            </div>
          </div>

          <div className="timer-controls-row">
            <div className="timer-clock compact">
              {mm}:{ss}
            </div>
            <div className="stack-xs" style={{ flex: 1, minWidth: 200 }}>
              <div className="filter-row">
                <button
                  type="button"
                  className={`chip-toggle timer-chip ${blockType === 'theory' ? 'active' : ''}`}
                  onClick={() => setBlockType('theory')}
                >
                  <BookOpen size={13} strokeWidth={2.2} aria-hidden="true" />
                  Teoria {todayPlan.theoryMinutes}m
                </button>
                <button
                  type="button"
                  className={`chip-toggle timer-chip ${blockType === 'questions' ? 'active' : ''}`}
                  onClick={() => setBlockType('questions')}
                >
                  <Swords size={13} strokeWidth={2.2} aria-hidden="true" />
                  Questões {todayPlan.questionsMinutes}m
                </button>
              </div>
              <div className="toolbar-actions">
                <button
                  type="button"
                  className="btn-game btn-green btn-sm"
                  onClick={() => setRunning((r) => !r)}
                >
                  {running ? <Pause size={15} strokeWidth={2.2} aria-hidden="true" /> : <Play size={15} strokeWidth={2.2} aria-hidden="true" />}
                  {running ? 'Pausar' : 'Iniciar'}
                </button>
                <button
                  type="button"
                  className="btn-game btn-quiet btn-sm"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft((blockType === 'theory' ? todayPlan.theoryMinutes : todayPlan.questionsMinutes) * 60);
                  }}
                >
                  <RotateCcw size={14} strokeWidth={2.2} aria-hidden="true" />
                  Reiniciar
                </button>
                <button
                  type="button"
                  className="btn-game btn-quiet btn-sm"
                  onClick={() => openBranch(todayPlan.branchId)}
                >
                  Abrir matéria
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="timer-note-col">
          <input
            type="text"
            className="game-input"
            placeholder="Anotação da sessão"
            aria-label="Anotação da sessão"
            value={sessionNotes}
            onChange={(e) => setSessionNotes(e.target.value)}
          />
          <button type="button" className="btn-game btn-gold btn-sm" onClick={handleSaveSession}>
            <Save size={14} strokeWidth={2.2} aria-hidden="true" />
            Salvar sessão
          </button>
        </div>
      </div>

      {/* 7-day grid fits in one row/compact 4-col layout */}
      <div className="cycle-grid compact">
        {cycle.map((day) => {
          const isToday = day.dayKey === todayPlan.dayKey;
          return (
            <button
              key={day.dayKey}
              type="button"
              className={`cycle-day-card compact clickable ${isToday ? 'today' : ''}`}
              onClick={() => openBranch(day.branchId)}
            >
              <div className="cycle-day-top">
                <span className="cycle-day-code">{day.shortLabel}</span>
                {isToday && <span className="node-status-pill mastered">Hoje</span>}
              </div>
              <div className="cycle-day-title">{day.focusTitle}</div>
              <div className="muted-meta">
                {day.theoryMinutes}m teoria • {day.questionsMinutes}m questões
              </div>
            </button>
          );
        })}
      </div>

      {/* Compact Recent Sessions */}
      <div className="panel-card compact">
        <div className="panel-head-row" style={{ marginBottom: 6 }}>
          <h3 className="card-heading" style={{ margin: 0, fontSize: 'var(--text-base)' }}>
            Sessões registradas ({studySessions.length})
          </h3>
        </div>
        {studySessions.length === 0 ? (
          <p className="muted-meta" style={{ margin: 0 }}>
            Nenhuma sessão registrada ainda.
          </p>
        ) : (
          <div className="sessions-compact-grid">
            {studySessions.slice(0, 6).map((s) => (
              <div key={s.id} className="session-pill-row">
                <span className="session-note-text">{s.notes}</span>
                <span className="node-status-pill neutral">{s.minutes}m</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
