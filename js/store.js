// Progreso guardado en el navegador. Si localStorage no está disponible
// (modo privado, bloqueado...) la app sigue funcionando en memoria.
export const DEFAULT_INTERVIEW = '2026-12-16';
const KEY = 'selenium-qa-guia';

const fresh = () => ({ days: [], quiz: {}, known: [], interviewDate: DEFAULT_INTERVIEW });

function load(storage) {
  try {
    const raw = storage && storage.getItem(KEY);
    if (!raw) return fresh();
    const d = JSON.parse(raw);
    if (!d || typeof d !== 'object') return fresh();
    return {
      days: Array.isArray(d.days) ? d.days.filter(Number.isInteger) : [],
      quiz: d.quiz && typeof d.quiz === 'object' ? d.quiz : {},
      known: Array.isArray(d.known) ? d.known.map(String) : [],
      interviewDate: /^\d{4}-\d{2}-\d{2}$/.test(d.interviewDate) ? d.interviewDate : DEFAULT_INTERVIEW,
    };
  } catch {
    return fresh();
  }
}

export function createStore(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  let state = load(storage);
  const save = () => {
    try { storage && storage.setItem(KEY, JSON.stringify(state)); } catch { /* sin guardar */ }
  };
  const toggle = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  return {
    get: () => state,
    isDayDone: (n) => state.days.includes(n),
    toggleDay(n) { state = { ...state, days: toggle(state.days, n) }; save(); },
    setQuiz(n, score, total) { state = { ...state, quiz: { ...state.quiz, [n]: { score, total } } }; save(); },
    isKnown: (id) => state.known.includes(id),
    toggleKnown(id) { state = { ...state, known: toggle(state.known, id) }; save(); },
    setInterviewDate(iso) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return;
      state = { ...state, interviewDate: iso }; save();
    },
    reset() { state = fresh(); save(); },
  };
}
