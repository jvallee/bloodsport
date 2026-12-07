// 8.1.5 (from the 8.1.0 review): after a question and then a reply, the line saying how the reply landed was worked out
// from the whole exchange. A companion could answer "How generous. You would make a fine steward." and then "seem to
// appreciate that", because the question before it had gone down well. The line now reads the last reply on its own,
// and when a welcome question came first it says so, so the words fit both the spoken line and the numbers beside them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRun, reactionLine, ensureDialogueState } from '../src/run.js';
import { applyGameAction } from '../src/game.js';
import { arenaStakes } from '../src/explain.js';
import { FAVOR } from '../src/data.js';
import { createSession } from '../scripts/play-text.js';

test('8.1.5: the lower-arena note says what a returning Champion costs, without a minus sign', () => {
  // A second arena open above the first, set up as tests/explain.test.js does.
  const run = createRun(2);
  run.topTier = 2;
  run.arenas[2] = { ...run.arenas[1], tier: 2, stage: 0 };
  const text = arenaStakes(run, 1);
  assert.ok(FAVOR.championReturn < 0, 'the rule takes Favour away');
  assert.ok(text.includes(`costs ${-FAVOR.championReturn} Favour`), text);
  assert.doesNotMatch(text, /costs -\d/);
});

const companion = (seed, coreId) => {
  const run = createRun(seed, { companions: [coreId] });
  return { run, f: run.roster.find((x) => x.coreId === coreId) };
};
const talk = ({ run, f }, scene, choice) => applyGameAction({ run }, 'talk-choice', { id: f.id, scene, choice });
const lineFor = (f, res) => reactionLine(f.name, res.feel, { onCooldown: res.onCooldown, before: res.feelBefore });

