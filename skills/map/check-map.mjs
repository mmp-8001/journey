// Checks what a reader of map.canvas cannot see at a glance: broken links,
// overlapping cards, and cards whose evidence is missing or does not exist.
// Usage: node check-map.mjs docs/journeys/<person>
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const dir = resolve(process.argv[2] ?? '.');
const repo = resolve(dir, '../../..');
const product = readFileSync(join(dir, '../product.md'), 'utf8');
const vaultName = product.match(
  /^vault:[ \t]*(["']?)([^\s#"'][^#"'\r\n]*?)\1[ \t]*(?:#.*)?$/m,
)?.[2];
if (!vaultName) {
  console.error('docs/journeys/product.md names no vault');
  process.exit(1);
}
const vault = join(repo, vaultName);
const COLOUR = { user: '4', app: '5', doc: '3', guess: '1' };
const PASSES = ['empty', 'busy', 'offline'];

const { nodes = [], edges = [] } = JSON.parse(
  readFileSync(join(dir, 'map.canvas'), 'utf8'),
);
const problems = [];
const ranked = [];
const bad = (id, why) => problems.push(`${id}: ${why}`);

if (!nodes.length) bad('map.canvas', 'has no cards');

const ids = new Set();
for (const { id } of [...nodes, ...edges]) {
  if (!id || ids.has(id)) bad(id, 'id is missing or used twice');
  ids.add(id);
}

const nodeIds = new Set(nodes.map((n) => n.id));
for (const e of edges)
  for (const end of [e.fromNode, e.toNode])
    if (!nodeIds.has(end)) bad(e.id, `arrow points at missing card ${end}`);

const overlap = (a, b) =>
  a.x < b.x + b.width &&
  b.x < a.x + a.width &&
  a.y < b.y + b.height &&
  b.y < a.y + a.height;

const problemGroup = nodes.find(
  (n) => n.type === 'group' && n.label === 'Problems',
);
if (!problemGroup) bad('map.canvas', 'has no group labelled Problems');

for (const n of nodes) {
  if (![n.x, n.y, n.width, n.height].every(Number.isInteger))
    bad(n.id, 'x, y, width and height must be whole numbers');
  if (n.type === 'file' && !(n.file && existsSync(join(vault, n.file))))
    bad(n.id, `no file at ${n.file} in the vault, ${vaultName}`);
  if (n.type === 'text' && !n.id?.startsWith('h-')) checkEvidence(n);
}

function checkEvidence(n) {
  const last = (n.text ?? '').trimEnd().split('\n').at(-1);
  const [, kind, source] =
    last.match(/^— (user|app|doc|guess)(?:: (.+))?$/) ?? [];
  if (!kind) return bad(n.id, 'last line is not its evidence');
  if (n.color !== COLOUR[kind])
    bad(n.id, `${kind} cards are colour "${COLOUR[kind]}"`);
  const isProblem =
    /^\*\*\d/.test(n.text) || (problemGroup && overlap(n, problemGroup));
  if (isProblem && !/^\*\*Solved · P[0-2]\*\*(\n|$)/.test(n.text)) {
    checkRank(n, kind === 'user' ? source : undefined);
    if (kind !== 'user' && kind !== 'app')
      bad(n.id, 'a problem needs user or app evidence');
    if (!edges.some((e) => e.toNode === n.id && /-hurts-/.test(e.fromNode)))
      bad(n.id, 'no arrow from a Hurts card leads to this problem');
  }
  if (kind === 'guess') return;
  if (!source) return bad(n.id, `${kind} names no source`);
  for (const s of source.split(',').map((part) => part.trim())) {
    if (kind === 'user' && !existsSync(join(dir, 'interviews', `${s}.md`)))
      bad(n.id, `no interview note ${s}`);
    if (kind === 'app' && !PASSES.includes(s)) bad(n.id, `no such pass ${s}`);
    if (kind === 'doc' && !existsSync(join(repo, s)))
      bad(n.id, `no doc at ${s}`);
  }
}

// Ranked cards read "**1 · P0 · Often 3**": the grade orders them, then Often,
// then how many people hit it. App evidence counts nobody, so user goes first.
function checkRank(n, people) {
  const [, rank, grade, often] =
    n.text.match(/^\*\*(\d+) · P([0-2]) · Often ([1-3])\*\*/) ?? [];
  if (!rank) return bad(n.id, 'first line is not "**1 · P0 · Often 3**"');
  const hit = people ? new Set(people.split(',').map((p) => p.trim())).size : 0;
  ranked.push({ id: n.id, rank: +rank, order: [+grade, -often, -hit] });
}
const compare = (a, b) =>
  a.order.map((v, i) => v - b.order[i]).find((d) => d) ?? 0;
ranked.sort((a, b) => a.rank - b.rank);
ranked.forEach((p, i) => {
  if (p.rank !== i + 1) bad(p.id, `ranked ${p.rank}, expected ${i + 1}`);
  if (i && compare(p, ranked[i - 1]) < 0)
    bad(p.id, `outranks ${ranked[i - 1].id}, which is ranked above it`);
});

const cards = nodes.filter((n) => n.type !== 'group');
cards.forEach((a, i) => {
  for (const b of cards.slice(i + 1))
    if (overlap(a, b)) bad(a.id, `overlaps ${b.id}`);
});

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`ok: ${cards.length} cards, ${edges.length} arrows`);
