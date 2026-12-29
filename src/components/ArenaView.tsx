import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Home,
  RefreshCw,
  Shield,
  Target,
  Trophy,
} from 'lucide-react';
import { getLocalQuestionsForLeaf } from '../data/questions';
import { generateQuestionsWithGemini } from '../lib/geminiGenerator';
import { PARENT_MAP } from '../data/editalTree';
import { hashQuestionText, useGame } from '../context/GameContext';
import type { EditalNode, QuestionItem } from '../types';

interface Props {
  leaf: EditalNode;
  onOpenTheory: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const ArenaView: React.FC<Props> = ({ leaf, onOpenTheory }) => {
  const {
    profile,
    reviewMode,
    startLeaf,
    recordAnswer,
    resetLeafProgress,
    markLeafMastered,
    setGoalModalOpen,
    setCurrentNodeId,
    geminiKey,
    questionCache,
    appendQuestionsToCache,
    cloudQuestionsByLeaf,
    loadingCloudLeaf,
    ensureCloudQuestionsForLeaf,
    pushToast,
    setMainTab,
  } = useGame();

  const [cursor, setCursor] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [lockedQuestion, setLockedQuestion] = useState<QuestionItem | null>(null);
  const [skippedHashes, setSkippedHashes] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    ensureCloudQuestionsForLeaf(leaf.id);
  }, [leaf.id, ensureCloudQuestionsForLeaf]);

  const localQuestions = useMemo(() => getLocalQuestionsForLeaf(leaf.id), [leaf.id]);
  const cloudQuestions = useMemo(() => cloudQuestionsByLeaf[leaf.id] || [], [cloudQuestionsByLeaf, leaf.id]);

  const pool = useMemo<QuestionItem[]>(() => {
    const cached = questionCache[leaf.id] || [];
    const merged = [...localQuestions, ...cloudQuestions, ...cached];
    const seen = new Set<string>();
    return merged.filter((q) => {
      const key = q.question.trim().toLowerCase().replace(/\s+/g, ' ');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [localQuestions, cloudQuestions, questionCache, leaf.id]);

  useEffect(() => {
    setCursor(0);
    setSelected(null);
    setLockedQuestion(null);
    setSkippedHashes([]);
  }, [leaf.id, reviewMode]);

  const leafProg = profile.nodes[leaf.id] || {
    status: 'not_started',
    attempts: 0,
    correct: 0,
    srsStage: 0,
    lastReviewedMs: null,
    nextReviewAtMs: null,
  };

  const answeredSet = useMemo(
    () => new Set(leafProg.answeredHashes || []),
    [leafProg.answeredHashes]
  );

  const unansweredPool = useMemo(
    () => pool.filter((q) => !answeredSet.has(hashQuestionText(q.question))),
    [pool, answeredSet]
  );

  const answeredInPoolCount = pool.length - unansweredPool.length;

  const accuracy =
    leafProg.attempts > 0 ? Math.round((leafProg.correct / leafProg.attempts) * 100) : 0;
  const qtyPct = Math.min(100, Math.round((leafProg.attempts / Math.max(1, profile.goalQty)) * 100));

  const currentQuestion = useMemo<QuestionItem | null>(() => {
    if (lockedQuestion) return lockedQuestion;
    if (reviewMode) {
      return pool.length > 0 ? pool[cursor % pool.length] : null;
    }
    if (unansweredPool.length === 0) return null;
    const skippedSet = new Set(skippedHashes);
    const unskipped = unansweredPool.filter(
      (q) => !skippedSet.has(hashQuestionText(q.question))
    );
    if (unskipped.length > 0) return unskipped[0];
    return unansweredPool[cursor % unansweredPool.length];
  }, [lockedQuestion, reviewMode, pool, cursor, unansweredPool, skippedHashes]);

  const parentId = PARENT_MAP[leaf.id];

  const handleChoose = async (idx: number) => {
    if (!currentQuestion || selected !== null) return;
    setLockedQuestion(currentQuestion);
    setSelected(idx);
    await recordAnswer(leaf.id, currentQuestion, idx, reviewMode);
  };

  const handleNext = () => {
    if (reviewMode) {
      setSelected(null);
      setLockedQuestion(null);
      setCursor((c) => c + 1);
      return;
    }
    if (selected !== null) {
      setSelected(null);
      setLockedQuestion(null);
    } else if (currentQuestion) {
      const qHash = hashQuestionText(currentQuestion.question);
      setSkippedHashes((prev) => {
        const next = prev.includes(qHash) ? prev : [...prev, qHash];
        if (next.length >= unansweredPool.length) {
          setCursor((c) => c + 1);
          return [];
        }
        return next;
      });
    }
  };

  const handleGenerateMore = async () => {
    if (!geminiKey.trim()) {
      pushToast('Adicione sua chave Gemini na aba Perfil para gerar novas questões.', 'warning');
      setMainTab('profile');
      return;
    }
    setIsGenerating(true);
    try {
      const fresh = await generateQuestionsWithGemini(
        geminiKey,
        leaf.id,
        5,
        pool.map((q) => q.question)
      );
      appendQuestionsToCache(leaf.id, fresh);
      if (reviewMode) {
        setCursor(pool.length);
      }
      setLockedQuestion(null);
      setSelected(null);
      pushToast(`${fresh.length} novas questões geradas.`, 'success');
    } catch (err) {
      pushToast(err instanceof Error ? err.message : 'Erro ao gerar questões.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="stack-md">
      {/* Arena Header */}
      <div className="panel-card">
        <div className="panel-head-row">
          <div>
            <div className="node-meta-row">
              {reviewMode && (
                <span className="node-status-pill in_progress">
                  <Shield size={13} strokeWidth={1.85} aria-hidden="true" />
                  Revisão SRS
                </span>
              )}
              {leafProg.status === 'mastered' && (
                <span className="node-status-pill mastered">
                  <CheckCircle2 size={13} strokeWidth={1.85} aria-hidden="true" />
                  Dominado
                </span>
              )}
              {leaf.editalRef && <span className="muted-meta">{leaf.editalRef}</span>}
            </div>
            <h2 className="section-title">{leaf.title}</h2>
          </div>

          <div className="toolbar-actions">
            {leaf.theoryScroll && (
              <button type="button" className="btn-game btn-quiet btn-sm" onClick={onOpenTheory}>
                <BookOpen size={14} strokeWidth={1.85} aria-hidden="true" />
                Pergaminho
              </button>
            )}
            <button type="button" className="btn-game btn-quiet btn-sm" onClick={() => setGoalModalOpen(true)}>
              <Target size={14} strokeWidth={1.85} aria-hidden="true" />
              Ajustar meta
            </button>
            <button
              type="button"
              className="btn-game btn-quiet btn-sm"
              onClick={() => {
                setSelected(null);
                setLockedQuestion(null);
                setSkippedHashes([]);
                setCursor(0);
                resetLeafProgress(leaf.id);
              }}
            >
              <RefreshCw size={14} strokeWidth={1.85} aria-hidden="true" />
              Reiniciar
            </button>
          </div>
        </div>

        <div className="progress-surface">
          <div className="island-stats-line">
            <span>
              Tentativas: {leafProg.attempts}/{profile.goalQty}, acerto: {accuracy}%
            </span>
            <span>Meta: {profile.goalQty} ({profile.goalPct}%)</span>
          </div>
          <div className="progress-track">
            <div
              className={`progress-fill ${leafProg.status === 'mastered' ? '' : 'blue'}`}
              style={{ width: `${qtyPct}%` }}
            />
          </div>
          <div className="progress-sub-row">
            <span>
              {reviewMode
                ? `${pool.length} questões disponíveis (${localQuestions.length} offline, ${cloudQuestions.length} na nuvem)`
                : `${unansweredPool.length} restantes de ${pool.length} (${localQuestions.length} offline, ${cloudQuestions.length} na nuvem)`}
              {loadingCloudLeaf === leaf.id ? ' (carregando lotes...)' : ''}
            </span>
            <span>Acertos: {leafProg.correct}, erros: {leafProg.attempts - leafProg.correct}</span>
          </div>
        </div>
      </div>

      {/* Victory Banner */}
      {leafProg.status === 'mastered' && !reviewMode && (
        <div className="panel-card victory-panel">
          <Trophy size={32} strokeWidth={1.85} color="#186b39" aria-hidden="true" />
          <h3 className="victory-title">Subtópico dominado</h3>
          <p className="victory-desc">
            Este tema entrou na Fila de Revisão. Você pode continuar treinando, voltar um degrau ou ir ao menu inicial.
          </p>
          <div className="modal-footer-row" style={{ justifyContent: 'center' }}>
            {parentId && parentId !== 'root' && (
              <button
                type="button"
                className="btn-game btn-quiet"
                onClick={() => setCurrentNodeId(parentId)}
              >
                <ArrowUp size={15} strokeWidth={1.85} aria-hidden="true" />
                Voltar um degrau
              </button>
            )}
            <button
              type="button"
              className="btn-game btn-green"
              onClick={() => setCurrentNodeId('root')}
            >
              <Home size={15} strokeWidth={1.85} aria-hidden="true" />
              Menu inicial
            </button>
          </div>
        </div>
      )}

      {/* Question Card */}
      {currentQuestion ? (
        <div className="question-box">
          <div className="question-meta-row">
            <span className="muted-meta">
              {reviewMode
                ? `Questão ${cursor + 1}`
                : `Questão ${Math.min(pool.length, lockedQuestion ? answeredInPoolCount : answeredInPoolCount + 1)}/${pool.length}`}{' '}
              (
              {currentQuestion.source === 'gemini'
                ? 'gerada'
                : currentQuestion.source === 'cloud'
                  ? 'nuvem'
                  : 'offline'}
              )
            </span>
            <div className="node-meta-row" style={{ marginBottom: 0 }}>
              {currentQuestion.difficulty && (
                <span className="node-status-pill neutral" style={{ textTransform: 'capitalize' }}>
                  {currentQuestion.difficulty}
                </span>
              )}
              {currentQuestion.legalRef && (
                <span className="node-status-pill neutral">{currentQuestion.legalRef}</span>
              )}
            </div>
          </div>

          <h3 className="question-text">{currentQuestion.question}</h3>

          <div className="options-list">
            {currentQuestion.options.map((opt, idx) => {
              let cls = 'option-btn';
              if (selected !== null) {
                if (idx === currentQuestion.correctIndex) cls += ' correct';
                else if (idx === selected) cls += ' wrong';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  className={cls}
                  disabled={selected !== null}
                  onClick={() => handleChoose(idx)}
                >
                  <span className="option-letter">{LETTERS[idx]}</span>
                  <span style={{ paddingTop: 3 }}>{opt}</span>
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className={`explanation-box ${selected === currentQuestion.correctIndex ? 'ok' : 'err'}`}>
              <div className="explanation-title">
                {selected === currentQuestion.correctIndex
                  ? 'Resposta correta'
                  : 'Resposta incorreta, salva no Caderno de Erros'}
              </div>
              <div>{currentQuestion.explanation}</div>
            </div>
          )}

          <div className="arena-footer-row">
            <div className="toolbar-actions">
              <button
                type="button"
                className="btn-game btn-quiet btn-sm"
                disabled={isGenerating}
                onClick={handleGenerateMore}
              >
                {isGenerating ? 'Gerando...' : 'Gerar 5 novas questões'}
              </button>
              {leafProg.status !== 'mastered' && (
                <button
                  type="button"
                  className="btn-game btn-quiet btn-sm"
                  onClick={() => markLeafMastered(leaf.id)}
                >
                  Marcar dominado
                </button>
              )}
            </div>

            <button
              type="button"
              className="btn-game btn-green"
              onClick={handleNext}
            >
              {selected !== null ? 'Próxima questão' : 'Pular questão'}
            </button>
          </div>
        </div>
      ) : loadingCloudLeaf === leaf.id ? (
        <div className="panel-card" style={{ textAlign: 'center' }}>
          <p className="muted-meta">Carregando questões da nuvem...</p>
        </div>
      ) : !reviewMode && pool.length > 0 && unansweredPool.length === 0 ? (
        <div className="panel-card" style={{ textAlign: 'center' }}>
          <p className="muted-meta" style={{ marginBottom: 12 }}>
            Você já respondeu todas as {pool.length} questões disponíveis deste subtópico
          </p>
          <div className="toolbar-actions" style={{ justifyContent: 'center' }}>
            <button
              type="button"
              className="btn-game btn-green"
              disabled={isGenerating}
              onClick={handleGenerateMore}
            >
              {isGenerating ? 'Gerando...' : 'Gerar 5 novas questões'}
            </button>
            <button
              type="button"
              className="btn-game btn-quiet"
              onClick={() => startLeaf(leaf.id, true)}
            >
              Revisar questões
            </button>
          </div>
        </div>
      ) : (
        <div className="panel-card" style={{ textAlign: 'center' }}>
          <p className="muted-meta" style={{ marginBottom: 12 }}>Nenhuma questão carregada para este subtópico</p>
          <button type="button" className="btn-game btn-green" onClick={handleGenerateMore}>
            Gerar 5 novas questões
          </button>
        </div>
      )}
    </div>
  );
};
