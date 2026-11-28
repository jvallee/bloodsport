import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createRun, draftCompanion, createFighter, resolveDialogueTree, applyDialogueChoice, resolveChoicePath, ensureDialogueState,
} from '../src/run.js';
import { hubTopicReplies, getStaffActor } from '../src/dialogueTrees.js';
import { createSession } from '../scripts/play-text.js';
import { createRng } from '../src/rng.js';
import { applyGameAction } from '../src/game.js';
import { talkModal, reactionLine, formatChoiceEffects } from '../src/ui/views.js';

const KINDS = ['human', 'basa', 'orc', 'android', 'elf', 'vampire'];
const COMPANIONS = ['unit91', 'basa', 'orc', 'android', 'elf'];
const TOPICS = ['ask_arena', 'ask_room', 'ask_past'];

test('8.1: every everyday topic is a real exchange: close warmly, close bluntly, or ask and answer again', () => {
  for (const coreId of COMPANIONS) {
    const run = createRun(81);
    const f = draftCompanion(run, coreId);
    for (const topic of TOPICS) {
      const tree = resolveDialogueTree(run, f, topic);
      assert.equal(tree.choices.length, 3, `${coreId} ${topic}`);
      const probe = tree.choices.find((c) => c.followUp);
      assert.ok(probe, `${coreId} ${topic} has a follow-up question`);
      assert.ok(probe.followUp.text && probe.followUp.text.length > 20);
      assert.equal(probe.followUp.choices.length, 2);
      for (const sub of probe.followUp.choices) {
        assert.equal(sub.path, `${probe.id}>${sub.id}`);
        assert.ok(!sub.followUp);
      }
      // The first reply stays a plain close, so a quick click still ends the conversation.
      assert.ok(!tree.choices[0].followUp);
    }
  }
});

test('8.1: resolveChoicePath walks a reply path and adds up the effects along it', () => {
  const run = createRun(82);
  const basa = draftCompanion(run, 'basa');
  const tree = resolveDialogueTree(run, basa, 'ask_arena');
  const walked = resolveChoicePath(tree, 'ask_draw>promise_drill');
  // Basa likes being asked (the topic's full reward), and takes a warm reply well enough (+1 Morale, +1 Trust).
  assert.deepEqual(walked.effects, { morale: 3, trust: 3 });
  assert.equal(walked.id, 'ask_draw', 'the top-level reply names the topic for cooldowns');
  assert.equal(walked.path, 'ask_draw>promise_drill');
  assert.equal(resolveChoicePath(tree, 'ask_draw>nope'), null);
  assert.equal(resolveChoicePath(tree, 'nope'), null);
});

test('8.1: each voice has its own taste; a disliked reply costs Trust but never Morale', () => {
  const tastes = { unit91: ['blunt', 'warm'], basa: ['curious', 'blunt'], orc: ['blunt', 'curious'], android: ['warm', 'blunt'], elf: ['curious', 'warm'] };
  for (const [coreId, [likes, dislikes]] of Object.entries(tastes)) {
    for (const topic of TOPICS) {
      const replies = hubTopicReplies({ kind: 'human' }, coreId, topic);
      const byTone = Object.fromEntries(replies.map((c) => [c.tone, c]));
      if (likes !== 'curious') assert.ok(byTone[likes].effects.trust >= 2, `${coreId} likes ${likes}`);
      else assert.ok(byTone.curious.effects.trust >= 2, `${coreId} likes being asked`);
      assert.ok(byTone[dislikes].effects.trust < 0, `${coreId} dislikes ${dislikes}`);
      for (const c of [...replies, ...(byTone.curious.followUp.choices)]) {
        assert.ok(!(c.effects.morale < 0), `${coreId} ${topic} ${c.id} never costs Morale`);
      }
    }
  }
  // Auxiliaries answer for their kind, and every kind has a line for each tone.
  for (const kind of KINDS) {
    for (const topic of TOPICS) {
      for (const c of hubTopicReplies({ kind }, null, topic)) {
        assert.doesNotMatch(c.responseText ?? c.followUp.text, /undefined|!|—/);
      }
    }
  }
});

test('8.1: a follow-up path applies the combined feeling once, and the cooldown still holds', () => {
  const run = createRun(83, { companions: ['orc'] });
  const orc = run.roster.find((f) => f.coreId === 'orc');
  const t0 = ensureDialogueState(orc).trust;
  const res = applyGameAction({ run }, 'talk-choice', { id: orc.id, scene: 'ask_arena', choice: 'ask_draw>beat_them' });
  assert.equal(res.choiceId, 'ask_draw');
  // The orc doesn't like being questioned (-1) but likes the blunt answer (+2 Trust, +2 Morale).
  assert.equal(orc.dialogue.trust - t0, 1);
  const t1 = orc.dialogue.trust;
  applyGameAction({ run }, 'talk-choice', { id: orc.id, scene: 'ask_arena', choice: 'ask_draw>beat_them' });
  assert.equal(orc.dialogue.trust, t1, 'the same week pays nothing more');
});

