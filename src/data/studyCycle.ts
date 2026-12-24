import type { StudyPhase } from '../types';

export interface CycleDayPlan {
  dayKey: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
  shortLabel: string;
  label: string;
  jsDay: number; // 0 = Sun, 1 = Mon ...
  branchId: string;
  focusTitle: string;
  theoryMinutes: number;
  questionsMinutes: number;
  tip: string;
  color: string;
  icon: string;
}

export const PHASE1_CYCLE: CycleDayPlan[] = [
  {
    dayKey: 'mon',
    shortLabel: 'SEG',
    label: 'Segunda-feira',
    jsDay: 1,
    branchId: 'b-especificos',
    focusTitle: 'Conhecimentos Específicos',
    theoryMinutes: 40,
    questionsMinutes: 20,
    tip: 'Priorize Direito Administrativo, Constitucional (arts. 37-41) e Processo Legislativo.',
    color: '#2563eb',
    icon: '⚖️',
  },
  {
    dayKey: 'tue',
    shortLabel: 'TER',
    label: 'Terça-feira',
    jsDay: 2,
    branchId: 'b-legislacao',
    focusTitle: 'Legislação Municipal de Cuiabá',
    theoryMinutes: 40,
    questionsMinutes: 20,
    tip: 'Lei Orgânica de Cuiabá + Regimento Interno (Res. 08/2016): foco em quóruns e prazos.',
    color: '#d97706',
    icon: '📜',
  },
  {
    dayKey: 'wed',
    shortLabel: 'QUA',
    label: 'Quarta-feira',
    jsDay: 3,
    branchId: 'b-basicos',
    focusTitle: 'Língua Portuguesa',
    theoryMinutes: 40,
    questionsMinutes: 20,
    tip: 'Combine interpretação textual com sintaxe (concordância, regência, crase e pontuação).',
    color: '#16a34a',
    icon: '📚',
  },
  {
    dayKey: 'thu',
    shortLabel: 'QUI',
    label: 'Quinta-feira',
    jsDay: 4,
    branchId: 'b-especificos',
    focusTitle: 'Conhecimentos Específicos',
    theoryMinutes: 40,
    questionsMinutes: 20,
    tip: 'Avance em Redação Oficial, Arquivologia, Contabilidade Pública e Segurança do Trabalho.',
    color: '#2563eb',
    icon: '🏛️',
  },
  {
    dayKey: 'fri',
    shortLabel: 'SEX',
    label: 'Sexta-feira',
    jsDay: 5,
    branchId: 'b-basicos',
    focusTitle: 'Raciocínio Lógico e Matemático',
    theoryMinutes: 40,
    questionsMinutes: 20,
    tip: 'Treine tabela-verdade, negação de proposições, equivalências e contagem.',
    color: '#0891b2',
    icon: '🧩',
  },
  {
    dayKey: 'sat',
    shortLabel: 'SÁB',
    label: 'Sábado',
    jsDay: 6,
    branchId: 'b-legislacao',
    focusTitle: 'Legislação Municipal (LC 93 e LC 235/609)',
    theoryMinutes: 40,
    questionsMinutes: 20,
    tip: 'Revise Estatuto dos Servidores (LC 93/2003) e Plano de Cargos (LC 235/2011 + LC 609/2026).',
    color: '#d97706',
    icon: '📖',
  },
  {
    dayKey: 'sun',
    shortLabel: 'DOM',
    label: 'Domingo',
    jsDay: 0,
    branchId: 'review',
    focusTitle: 'Revisão SRS + Caderno de Erros + LGPD',
    theoryMinutes: 25,
    questionsMinutes: 35,
    tip: 'Dia de zerar a Fila de Revisão, revisitar seus erros da semana e dar uma passada leve em LGPD.',
    color: '#e11d48',
    icon: '🛡️',
  },
];

export const PHASE2_CYCLE: CycleDayPlan[] = [
  {
    dayKey: 'mon',
    shortLabel: 'SEG',
    label: 'Segunda-feira',
    jsDay: 1,
    branchId: 'b-especificos',
    focusTitle: 'Conhecimentos Específicos (Revisão + Simulado)',
    theoryMinutes: 25,
    questionsMinutes: 35,
    tip: 'Aprofunde nos tópicos com menor taxa de acerto da Ilha da Justiça.',
    color: '#2563eb',
    icon: '⚖️',
  },
  {
    dayKey: 'tue',
    shortLabel: 'TER',
    label: 'Terça-feira',
    jsDay: 2,
    branchId: 'b-legislacao',
    focusTitle: 'Legislação Municipal de Cuiabá',
    theoryMinutes: 30,
    questionsMinutes: 30,
    tip: 'Bateria rápida de lei seca: LOM, Res. 08/2016, LC 93/2003 e LC 235/2011 + LC 609/2026.',
    color: '#d97706',
    icon: '📜',
  },
  {
    dayKey: 'wed',
    shortLabel: 'QUA',
    label: 'Quarta-feira',
    jsDay: 3,
    branchId: 'b-gerais',
    focusTitle: 'História e Geografia de Mato Grosso',
    theoryMinutes: 40,
    questionsMinutes: 20,
    tip: 'Colonial, Imperial (Rusga/Guerra do Paraguai), Republicano, biomas e economia de MT.',
    color: '#15803d',
    icon: '🌎',
  },
  {
    dayKey: 'thu',
    shortLabel: 'QUI',
    label: 'Quinta-feira',
    jsDay: 4,
    branchId: 'b-basicos',
    focusTitle: 'Português + Raciocínio Lógico',
    theoryMinutes: 25,
    questionsMinutes: 35,
    tip: 'Questões mistas para manter agilidade e interpretação afiada.',
    color: '#16a34a',
    icon: '📚',
  },
  {
    dayKey: 'fri',
    shortLabel: 'SEX',
    label: 'Sexta-feira',
    jsDay: 5,
    branchId: 'b-gerais',
    focusTitle: 'Ética, Filosofia e Relações Interpessoais',
    theoryMinutes: 35,
    questionsMinutes: 25,
    tip: 'Juízo de fato x valor, cidadania, atendimento humanizado e comunicação assertiva.',
    color: '#0d9488',
    icon: '🧭',
  },
  {
    dayKey: 'sat',
    shortLabel: 'SÁB',
    label: 'Sábado',
    jsDay: 6,
    branchId: 'b-especificos',
    focusTitle: 'Simulado Integrado (Específicos + Legislação)',
    theoryMinutes: 20,
    questionsMinutes: 40,
    tip: 'Alta intensidade em questões para ganhar resistência de prova.',
    color: '#b45309',
    icon: '⚔️',
  },
  {
    dayKey: 'sun',
    shortLabel: 'DOM',
    label: 'Domingo',
    jsDay: 0,
    branchId: 'review',
    focusTitle: 'Revisão Espaçada + Caderno de Erros',
    theoryMinutes: 20,
    questionsMinutes: 40,
    tip: 'Foque 100% nos nós vencidos e nas questões que você mais errou.',
    color: '#e11d48',
    icon: '🛡️',
  },
];

export function getCycleForPhase(phase: StudyPhase): CycleDayPlan[] {
  return phase === 'fase2' ? PHASE2_CYCLE : PHASE1_CYCLE;
}

export function getTodayPlan(phase: StudyPhase): CycleDayPlan {
  const jsDay = new Date().getDay();
  const list = getCycleForPhase(phase);
  return list.find((d) => d.jsDay === jsDay) || list[0];
}
