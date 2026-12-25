import type { QuestionItem } from '../types';
import { getPathToNode } from '../data/editalTree';

const GEMINI_MODEL = 'gemini-2.5-flash';

export async function generateQuestionsWithGemini(
  apiKey: string,
  leafId: string,
  count = 5,
  existingQuestions: string[] = []
): Promise<QuestionItem[]> {
  const trimmedKey = apiKey.trim();
  if (!trimmedKey) {
    throw new Error('Informe sua chave Gemini na aba Perfil/Configurações para gerar questões inéditas infinitas.');
  }

  const pathTitles = getPathToNode(leafId)
    .map((n) => n.title)
    .join(' > ');

  const avoidList = existingQuestions.slice(-8).map((q, i) => `${i + 1}. ${q.slice(0, 90)}`).join('\n');

  const prompt = `Gere exatamente ${count} questões inéditas de concurso público (nível médio/técnico) para o cargo de Técnico Legislativo da Câmara Municipal de Cuiabá (MT).

Tópico do Edital Verticalizado: ${pathTitles}

Evite repetir estes enunciados já vistos:
${avoidList || '(nenhum ainda)'}

Responda APENAS em JSON válido seguindo exatamente este schema (array de objetos):
[
  {
    "question": "Enunciado claro e objetivo de prova",
    "options": ["Alternativa A", "Alternativa B", "Alternativa C", "Alternativa D"],
    "correctIndex": 0,
    "explanation": "Explicação concisa e didática do gabarito",
    "difficulty": "medio",
    "legalRef": "Referência legal ou doutrinária curta"
  }
]`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(trimmedKey)}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.7,
    },
  };

  const delays = [800, 1800, 3500];
  let lastError: unknown = null;

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const text = await response.text().catch(() => '');
        throw new Error(`HTTP ${response.status}: ${text.slice(0, 160)}`);
      }

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('Resposta vazia da geração de questões.');

      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed)) throw new Error('Formato JSON inesperado.');

      const valid: QuestionItem[] = parsed
        .filter(
          (q) =>
            q &&
            typeof q.question === 'string' &&
            Array.isArray(q.options) &&
            q.options.length === 4 &&
            typeof q.correctIndex === 'number' &&
            q.correctIndex >= 0 &&
            q.correctIndex <= 3 &&
            typeof q.explanation === 'string'
        )
        .map((q, idx) => ({
          id: `gem-${leafId}-${Date.now()}-${idx}`,
          question: q.question.trim(),
          options: q.options.map((o: unknown) => String(o).trim()),
          correctIndex: q.correctIndex,
          explanation: q.explanation.trim(),
          difficulty:
            q.difficulty === 'facil' || q.difficulty === 'dificil' ? q.difficulty : 'medio',
          legalRef: typeof q.legalRef === 'string' ? q.legalRef.slice(0, 80) : undefined,
          source: 'gemini' as const,
        }));

      if (valid.length === 0) throw new Error('Nenhuma questão válida retornada.');
      return valid;
    } catch (err) {
      lastError = err;
      if (attempt < delays.length) {
        await new Promise((res) => setTimeout(res, delays[attempt]));
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('Falha ao gerar novas questões com Gemini.');
}
