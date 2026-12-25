import { trails } from './trails.js';

export const storageKey = 'algebralab';
const version = 2; // Bump if questions or option positions change.
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const validChoice = (question, value) =>
  Number.isInteger(value) && value >= 0 && value < question.opts.length;

export function fresh() {
  return { version, trail: 1, view: 'teoria', answers: {} };
}

export function restore(raw) {
  const state = fresh();
  if (raw === null) return { state };
  const damaged = 'Dados locais inválidos. As respostas válidas foram mantidas.';
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return { state, message: damaged };
  }
  if (!record(data)) return { state, message: damaged };
  const legacy = !Object.hasOwn(data, 'version');
  if (!legacy && data.version !== version) {
    return { state, readonly: true, message: 'Versão de progresso desconhecida. Esta sessão não será salva.' };
  }
  let message = '';
  if (!legacy) {
    if (trails.some(t => t.id === data.trail)) state.trail = data.trail;
    else message = damaged;
    if (['teoria', 'pratica'].includes(data.view)) state.view = data.view;
    else message = damaged;
  }
  if (!record(data.answers)) return { state, message: damaged };
  for (const [key, saved] of Object.entries(data.answers)) {
    const trail = trails.find(t => String(t.id) === key);
    if (!trail || !record(saved)) {
      message = damaged;
      continue;
    }
    for (const [index, value] of Object.entries(saved)) {
      const question = trail.quiz.find((_, i) => String(i) === index);
      if (!question) {
        message = damaged;
      } else if (legacy && value === false) {
        message = 'Seus acertos foram mantidos. Responda novamente às questões que errou na versão anterior.';
      } else if (legacy ? value === true : validChoice(question, value)) {
        (state.answers[key] ??= {})[index] = legacy ? question.ans : value;
      } else {
        message = damaged;
      }
    }
  }
  return { state, message };
}

export function choose(state, trail, index, option) {
  const question = trail.quiz[index];
  if (!Number.isInteger(index) || !question || !validChoice(question, option)) return false;
  const answers = state.answers[trail.id] ??= {};
  if (Object.hasOwn(answers, index)) return false;
  answers[index] = option;
  return true;
}

export function score(state, trail) {
  const answers = state.answers[trail.id] ?? {};
  const answered = trail.quiz.filter((q, i) => validChoice(q, answers[i])).length;
  const correct = trail.quiz.filter((q, i) => q.ans === answers[i]).length;
  return { answered, correct, complete: correct === trail.quiz.length };
}

export function retry(state, trail) {
  delete state.answers[trail.id];
}