test('8.1.5: the same spoken line gets the same verdict, with or without a question first', () => {
  // Vaelen likes being asked and dislikes warmth. Said straight out, the warm reply costs Trust.
  const a = companion(151, 'elf');
  const direct = talk(a, 'ask_room', 'note_room_clue');
  // Asked first, the exchange as a whole still gains, but the reply itself lands just as badly.
  const b = companion(151, 'elf');
  const trust0 = ensureDialogueState(b.f).trust;
  const asked = talk(b, 'ask_room', 'ask_sleep>room_see_to_it');
  assert.equal(asked.responseText, direct.responseText, 'both routes end on the same spoken line');
  assert.deepEqual(asked.feel, direct.feel, 'the feeling reported is the last reply\'s own');
  assert.equal(asked.feel.trust, -2);
  assert.deepEqual(asked.feelBefore, { morale: 2, trust: 3 }, 'the question\'s own feeling is reported beside it');
  assert.deepEqual(direct.feelBefore, {}, 'with no question there is nothing before the reply');
  assert.equal(b.f.dialogue.trust - trust0, 1, 'what is applied is still the whole exchange (+3 for the question, -2 for the reply)');
  assert.match(lineFor(a.f, direct), /^Vaelen doesn't much like that\.$/);
  assert.match(lineFor(b.f, asked), /doesn't much like that\.$/);
  assert.doesNotMatch(lineFor(b.f, asked), /appreciate|glad you said|well enough/);
});

test('8.1.5: a welcome question before an unwelcome reply is named, so the line fits the numbers shown with it', () => {
  const b = companion(152, 'elf');
  const asked = talk(b, 'ask_room', 'ask_sleep>room_see_to_it');
  assert.equal(lineFor(b.f, asked), 'Vaelen was glad to be asked, but doesn\'t much like that.');
  // Tarek likes questions too, and dislikes bluntness.
  const t = companion(153, 'basa');
  const blunt = talk(t, 'ask_room', 'ask_sleep>room_make_do');
  assert.equal(lineFor(t.f, blunt), `${t.f.name} was glad to be asked, but doesn't much like that.`);
});

test('8.1.5: other exchanges keep the plain line, read from the last reply', () => {
  // Varok dislikes the question and likes the blunt answer: the plain line, as before.
  const o = companion(154, 'orc');
  const res = talk(o, 'ask_arena', 'ask_draw>beat_them');
  assert.deepEqual(res.feelBefore, { trust: -1 });
  assert.equal(lineFor(o.f, res), 'Varok seems to appreciate that.');
  // Vaelen, asked and then answered bluntly (a tone she neither likes nor dislikes): the same verdict as the blunt reply alone.
  const a = companion(155, 'elf');
  const alone = talk(a, 'ask_room', 'room_its_a_cell');
  const b = companion(155, 'elf');
  const after = talk(b, 'ask_room', 'ask_sleep>room_make_do');
  assert.equal(after.responseText, alone.responseText);
  assert.equal(lineFor(b.f, after), lineFor(a.f, alone));
  assert.doesNotMatch(lineFor(b.f, after), /asked|question/);
});

test('8.1.5: from the greeting, the topic step carries no feeling; the question after it does', () => {
  const a = companion(156, 'elf');
  const short = talk(a, 'hub', 'ask_room>note_room_clue');
  assert.deepEqual(short.feelBefore, {});
  assert.equal(lineFor(a.f, short), 'Vaelen doesn\'t much like that.');
  const b = companion(156, 'elf');
  const long = talk(b, 'hub', 'ask_room>ask_sleep>room_see_to_it');
  assert.deepEqual(long.feelBefore, { morale: 2, trust: 3 });
  assert.equal(lineFor(b.f, long), 'Vaelen was glad to be asked, but doesn\'t much like that.');
});

test('8.1.5: on a cooldown nothing is felt, before or after, and the line still says nothing changes', () => {
  const b = companion(157, 'elf');
  talk(b, 'ask_room', 'ask_sleep>room_see_to_it');
  const again = talk(b, 'ask_room', 'ask_sleep>room_see_to_it');
  assert.equal(again.onCooldown, true);
  assert.deepEqual(again.feel, {});
  assert.deepEqual(again.feelBefore, {});
  assert.match(lineFor(b.f, again), /nothing changes this month/i);
});

test('8.1.5: reactionLine alone: the earlier feeling only changes the wording when the reply itself went badly', () => {
  assert.equal(reactionLine('Ada', { trust: -2 }), 'Ada doesn\'t much like that.');
  assert.equal(reactionLine('Ada', { trust: -2 }, { before: {} }), 'Ada doesn\'t much like that.');
  assert.equal(reactionLine('Ada', { trust: -2 }, { before: { trust: -1 } }), 'Ada doesn\'t much like that.');
  assert.equal(reactionLine('Ada', { trust: -2 }, { before: { morale: 2, trust: 2 } }), 'Ada was glad to be asked, but doesn\'t much like that.');
  assert.equal(reactionLine('Ada', { trust: -4 }, { before: { trust: 1 } }), 'Ada was glad to be asked, but won\'t forget that in a hurry.');
  assert.equal(reactionLine('Ada', { trust: 2, morale: 2 }, { before: { morale: 2, trust: 2 } }), 'Ada seems to appreciate that.');
  assert.equal(reactionLine('Ada', {}, { before: { morale: 2, trust: 2 } }), 'Ada gives nothing away.');
  assert.match(reactionLine('Ada', { trust: -2 }, { onCooldown: true, before: { trust: 3 } }), /nothing changes this month/i);
});

test('8.1.5: the text client prints the same line', () => {
  const s = createSession(9);
  s.exec('draft elf');
  const out = s.exec('talk elf ask_room ask_sleep>room_see_to_it');
  assert.match(out, /Vaelen: How generous\./);
  assert.match(out, /\(Vaelen was glad to be asked, but doesn't much like that\.\)/);
  assert.doesNotMatch(out, /appreciate/);
});

test('8.1.5: the conversation window shows that line beside the numbers for the whole exchange', async () => {
  const { talkModal, talkFeeling } = await import('../src/ui/views.js');
  const b = companion(158, 'elf');
  const res = talk(b, 'ask_room', 'ask_sleep>room_see_to_it');
  // talkFeeling is what src/main.js spreads into the reply it hands to talkModal.
  const html = talkModal(b.run, {
    fighterId: b.f.id, sceneId: 'ask_room',
    response: { text: res.responseText, youLabel: 'Then I\'ll see to it.', ...talkFeeling(res) },
  });
  assert.match(html, /Vaelen was glad to be asked, but doesn(&#39;|')t much like that\./);
  assert.doesNotMatch(html, /seems to appreciate/);
  assert.match(html, /\+2 Morale/);
  assert.match(html, /\+1 Trust/);
  assert.deepEqual(talkFeeling(null), { effects: {}, feel: {}, feelBefore: {}, onCooldown: false });
});

// Follow-up to the patch (its review noted the staff half had no test of its own): house staff go through the second
// path in src/dialogueTrees.js (the staff reply), and report the last reply's feeling the same way.
test('8.1.5: house staff report the last reply\'s own feeling, with the question\'s beside it', async () => {
  const { resolveDialogueTree, resolveChoicePath } = await import('../src/run.js');
  const { getStaffActor } = await import('../src/dialogueTrees.js');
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
      const careless = probe.followUp.choices[1];
      const own = resolveChoicePath(tree, careless.path).lastEffects;
      const res = applyGameAction({ run }, 'talk-choice', { id, scene, choice: careless.path });
      assert.deepEqual(res.feel, own, `${scene}: the feeling is the careless reply's own`);
      assert.deepEqual(res.feelBefore, resolveChoicePath(tree, careless.path).earlierEffects, `${scene}: the question's feeling is beside it`);
      assert.ok(res.feel.trust < 0, `${scene}: the careless reply costs Trust`);
      assert.doesNotMatch(reactionLine(actor.name, res.feel, { onCooldown: res.onCooldown, before: res.feelBefore }), /appreciate|glad you said|well enough/, scene);
    }
  }
});
