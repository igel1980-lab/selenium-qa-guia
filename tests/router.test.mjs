import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRoute, daysUntil } from '../js/router.js';

test('rutas válidas', () => {
  assert.deepEqual(parseRoute('#/dia/3'), { name: 'day', n: 3 });
  assert.deepEqual(parseRoute('#/preguntas'), { name: 'questions' });
  assert.deepEqual(parseRoute('#/chuleta'), { name: 'cheat' });
  assert.deepEqual(parseRoute(''), { name: 'home' });
});

test('rutas desconocidas -> home', () => {
  assert.deepEqual(parseRoute('#/dia/9'), { name: 'home' });
  assert.deepEqual(parseRoute('#/dia/0'), { name: 'home' });
  assert.deepEqual(parseRoute('#/dia/abc'), { name: 'home' });
  assert.deepEqual(parseRoute('#/xyz'), { name: 'home' });
});

test('daysUntil', () => {
  assert.equal(daysUntil('2026-12-09', '2026-12-16'), 7);
  assert.equal(daysUntil('2026-12-16', '2026-12-16'), 0);
  assert.equal(daysUntil('2026-12-20', '2026-12-16'), -4);
});
