import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DAYS } from '../content/days.js';
import { QUESTIONS, TOPICS } from '../content/questions.js';

test('7 días numerados 1..7', () => {
  assert.deepEqual(DAYS.map((d) => d.n), [1, 2, 3, 4, 5, 6, 7]);
});

for (const d of DAYS) {
  test(`día ${d.n} completo`, () => {
    assert.ok(d.title && d.minutes > 0);
    assert.ok(d.goals.length >= 2);
    assert.ok(d.sections.length >= 1 && d.sections.every((s) => s.h && s.html));
    assert.ok(d.code.length >= 1 && d.code.every((c) => c.title && c.py));
    assert.ok(d.exercise.statement && d.exercise.hint && d.exercise.solution);
    assert.ok(d.quiz.length >= 4 && d.quiz.length <= 6, `quiz ${d.quiz.length}`);
    for (const q of d.quiz) {
      assert.ok(q.q && q.why && q.options.length >= 2);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length);
    }
  });
}

test('sin API antigua de Selenium 3', () => {
  const all = DAYS.flatMap((d) => [...d.code.map((c) => c.py), d.exercise.solution]).join('\n');
  assert.ok(!/find_elements?_by_/.test(all));
});

test('banco de preguntas >= 50, ids únicos, temas válidos', () => {
  assert.ok(QUESTIONS.length >= 50, `solo ${QUESTIONS.length}`);
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, QUESTIONS.length);
  for (const q of QUESTIONS) {
    assert.ok(TOPICS.includes(q.topic), q.topic);
    assert.ok(q.q && q.a);
  }
});
