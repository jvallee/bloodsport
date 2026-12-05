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
