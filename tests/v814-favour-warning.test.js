// 8.1.4: a playtester was executed after losing to the same Boss again and again without seeing it coming. Before a
// fight with your top arena's Boss, the page and the text client say what a loss does to Favour, and a fighter sent
// when a loss would end the career is sent only after a yes. No numbers change.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRun, recruit, advanceToTournament, boutFor, bossLossFavor } from '../src/run.js';
import { bossFavorRisk } from '../src/explain.js';

// A run at fight day with the Dirt Pits' Boss Tournament open.
function atBoss(favor) {
  const run = createRun(3);
  const f = recruit(run, run.market[0].id);
  run.arenas[1].stage = 2;
  advanceToTournament(run);
  run.favor = favor;
  const bout = boutFor(run, 1);
  assert.ok(bout.boss && bout.top, 'the top arena is at its Boss');
  return { run, f, bout, loss: -bossLossFavor(1, run) };
}

test('8.1.4: no Favour warning away from your top arena\'s Boss', () => {
  const run = createRun(3);
  recruit(run, run.market[0].id);
  advanceToTournament(run);
  assert.equal(boutFor(run, 1).boss, false);
  assert.equal(bossFavorRisk(run, 1), null);
});

test('8.1.4: with Favour to spare, the Boss stakes say what a loss leaves', () => {
  const { run, loss } = atBoss(50);
  const r = bossFavorRisk(run, 1);
  assert.equal(r.ends, false);
  assert.equal(r.tone, 'info');
  assert.equal(r.after, 50 - loss);
  assert.match(r.text, new RegExp(`You have 50 Favour; losing to the Boss leaves ${50 - loss}\\.`));
});

test('8.1.4: when one more loss after this would end the career, it says so', () => {
  const { run, loss } = atBoss(0);
  run.favor = loss + 3; // a loss leaves 3, and the next would end it
  const r = bossFavorRisk(run, 1);
  assert.equal(r.ends, false);
  assert.equal(r.tone, 'warn');
  assert.match(r.text, /leaves 3, and one more loss after that ends the career/);
});

test('8.1.4: when a loss would end the career, it says so plainly', () => {
  const { run, loss } = atBoss(0);
  run.favor = loss; // exactly 0 after a loss is execution
  const r = bossFavorRisk(run, 1);
  assert.equal(r.ends, true);
  assert.equal(r.tone, 'bad');
  assert.match(r.text, new RegExp(`A loss here ends the career: you have ${loss} Favour and losing to the Boss costs ${loss}\\.`));
});

test('8.1.4: it counts how often this Boss has beaten you', () => {
  const { run } = atBoss(60);
  run.history.push({ week: 1, tier: 1, boss: true, top: true, won: false }, { week: 2, tier: 1, boss: true, top: true, won: false }, { week: 3, tier: 2, boss: true, won: false }, { week: 4, tier: 1, boss: true, won: true });
  assert.match(bossFavorRisk(run, 1).text, /This Boss has beaten you 2 times\./);
  run.history.pop();
  run.history.splice(1, 2);
  assert.match(bossFavorRisk(run, 1).text, /This Boss has beaten you once\./);
});

test('8.1.4: the arena shows the warning, and a Send that would end the career is red and asks first', async () => {
  const { arenaBlock, sendButton } = await import('../src/ui/views.js');
  const odds = () => ({ win: 0.5, injury: 0.2, death: 0 });
  const { run, f, bout, loss } = atBoss(0);
  run.favor = loss;
  const html = arenaBlock(run, 1, odds);
  assert.match(html, /class="warn favour-risk ends"[^>]*>⚖ A loss here ends the career/);
  const send = sendButton(run, f, 1, bout, { death: 'Low' });
  assert.match(send, /btn danger small/);
  assert.match(send, /data-risk="favor"/);
  assert.match(send, /career at stake/);
  const both = sendButton(run, f, 1, bout, { death: 'High' });
  assert.match(both, /data-risk="death favor"/);
  run.favor = 80;
  assert.doesNotMatch(sendButton(run, f, 1, bout, { death: 'Low' }), /data-risk/);
  assert.match(arenaBlock(run, 1, odds), /class="sub favour-risk"[^>]*>⚖ You have 80 Favour/);
});

test('8.1.4: the page asks before a fight that could end the career (both risks named when both apply)', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /risks\.includes\('favor'\)/);
  assert.match(main, /a loss here ends the career/i);
});

test('8.1.4: the text client prints the Boss Favour line', async () => {
  const { createSession } = await import('../scripts/play-text.js');
  const s = createSession(3, { oddsSamples: 20 });
  s.run.favor = 50;
  s.run.arenas[1].stage = 2;
  const out = s.exec('look');
  assert.match(out, /⚖ You have 50 Favour; losing to the Boss leaves/);
});
