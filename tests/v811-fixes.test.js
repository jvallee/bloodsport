import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRun, resolveDialogueTree, ensureDialogueState, reactionLine } from '../src/run.js';
import { getStaffActor } from '../src/dialogueTrees.js';
import { applyGameAction } from '../src/game.js';
import { Refused } from '../src/errors.js';
import { createSession } from '../scripts/play-text.js';

// 8.1.1 (from the 8.1.0 review): the reaction must describe what actually happened.

test('8.1.1: on a topic\'s cooldown the reply reports no feeling and says nothing changes this month', () => {
  const run = createRun(91, { companions: ['orc'] });
  const orc = run.roster.find((f) => f.coreId === 'orc');
  const first = applyGameAction({ run }, 'talk-choice', { id: orc.id, scene: 'ask_arena', choice: 'ask_draw>promise_drill' });
  assert.equal(first.onCooldown, false);
  assert.ok((first.feel.trust ?? 0) !== 0 || (first.feel.morale ?? 0) !== 0, 'the first time, the feeling is real');
  const trust = orc.dialogue.trust;
  const again = applyGameAction({ run }, 'talk-choice', { id: orc.id, scene: 'ask_arena', choice: 'ask_draw>promise_drill' });
  assert.equal(orc.dialogue.trust, trust);
  assert.equal(again.onCooldown, true);
  assert.deepEqual(again.feel, {}, 'no feeling is reported when nothing changed');
  assert.match(reactionLine(orc.name, again.feel, { onCooldown: true }), /nothing changes this month/i);
});

test('8.1.1: staff on cooldown report no feeling either, kind or careless', () => {
  const run = createRun(92);
  const id = 'staff:steward';
  applyGameAction({ run }, 'talk-choice', { id, scene: 'staff_steward_ledger', choice: 'ask_steward_worry>steward_tribute_ready' });
  const careless = applyGameAction({ run }, 'talk-choice', { id, scene: 'staff_steward_ledger', choice: 'ask_steward_worry>steward_tribute_later' });
  assert.equal(careless.onCooldown, true);
  assert.deepEqual(careless.feel, {});
  assert.ok(getStaffActor(id));
});

test('8.1.1: a question cannot be sent as a final reply; the exchange must be finished', () => {
  const run = createRun(93, { companions: ['android'] });
  const f = run.roster.find((x) => x.coreId === 'android');
  ensureDialogueState(f);
  assert.throws(() => applyGameAction({ run }, 'talk-choice', { id: f.id, scene: 'hub', choice: 'ask_past' }), Refused);
  assert.ok(!f.dialogue.seen.includes('ask_past'), 'the once-only past reward is not spent');
  assert.throws(() => applyGameAction({ run }, 'talk-choice', { id: f.id, scene: 'ask_arena', choice: 'ask_draw' }), Refused);
  assert.throws(() => applyGameAction({ run }, 'talk-choice', { id: 'staff:doctor', scene: 'staff_doctor_wounds', choice: 'ask_doctor_worry' }), Refused);
  // The finished path still works.
  const t0 = f.dialogue.trust;
  applyGameAction({ run }, 'talk-choice', { id: f.id, scene: 'hub', choice: 'ask_past>honour_past' });
  assert.ok(f.dialogue.trust > t0);
  assert.ok(resolveDialogueTree(run, f, 'hub'));
});

test('8.1.1: the text client says when a topic is on its cooldown', () => {
  const s = createSession({ seed: 9 });
  s.exec('draft orc');
  assert.match(s.exec('talk orc ask_arena ask_draw>beat_them'), /\(Varok seems to appreciate that\.\)/);
  assert.match(s.exec('talk orc ask_arena ask_draw>beat_them'), /nothing changes this month/i);
});

test('8.1.1: fighting in an arena that is not open is a rule refusal, not a crash', () => {
  const run = createRun(94);
  const state = { run };
  assert.throws(() => applyGameAction(state, 'fight', { id: run.roster[0]?.id ?? 'x', tier: 3 }), Refused);
});

test('8.1.1: Suspicion still shows on a reply button before you choose; feelings stay hidden', async () => {
  const { formatChoiceEffects } = await import('../src/ui/views.js');
  assert.match(formatChoiceEffects({ suspicion: 3, trust: 2 }), /Suspicion/i);
  assert.doesNotMatch(formatChoiceEffects({ suspicion: 3, trust: 2 }), /Trust/);
});

test('8.1.1: the talk window doesn\'t repeat the greeting\'s replies as chips, and marks topics already talked over', async () => {
  const { talkModal } = await import('../src/ui/views.js');
  const run = createRun(95, { companions: ['orc'] });
  const orc = run.roster.find((f) => f.coreId === 'orc');
  const hub = talkModal(run, { fighterId: orc.id, sceneId: 'hub' });
  assert.doesNotMatch(hub, /class="chip talk-topic[^"]*" data-action="talk-topic" data-id="[^"]+" data-scene="ask_arena"/);
  assert.match(hub, /data-action="talk-step" data-path="ask_arena"/);
  assert.doesNotMatch(hub, /talked this month/);
  applyGameAction({ run }, 'talk-choice', { id: orc.id, scene: 'ask_arena', choice: 'less_talk' });
  const after = talkModal(run, { fighterId: orc.id, sceneId: 'hub' });
  assert.match(after, /talked this month/);
  const onTopic = talkModal(run, { fighterId: orc.id, sceneId: 'ask_room' });
  assert.match(onTopic, /data-scene="ask_arena"[^>]*>[^<]*<small class="talk-recent">· talked this month/);
  const replied = talkModal(run, { fighterId: orc.id, sceneId: 'ask_room', response: { text: 'Ha.', effects: {}, feel: {} } });
  assert.match(replied, /Talk about something else/);
});
