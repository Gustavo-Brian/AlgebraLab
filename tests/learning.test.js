import test from 'node:test';
import assert from 'node:assert/strict';
import { trails } from '../src/trails.js';
import { choose, fresh, restore, retry, score } from '../src/progress.js';

// Expected results are independent of option positions and of the app's scoring.
const expected = [
  ['x = −3', 'x = −7', String(36 / 3), 'Impossível'],
  ['x = 3', 'Paralelas distintas', 'x = 8/3', 'SPI'],
  ['x > 3', 'O sinal é invertido', 'x ≤ 2', '−1 ≤ x < 4'],
  [String(2 * 3 - 4), '−3', '2°', 'a < 0'],
  [String(5 ** 2 - 4 * 6), 'Nenhuma raiz real', 'x = ±3', 'c/a'],
  ['Baixo', 'x = 2', '−1 < x < 2', String(3 ** 2 - 6 * 3 + 10)],
  ['Excluir os valores que anulam os denominadores', 'x = 8 ou x = −2', 'x = 5',
    'Elevar ao quadrado pode gerar raízes estranhas'],
  [`x = ${Math.log2(32)}`, String(Math.log2(8)), 'log(a) + log(b)', String(10 ** 2)],
];

for (const [i, trail] of trails.entries()) {
  test(`lesson ${i + 1} has four unique choices and the reviewed solutions`, () => {
    assert.equal(trail.id, i + 1);
    assert.equal(trail.quiz.length, 4);
    for (const [index, q] of trail.quiz.entries()) {
      assert.equal(q.opts.length, 4);
      assert.equal(new Set(q.opts).size, 4);
      assert.equal(q.opts[q.ans], expected[i][index]);
      assert.ok(q.exp.trim().length > 0);
      for (const option of q.opts.keys()) {
        const state = fresh();
        choose(state, trail, index, option);
        assert.equal(score(state, trail).correct, Number(q.opts[option] === expected[i][index]));
      }
    }
  });
}

test('the key uses all four positions equally', () => {
  assert.equal(trails.length, 8);
  const counts = [0, 0, 0, 0];
  for (const q of trails.flatMap(t => t.quiz)) counts[q.ans]++;
  assert.deepEqual(counts, [8, 8, 8, 8]);
});

const [first, second] = trails;
test('a wrong choice of zero survives reload and cannot be overwritten', () => {
  const state = fresh();
  assert.equal(choose(state, first, 0, 0), true);
  const saved = restore(JSON.stringify(state)).state;
  assert.equal(saved.answers[1][0], 0);
  assert.equal(choose(saved, first, 0, first.quiz[0].ans), false);
  assert.deepEqual(score(saved, first), { answered: 1, correct: 0, complete: false });
});

test('completion requires every answer, retry only clears this lesson', () => {
  const state = fresh();
  for (const t of [first, second]) {
    t.quiz.forEach((q, i) => {
      assert.equal(score(state, t).complete, false);
      choose(state, t, i, q.ans);
    });
  }
  assert.equal(score(state, first).complete, true);
  retry(state, first);
  assert.equal(score(state, first).answered, 0);
  assert.equal(score(state, second).complete, true);
});

test('invalid arguments cannot score', () => {
  const state = fresh();
  for (const n of [-1, 4, 0.5, '1', true, null, undefined]) {
    assert.equal(choose(state, first, 0, n), false);
    assert.equal(choose(state, first, n, 0), false);
  }
  assert.deepEqual(state, fresh());
});

test('legacy booleans preserve known successes and reopen unrecoverable mistakes', () => {
  const old = { answers: { 1: { 0: true, 1: false }, 2: {0:true,1:true,2:true,3:true} }, completed: { 1: true } };
  const { state, message } = restore(JSON.stringify(old));
  assert.ok(message);
  assert.deepEqual(state.answers[1], { 0: first.quiz[0].ans });
  assert.equal(score(state, first).complete, false);
  assert.equal(score(state, second).complete, true);
});

test('a damaged or missing record starts safely', () => {
  for (const raw of [null, '', '{', 'null', 'false', '42', '[]', '{"answers": null}']) {
    assert.deepEqual(restore(raw).state, fresh());
  }
});

test('invalid keys, fake completions and bad indices are ignored individually', () => {
  const { state, message } = restore('{"version":2,"trail":99,"view":"?","answers":{"1":{"0":0,"1":4,"2":true,"3":"2","99":1,"constructor":2},"2":[],"__proto__":{"0":0}},"completed":{"1":true}}');
  assert.ok(message);
  assert.deepEqual(state, { ...fresh(), answers: { 1: { 0: 0 } } });
});

test('an unknown schema is protected from overwriting', () => {
  assert.equal(restore('{"version":42}').readonly, true);
});
