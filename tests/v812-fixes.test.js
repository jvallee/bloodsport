import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession } from '../scripts/play-text.js';
import { ENDING_SCENES } from '../src/dialogue.js';

// 8.1.2: fixes from the 8.1 playtests.

test('8.1.2: the text client plays the ending scene once, and stops promising tournaments after the career ends', () => {
  const s = createSession(4242);
  s.run.favor = 0;
  s.run.status = 'lost';
  s.run.endReason = 'The Emperor\'s Favour is gone.';
  const out = s.exec('look');
  const firstLine = ENDING_SCENES.favour.find((b) => b.text)?.text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
  assert.ok(firstLine && out.includes(firstLine), 'the ending scene is shown');
  assert.match(out, /They come for you at dawn/);
  assert.doesNotMatch(out, /Coming up in/);
  assert.doesNotMatch(out, /Next tournament in/);
  const again = s.exec('look');
  assert.ok(!again.includes(firstLine), 'the ending plays once');
});

test('8.1.2: the cousin is the same kind as the fighter who asks, and the plea is dropped once he is bought', async () => {
  const { COUSIN } = await import('../src/data.js');
  const { createRun, recruit, buildRoom, cousinWeek } = await import('../src/run.js');
  for (const seed of [2, 5, 11, 909]) {
    const run = createRun(seed);
    run.gold = 80;
    const a = recruit(run, run.market[0].id);
    run.topTier = COUSIN.fromTier;
    cousinWeek(run);
    run.prestigeLevel = Math.max(run.prestigeLevel, 4);
    buildRoom(run, 'liaison');
    const cousin = run.liaisonOffers.find((f) => f.id === run.cousin.f);
    assert.equal(cousin.kind, a.kind, `seed ${seed}: ${a.name}'s cousin shares their kind`);
    assert.ok((run.talk ?? []).some((t) => t.key === 'cousin-found'));
    recruit(run, cousin.id);
    assert.ok(!(run.talk ?? []).some((t) => t.key === 'cousin-found'), 'no stale "there isn\'t much time" after he is saved');
    assert.ok((run.talk ?? []).some((t) => t.key === 'cousin-saved'));
  }
});

test('8.1.2: in a fight the cards show this round\'s Speed, the gauge shows the Power gap before Round 1, and the chance names its round', async () => {
  const { createMatch, playRound } = await import('../src/fight.js');
  const { createRng } = await import('../src/rng.js');
  const { fightView } = await import('../src/ui/fightView.js');
  const { roundStats } = await import('../src/explain.js');
  const { blank } = await import('./helpers.js');
  const a = blank({ id: 'a', name: 'Torq', power: 11, speed: 3 });
  const b = blank({ id: 'b', name: 'Opimia', power: 9, speed: 3, gear: { armor: null, weapon: null, offhand: null } });
  const m = createMatch({ a, b, rng: createRng(3) });
  m.b.boosts = [{ speed: 3, round: 1, name: 'Test haste' }];
  const stats = roundStats(m);
  const html = fightView(m, { animateRound: 0 }, { name: 'Test', tier: 1, buyIn: 1 });
  const speeds = [...html.matchAll(/class="badge speed[^"]*"[^>]*>[\s\S]*?<b>(\d+)<\/b>/g)].map((x) => Number(x[1]));
  assert.deepEqual(speeds.slice(0, 2), [stats.A.speed, stats.B.speed], 'the Speed badges match the round\'s Speed');
  const gap = Math.max(-10, Math.min(10, stats.A.power - stats.B.power));
  assert.match(html, new RegExp(`Power Delta ${gap > 0 ? '\\+' : ''}${gap}`), 'before Round 1 the gauge shows the gap, not 0');
  playRound(m, { stance: 'steady' });
  const after = fightView(m, { animateRound: 0 }, { name: 'Test', tier: 1, buyIn: 1 });
  assert.match(after, /Round 1 chance/);
});

test('8.1.2: a loss in close rounds is not called "an even fight" when the fighter was favoured', async () => {
  const { adviceFor } = await import('../src/narrate.js');
  const m = {
    a: { f: { name: 'Torq' } }, b: { f: { name: 'Opimia' } }, debuff: null, preMatch: [],
    result: { winner: 'B', reason: 'rounds' },
    rounds: [{ delta: 1, win: { chance: 55000 }, checks: [] }, { delta: 1, win: { chance: 52000 }, checks: [] }],
  };
  const text = adviceFor(m);
  assert.doesNotMatch(text, /even fight/i);
  assert.match(text, /close/i);
  assert.match(text, /5\d%/);
});