test('8.1: the greeting leads straight into the topic exchange, and Trust still counts against the topic', () => {
  const run = createRun(84, { companions: ['android'] });
  const f = run.roster.find((x) => x.coreId === 'android');
  const hub = resolveDialogueTree(run, f, 'hub');
  const past = hub.choices.find((c) => c.id === 'ask_past');
  assert.ok(past.followUp, 'asking about the past opens an exchange');
  assert.deepEqual(past.followUp.choices.map((c) => c.id), ['honour_past', 'past_miss', 'keep_eyes_sand']);
  const t0 = ensureDialogueState(f).trust;
  applyGameAction({ run }, 'talk-choice', { id: f.id, scene: 'hub', choice: 'ask_past>honour_past' });
  assert.equal(f.dialogue.trust - t0, 3, 'the android likes warmth: the full past reward');
  assert.ok(f.dialogue.seen.includes('ask_past'));
});

test('8.1: reply buttons hide how they will feel; the reply shows it afterwards', () => {
  assert.equal(formatChoiceEffects({ trust: 3, morale: 2 }), '');
  assert.match(formatChoiceEffects({ gold: -5, trust: 3 }), /Gold/);
  assert.doesNotMatch(formatChoiceEffects({ gold: -5, trust: 3 }), /Trust/);
  const shown = formatChoiceEffects({ trust: 3, morale: 2 }, { reveal: true, wrap: false });
  assert.ok(shown.some((t) => /Trust/.test(t)));

  const run = createRun(85, { companions: ['elf'] });
  const elf = run.roster.find((x) => x.coreId === 'elf');
  const before = talkModal(run, { fighterId: elf.id, sceneId: 'ask_past' });
  assert.doesNotMatch(before, /Trust \+|Trust −|Morale \+/);
  assert.match(before, /data-action="talk-step"/, 'the question that leads on only moves the exchange along');

  const midway = talkModal(run, {
    fighterId: elf.id, sceneId: 'ask_past', path: 'past_miss',
    history: [{ label: 'What do you miss most?', text: 'The view from the spire at dusk.' }],
  });
  assert.match(midway, /talk-beat you/);
  assert.match(midway, /The view from the spire at dusk/);
  assert.match(midway, /data-choice="past_miss&gt;past_keep_it"|data-choice="past_miss>past_keep_it"/);

  const after = talkModal(run, {
    fighterId: elf.id, sceneId: 'ask_past',
    response: { text: 'Don\'t pity me.', youLabel: 'Thank you for telling me.', effects: { trust: -2 }, feel: { trust: -2 } },
  });
  assert.match(after, /talk-reaction/);
  assert.match(after, /doesn&#39;t much like that|doesn't much like that/);
});

test('8.1: reactionLine reads the feeling, from delighted to grudge-holding', () => {
  assert.match(reactionLine('Ada', { trust: 3, morale: 2 }), /clearly glad/);
  assert.match(reactionLine('Ada', { trust: 1, morale: 1 }), /appreciate/);
  assert.match(reactionLine('Ada', { morale: 1 }), /well enough/);
  assert.match(reactionLine('Ada', {}), /gives nothing away/);
  assert.match(reactionLine('Ada', { trust: -2 }), /doesn't much like/);
  assert.match(reactionLine('Ada', { trust: -4 }), /won't forget/);
});

test('8.1: auxiliaries of every kind get the same exchange in their own voice', () => {
  const run = createRun(86);
  const probes = new Set();
  for (const kind of KINDS) {
    const aux = createFighter(createRng(7), { id: `aux_${kind}`, kind });
    const tree = resolveDialogueTree(run, aux, 'ask_room');
    const probe = tree.choices.find((c) => c.followUp);
    probes.add(probe.followUp.text);
    for (const c of probe.followUp.choices) assert.ok(c.effects.loreFlag, 'every room path notes the hint');
  }
  assert.equal(probes.size, KINDS.length);
});

test('8.1: house staff answer a follow-up question too, and a careless reply costs their Trust', () => {
  const scenes = {
    'staff:trainer': ['staff_trainer_fighters', 'staff_trainer_regimen'],
    'staff:doctor': ['staff_doctor_wounds'],
    'staff:steward': ['staff_steward_cast', 'staff_steward_aria', 'staff_steward_ledger'],
  };
  for (const [id, list] of Object.entries(scenes)) {
    for (const scene of list) {
      const run = createRun(87);
      const actor = getStaffActor(id);
      const tree = resolveDialogueTree(run, actor, scene);
      const probe = tree.choices.find((c) => c.followUp);
      assert.ok(probe, `${scene} has a follow-up`);
      const [kind, careless] = probe.followUp.choices;
      assert.ok((resolveChoicePath(tree, kind.path).effects.trust ?? 0) > 0, `${scene}: the considerate reply earns Trust`);
      assert.ok(resolveChoicePath(tree, careless.path).effects.trust < 0, `${scene}: the careless reply costs Trust`);
      const res = applyGameAction({ run }, 'talk-choice', { id, scene, choice: careless.path });
      assert.equal(res.choiceId, probe.id);
      assert.ok(run.staffDialogue[actor.staffKey].trust < 0);
    }
  }
});

test('8.1: the text client walks a follow-up: the question shows their answer, the reply says how it landed', () => {
  const s = createSession({ seed: 9 });
  s.exec('draft orc');
  const asked = s.exec('talk orc ask_arena ask_draw');
  assert.match(asked, /You: Who in the draw worries you\?/);
  assert.match(asked, /\[ask_draw>beat_them\]/);
  const replied = s.exec('talk orc ask_arena ask_draw>beat_them');
  assert.match(replied, /Varok: That's the talk/);
  assert.match(replied, /\(Varok seems to appreciate that\.\)/);
});
