import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, RefreshCw, Sparkles, Trophy, ArrowUp } from 'lucide-react';
import { getLocalQuestionsForLeaf } from '../data/questions';
import { generateQuestionsWithGemini } from '../lib/geminiGenerator';
import { PARENT_MAP } from '../data/editalTree';
import { useGame } from '../context/GameContext';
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
    recordAnswer,
    resetLeafProgress,
    markLeafMastered,
    setGoalModalOpen,
    setCurrentNodeId,
    geminiKey,
    questionCache,
    appendQuestionsToCache,
    pushToast,
    setMainTab,
  } = useGame();

  const [cursor, setCursor] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const pool = useMemo<QuestionItem[]>(() => {
    const local = getLocalQuestionsForLeaf(leaf.id);
    const cached = questionCache[leaf.id] || [];
    return [...local, ...cached];
  }, [leaf.id, questionCache]);

  useEffect(() => {
    setCursor(0);
    setSelected(null);
  }, [leaf.id]);

  const leafProg = profile.nodes[leaf.id] || {
    status: 'not_started',
    attempts: 0,
    correct: 0,
    srsStage: 0,
    lastReviewedMs: null,
    nextReviewAtMs: null,
  };

  const accuracy =
    leafProg.attempts > 0 ? Math.round((leafProg.correct / leafProg.attempts) * 100) : 0;
  const qtyPct = Math.min(100, Math.round((leafProg.attempts / Math.max(1, profile.goalQty)) * 100));
  const currentQuestion = pool.length > 0 ? pool[cursor % pool.length] : null;
  const parentId = PARENT_MAP[leaf.id];

  const handleChoose = async (idx: number) => {
    if (!currentQuestion || selected !== null) return;
    setSelected(idx);
    await recordAnswer(leaf.id, currentQuestion, idx, reviewMode);
  };

  const handleNext = () => {
    setSelected(null);
    setCursor((c) => c + 1);
  };

  const handleGenerateMore = async () => {
    if (!geminiKey.trim()) {
      pushToast('Adicione sua chave Gemini na aba Conquistas & Perfil para gerar questões inéditas infinitas.', 'warning');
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
      setCursor(pool.length);
      setSelected(null);
      pushToast(`${fresh.length} novas questões inéditas geradas!`, 'success');
    } catch (err) {
      pushToast(err instanceof Error ? err.message : 'Erro ao gerar questões.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Arena Header */}
      <div className="panel-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className={`node-status-pill ${reviewMode ? 'in_progress' : 'dispensed'}`}>
                {reviewMode ? '🛡️ Treino Rápido (Revisão SRS)' : '⚔️ Arena Infinita'}
              </span>
              {leafProg.status === 'mastered' && (
                <span className="node-status-pill mastered">
                  <CheckCircle2 size={13} /> Dominado
                </span>
              )}
              {leaf.editalRef && (
                <span className="node-status-pill not_started">{leaf.editalRef}</span>
              )}
            </div>
            <h2 className="section-title">{leaf.title}</h2>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {leaf.theoryScroll && (
              <button type="button" className="btn-game btn-blue btn-sm" onClick={onOpenTheory}>
                <BookOpen size={15} /> Pergaminho
              </button>
            )}
            <button type="button" className="btn-game btn-gold btn-sm" onClick={() => setGoalModalOpen(true)}>
              🎯 Ajustar Meta
            </button>
            <button type="button" className="btn-game btn-wood btn-sm" onClick={() => resetLeafProgress(leaf.id)}>
              <RefreshCw size={15} /> Resetar
            </button>
          </div>
        </div>

        <div style={{ marginTop: 14, background: '#fff', border: '2.5px solid #e7e0d2', borderRadius: 16, padding: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: '0.86rem', fontWeight: 800, color: '#44403c', marginBottom: 6 }}>
            <span>
              Tentativas: {leafProg.attempts}/{profile.goalQty} • Taxa atual: {accuracy}%
            </span>
            <span style={{ color: '#0369a1' }}>
              Meta: {profile.goalQty} questões ({profile.goalPct}%)
            </span>
          </div>
          <div className="progress-track">
            <div
              className={`progress-fill ${leafProg.status === 'mastered' ? '' : 'blue'}`}
              style={{ width: `${qtyPct}%` }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: '0.78rem', fontWeight: 700, color: '#78716c', flexWrap: 'wrap', gap: 6 }}>
            <span>📚 {pool.length} questões carregadas ({getLocalQuestionsForLeaf(leaf.id).length} offline)</span>
            <span>Acertos: {leafProg.correct} • Erros: {leafProg.attempts - leafProg.correct}</span>
          </div>
        </div>
      </div>

      {/* Victory Banner */}
      {leafProg.status === 'mastered' && !reviewMode && (
        <div
          className="panel-card"
          style={{
            background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
            borderColor: '#15803d',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 42, lineHeight: 1 }}>
            <Trophy size={42} color="#15803d" />
          </div>
          <h3 style={{ margin: '6px 0 4px', fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: '#14532d' }}>
            Subtópico Dominado!
          </h3>
          <p style={{ margin: '0 0 12px', color: '#166534', fontWeight: 700 }}>
            Este tema já entrou na sua Fila de Revisão Espaçada. Continue treinando ou volte um degrau para conquistar o próximo nó!
          </p>
          {parentId && (
            <button
              type="button"
              className="btn-game btn-green"
              onClick={() => setCurrentNodeId(parentId)}
            >
              <ArrowUp size={16} /> Voltar um degrau na Árvore
            </button>
          )}
        </div>
      )}

      {/* Question Card */}
      {currentQuestion ? (
        <div className="question-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
            <span className="node-status-pill dispensed">
              Questão #{cursor + 1} • {currentQuestion.source === 'gemini' ? 'Inédita (IA)' : 'Banco Offline'}
            </span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {currentQuestion.difficulty && (
                <span className="node-status-pill not_started" style={{ textTransform: 'capitalize' }}>
                  {currentQuestion.difficulty}
                </span>
              )}
              {currentQuestion.legalRef && (
                <span className="node-status-pill in_progress">{currentQuestion.legalRef}</span>
              )}
            </div>
          </div>

          <h3 style={{ margin: '0 0 16px', fontSize: '1.12rem', lineHeight: 1.5, color: '#1f2937' }}>
            {currentQuestion.question}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
            <div className="explanation-box">
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem', fontWeight: 700, marginBottom: 4 }}>
                {selected === currentQuestion.correctIndex
                  ? '✅ Resposta correta! +XP e combo!'
                  : '❌ Não foi dessa vez — questão salva no seu Caderno de Erros!'}
              </div>
              <div>{currentQuestion.explanation}</div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
            <button
              type="button"
              className="btn-game btn-gold btn-sm"
              disabled={isGenerating}
              onClick={handleGenerateMore}
            >
              <Sparkles size={15} /> {isGenerating ? 'Gerando...' : 'Gerar +5 inéditas'}
            </button>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {leafProg.status !== 'mastered' && (
                <button
                  type="button"
                  className="btn-game btn-wood btn-sm"
                  onClick={() => markLeafMastered(leaf.id)}
                >
                  Marcar Dominado
                </button>
              )}
              <button
                type="button"
                className="btn-game btn-green"
                onClick={handleNext}
              >
                {selected !== null ? 'Próxima Questão →' : 'Pular Questão →'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="panel-card" style={{ textAlign: 'center' }}>
          <p style={{ fontWeight: 700 }}>Nenhuma questão carregada ainda para este subtópico.</p>
          <button type="button" className="btn-game btn-gold" onClick={handleGenerateMore}>
            <Sparkles size={16} /> Gerar questões com Gemini
          </button>
        </div>
      )}
    </div>
  );
};
