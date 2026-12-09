import { DAYS } from '../content/days.js';
import { QUESTIONS, TOPICS } from '../content/questions.js';
import { CHEAT, CHEAT_HTML } from '../content/cheatsheet.js';
import { highlight, escapeHtml } from './highlight.js';
import { daysUntil, todayISO, TOTAL_DAYS } from './router.js';

const codeBlock = (title, src, lang = 'python') => `
  <figure class="code">
    <figcaption><span>${escapeHtml(title)}</span>
      <button class="copy" data-copy="${escapeHtml(src)}" aria-label="Copiar código">Copiar</button>
    </figcaption>
    <pre><code>${highlight(src, lang)}</code></pre>
  </figure>`;

function countdownText(n) {
  if (n > 1) return `Faltan <strong>${n}</strong> días`;
  if (n === 1) return '¡Es <strong>mañana</strong>!';
  if (n === 0) return '¡<strong>Hoy</strong> es el día! 💪';
  return 'La entrevista ya pasó. ¡Ojalá fuera genial!';
}

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const t = new Date(y, m - 1, d).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  return t.charAt(0).toUpperCase() + t.slice(1);
}

export function homeView(store) {
  const s = store.get();
  const done = s.days.length;
  const next = DAYS.find((d) => !store.isDayDone(d.n));
  const left = daysUntil(todayISO(), s.interviewDate);
  return `
  <section class="hero">
    <p class="eyebrow">Entrevista QA · Selenium + Python</p>
    <h1>${countdownText(left)}</h1>
    <label class="date">📅 ${formatDate(s.interviewDate)}
      <input type="date" id="interview-date" value="${s.interviewDate}" aria-label="Cambiar fecha de la entrevista">
    </label>
    <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${TOTAL_DAYS}" aria-valuenow="${done}">
      <div style="width:${(done / TOTAL_DAYS) * 100}%"></div>
    </div>
    <p class="muted">${done} de ${TOTAL_DAYS} días completados · ${s.known.length} de ${QUESTIONS.length} preguntas dominadas</p>
    ${next ? `<a class="btn primary" href="#/dia/${next.n}">Continuar: Día ${next.n} →</a>`
           : '<a class="btn primary" href="#/preguntas">¡Plan terminado! Repasa preguntas →</a>'}
  </section>
  <h2 class="list-title">Plan de 7 días</h2>
  <ol class="days">
    ${DAYS.map((d) => {
      const q = s.quiz[d.n];
      return `<li><a href="#/dia/${d.n}" class="day-card ${store.isDayDone(d.n) ? 'done' : ''}">
        <span class="num">${store.isDayDone(d.n) ? '✓' : d.n}</span>
        <span class="info"><strong>${d.title}</strong>
          <small>~${d.minutes} min${q ? ` · test ${q.score}/${q.total}` : ''}</small></span>
      </a></li>`;
    }).join('')}
  </ol>
  <p class="reset-wrap"><button class="link" id="reset">Borrar mi progreso</button></p>`;
}

export function dayView(store, n) {
  const d = DAYS[n - 1];
  const doneNow = store.isDayDone(n);
  const prev = n > 1 ? `<a class="btn" href="#/dia/${n - 1}">← Día ${n - 1}</a>` : '<span></span>';
  const next = n < TOTAL_DAYS ? `<a class="btn" href="#/dia/${n + 1}">Día ${n + 1} →</a>` : '<span></span>';
  return `
  <article class="day">
    <p class="eyebrow">Día ${n} de ${TOTAL_DAYS} · ~${d.minutes} min</p>
    <h1>${d.title}</h1>
    <div class="goals"><strong>Hoy aprenderás a…</strong><ul>${d.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div>

    <h2>📖 Teoría</h2>
    ${d.sections.map((s) => `<section class="card"><h3>${s.h}</h3>${s.html}</section>`).join('')}

    <h2>💻 Código</h2>
    ${d.code.map((c) => codeBlock(c.title, c.py, c.lang)).join('')}

    <h2>🛠️ Ejercicio</h2>
    <section class="card exercise">
      <p>${d.exercise.statement}</p>
      <details><summary>💡 Pista</summary><p>${d.exercise.hint}</p></details>
      <details><summary>✅ Ver solución</summary>${codeBlock('Solución', d.exercise.solution)}</details>
    </section>

    <h2>🧠 Mini-test</h2>
    <form class="quiz" data-day="${n}">
      ${d.quiz.map((q, i) => `
        <fieldset class="card q" data-answer="${q.answer}">
          <legend>${i + 1}. ${escapeHtml(q.q)}</legend>
          ${q.options.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> <span>${escapeHtml(o)}</span></label>`).join('')}
          <p class="why" hidden>${escapeHtml(q.why)}</p>
        </fieldset>`).join('')}
      <button class="btn primary" type="submit">Corregir</button>
      <p class="score" aria-live="polite"></p>
    </form>

    <button class="btn ${doneNow ? '' : 'primary'} complete" id="toggle-day" data-day="${n}">
      ${doneNow ? '✓ Día completado (desmarcar)' : 'Marcar día como completado'}
    </button>
    <nav class="pager">${prev}${next}</nav>
  </article>`;
}

export function questionsView(store, filter) {
  const list = QUESTIONS.filter((q) =>
    (filter.topic === 'Todas' || q.topic === filter.topic) && (!filter.review || !store.isKnown(q.id)));
  const known = QUESTIONS.filter((q) => store.isKnown(q.id)).length;
  return `
  <h1>Preguntas de entrevista</h1>
  <p class="muted">Responde en voz alta antes de abrir la respuesta. ${known}/${QUESTIONS.length} dominadas.</p>
  <div class="chips" role="group" aria-label="Filtrar por tema">
    ${['Todas', ...TOPICS].map((t) => `<button class="chip ${filter.topic === t ? 'on' : ''}" data-topic="${t}">${t}</button>`).join('')}
  </div>
  <label class="switch"><input type="checkbox" id="only-review" ${filter.review ? 'checked' : ''}> Solo las que tengo que repasar</label>
  <div class="qlist">
    ${list.length ? list.map((q) => `
      <details class="card qa ${store.isKnown(q.id) ? 'known' : ''}">
        <summary><span class="tag">${q.topic}</span> ${escapeHtml(q.q)}</summary>
        <div class="answer">${q.a}</div>
        <button class="btn small known-btn" data-known="${q.id}">${store.isKnown(q.id) ? '↺ Volver a repasar' : '✓ La sé'}</button>
      </details>`).join('') : '<p class="empty">🎉 No queda ninguna por repasar en este tema.</p>'}
  </div>`;
}

export function cheatView() {
  return `
  <h1>Chuleta</h1>
  <p class="muted">Para repasar justo antes de la entrevista.</p>
  <section class="card">${CHEAT_HTML}</section>
  ${CHEAT.map((c) => codeBlock(c.title, c.py)).join('')}`;
}
