import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const script = join(import.meta.dirname, 'check-map.mjs');
const COLOUR = { user: '4', app: '5', doc: '3', guess: '1' };

const group = {
  id: 'g-problems',
  type: 'group',
  label: 'Problems',
  x: 0,
  y: 1000,
  width: 4800,
  height: 400,
};

function check({ cards, edges = [], vault = 'docs', groups = [group] }) {
  const repo = mkdtempSync(join(tmpdir(), 'journey-'));
  const dir = join(repo, 'docs/journeys/x');
  try {
    for (const d of ['screens', 'interviews'])
      mkdirSync(join(dir, d), { recursive: true });
    for (const f of ['screens/1.png', 'interviews/p1.md', 'interviews/p2.md', '../../prd.md'])
      writeFileSync(join(dir, f), '');
    writeFileSync(
      join(dir, '../product.md'),
      `---\nvault: ${vault} # x\n---\n`,
    );
    const nodes = cards.map((c, i) => ({
      type: 'text',
      x: i * 480,
      y: 0,
      width: 400,
      height: 100,
      color: COLOUR[c.text?.match(/— (\w+)/)?.[1]],
      ...c,
    }));
    writeFileSync(
      join(dir, 'map.canvas'),
      JSON.stringify({ nodes: [...groups, ...nodes], edges }),
    );
    const run = spawnSync(process.execPath, [script, dir], {
      encoding: 'utf8',
    });
    return run.status === 0 ? 'ok' : run.stderr;
  } finally {
    rmSync(repo, { recursive: true });
  }
}
const problem = (id, first, evidence = 'app: busy') => ({
  id,
  y: 1100,
  text: `**${first}**\nx\n\n— ${evidence}`,
});
const to = (...ids) =>
  ids.map((id) => ({ id: `e-${id}`, fromNode: 's1-hurts-1', toNode: id }));
const hurts = { id: 's1-hurts-1', text: 'A\n\n— user: p1' };

test('a sound map passes, whichever folder is the vault', () => {
  const cards = [
    { id: 'h-1', text: 'Stage' },
    hurts,
    { id: 'b', text: 'B\n\n— app: busy, offline' },
    { id: 'c', text: 'C\n\n— doc: docs/prd.md' },
    { id: 'd', text: 'D\n\n— guess' },
    problem('p', '1 · P0 · Often 1'),
    problem('q', '2 · P1 · Often 3'),
    problem('r', 'Solved · P1'),
  ];
  const shot = (file) => ({ id: 's', type: 'file', file });
  const edges = to('p', 'q');
  assert.equal(
    check({ cards: [...cards, shot('journeys/x/screens/1.png')], edges }),
    'ok',
  );
  assert.equal(
    check({
      cards: [...cards, shot('docs/journeys/x/screens/1.png')],
      edges,
      vault: '.',
    }),
    'ok',
  );
  for (const vault of ['"docs"', "'docs'"])
    assert.equal(
      check({ cards: [shot('journeys/x/screens/1.png')], vault }),
      'ok',
    );
});

test('refuses: no vault named, no Problems group', () => {
  assert.match(check({ cards: [hurts], vault: '' }), /names no vault/);
  assert.match(check({ cards: [hurts], groups: [] }), /no group labelled/);
});

test('on a tie, more people come first', () => {
  const ranked = (first, second) =>
    check({
      cards: [
        hurts,
        problem('p', '1 · P1 · Often 3', first),
        problem('q', '2 · P1 · Often 3', second),
      ],
      edges: to('p', 'q'),
    });
  assert.equal(ranked('user: p1, p2', 'user: p1'), 'ok');
  assert.equal(ranked('user: p1', 'app: busy'), 'ok');
  assert.match(ranked('user: p1', 'user: p1, p2'), /outranks p/);
  assert.match(ranked('app: busy, offline', 'user: p1'), /outranks p/);
});

for (const [name, cards, edges, message] of [
  ['no evidence', [{ id: 'a', text: 'A' }], [], /not its evidence/],
  ['missing note', [{ id: 'a', text: 'A\n\n— user: p9' }], [], /no interview/],
  ['missing doc', [{ id: 'a', text: 'A\n\n— doc: docs/no.md' }], [], /no doc/],
  ['no source', [{ id: 'a', text: 'A\n\n— app' }], [], /names no source/],
  ['wrong colour', [{ ...hurts, color: '1' }], [], /are colour/],
  ['missing file', [{ id: 's', type: 'file', file: 'no.png' }], [], /no file/],
  ['dangling arrow', [hurts], to('zz'), /missing card zz/],
  ['overlap', [hurts, { ...hurts, id: 'b', x: 10 }], [], /overlaps/],
  ['same id twice', [hurts, hurts], [], /used twice/],
  ['no arrow in', [problem('p', '1 · P0 · Often 1')], [], /no arrow from/],
  [
    'an arrow from a card that is not Hurts',
    [{ ...hurts, id: 's1-does-1' }, problem('p', '1 · P0 · Often 1')],
    [{ id: 'e', fromNode: 's1-does-1', toNode: 'p' }],
    /no arrow from/,
  ],
  ['a problem with no rank', [hurts, problem('p', 'P1 · Often 3')], to('p'), /first line/],
  ['Solved with no grade', [hurts, problem('p', 'Solved')], to('p'), /first line/],
  ['P3', [hurts, problem('p', '1 · P3 · Often 1')], to('p'), /first line/],
  [
    'a guess ranked as a problem',
    [hurts, { id: 'p', text: '**1 · P0 · Often 1**\nx\n\n— guess' }],
    to('p'),
    /needs user or app/,
  ],
  [
    'a daily annoyance above a blocker',
    [hurts, problem('p', '1 · P2 · Often 3'), problem('q', '2 · P0 · Often 1')],
    to('p', 'q'),
    /outranks p/,
  ],
  [
    'a gap in the ranks',
    [hurts, problem('p', '2 · P0 · Often 1')],
    to('p'),
    /expected 1/,
  ],
])
  test(`refuses: ${name}`, () =>
    assert.match(check({ cards, edges }), message));
