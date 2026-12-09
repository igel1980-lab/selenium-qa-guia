import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore, DEFAULT_INTERVIEW } from '../js/store.js';

function memStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
    removeItem: (k) => { delete data[k]; },
    _data: data,
  };
}

test('storage que lanza no rompe la app', () => {
  const bad = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  const s = createStore(bad);
  assert.deepEqual(s.get().days, []);
  assert.doesNotThrow(() => s.toggleDay(1));
  assert.equal(s.isDayDone(1), true);
});

test('sin storage (null) funciona en memoria', () => {
  const s = createStore(null);
  s.toggleKnown('q1');
  assert.equal(s.isKnown('q1'), true);
});

test('JSON corrupto -> estado por defecto', () => {
  const s = createStore(memStorage({ 'selenium-qa-guia': '{nope' }));
  assert.deepEqual(s.get(), { days: [], quiz: {}, known: [], interviewDate: DEFAULT_INTERVIEW });
});

test('toggleDay doble vuelve al estado inicial y persiste', () => {
  const st = memStorage();
  const s = createStore(st);
  s.toggleDay(3);
  assert.equal(createStore(st).isDayDone(3), true);
  s.toggleDay(3);
  assert.equal(createStore(st).isDayDone(3), false);
});

test('setQuiz y setInterviewDate persisten', () => {
  const st = memStorage();
  const s = createStore(st);
  s.setQuiz(2, 4, 5);
  s.setInterviewDate('2026-12-18');
  const s2 = createStore(st);
  assert.deepEqual(s2.get().quiz[2], { score: 4, total: 5 });
  assert.equal(s2.get().interviewDate, '2026-12-18');
});

test('reset limpia todo', () => {
  const s = createStore(memStorage());
  s.toggleDay(1); s.reset();
  assert.deepEqual(s.get().days, []);
});

test('fecha por defecto es 2026-12-16', () => {
  assert.equal(DEFAULT_INTERVIEW, '2026-12-16');
});
