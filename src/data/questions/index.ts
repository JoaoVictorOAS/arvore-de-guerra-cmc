import type { QuestionItem } from '../../types';
import { QUESTOES_ESPECIFICOS } from './especificos';
import { QUESTOES_LEGISLACAO } from './legislacao';
import { QUESTOES_BASICOS } from './basicos';
import { QUESTOES_GERAIS } from './gerais';

export const LOCAL_QUESTION_BANK: Record<string, QuestionItem[]> = {
  ...QUESTOES_ESPECIFICOS,
  ...QUESTOES_LEGISLACAO,
  ...QUESTOES_BASICOS,
  ...QUESTOES_GERAIS,
};

export function getLocalQuestionsForLeaf(leafId: string): QuestionItem[] {
  return LOCAL_QUESTION_BANK[leafId] || [];
}

export const TOTAL_LOCAL_QUESTIONS = Object.values(LOCAL_QUESTION_BANK).reduce(
  (sum, list) => sum + list.length,
  0
);
