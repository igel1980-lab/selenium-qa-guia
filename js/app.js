import { createStore } from './store.js';
import { parseRoute } from './router.js';
import { homeView, dayView, questionsView, cheatView } from './views.js';

const store = createStore();
const app = document.getElementById('app');
const filter = { topic: 'Todas', review: false };
let lastRoute = '';

function render() {
  const route = parseRoute(location.hash);
  const key = JSON.stringify(route);
  const html =
    route.name === 'day' ? dayView(store, route.n)
    : route.name === 'questions' ? questionsView(store, filter)
    : route.name === 'cheat' ? cheatView()
    : homeView(store);
  app.innerHTML = html;
  document.querySelectorAll('.tabbar a').forEach((a) => {
    const tab = a.dataset.tab;
    a.classList.toggle('on', tab === route.name || (tab === 'home' && route.name === 'day'));
  });
  if (key !== lastRoute) window.scrollTo(0, 0);
  lastRoute = key;
}

// Re-pinta sin mover el scroll (para filtros y botones).
function rerender() {
  const y = window.scrollY;
  render();
  window.scrollTo(0, y);
}

async function copy(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = Object.assign(document.createElement('textarea'), { value: text });
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch { /* nada */ }
    ta.remove();
  }
  btn.textContent = '¡Copiado!';
  setTimeout(() => { btn.textContent = 'Copiar'; }, 1500);
}

app.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.copy !== undefined) { e.preventDefault(); copy(t.dataset.copy, t); return; }
  if (t.id === 'toggle-day') { store.toggleDay(Number(t.dataset.day)); rerender(); return; }
  if (t.dataset.topic) { filter.topic = t.dataset.topic; rerender(); return; }
  if (t.dataset.known) {
    e.preventDefault();
    store.toggleKnown(t.dataset.known);
    rerender();
    return;
  }
  if (t.id === 'reset' && confirm('¿Seguro que quieres borrar tu progreso?')) { store.reset(); rerender(); }
});

app.addEventListener('change', (e) => {
  if (e.target.id === 'only-review') { filter.review = e.target.checked; rerender(); }
  if (e.target.id === 'interview-date') { store.setInterviewDate(e.target.value); rerender(); }
});

app.addEventListener('submit', (e) => {
  const form = e.target.closest('form.quiz');
  if (!form) return;
  e.preventDefault();
  const qs = [...form.querySelectorAll('fieldset.q')];
  let score = 0;
  for (const fs of qs) {
    const right = Number(fs.dataset.answer);
    const picked = fs.querySelector('input:checked');
    fs.querySelectorAll('label').forEach((l, j) => {
      l.classList.toggle('right', j === right);
      l.classList.toggle('wrong', picked && Number(picked.value) === j && j !== right);
    });
    fs.querySelector('.why').hidden = false;
    if (picked && Number(picked.value) === right) score++;
  }
  store.setQuiz(Number(form.dataset.day), score, qs.length);
  form.querySelector('.score').innerHTML =
    `<strong>${score}/${qs.length}</strong> ${score === qs.length ? '🎉 ¡Perfecto!' : score >= qs.length - 1 ? '👍 ¡Muy bien!' : '📚 Repasa la teoría y vuelve a intentarlo.'}`;
});

window.addEventListener('hashchange', render);
render();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}
