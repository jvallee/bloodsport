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

// Personal requests must fit what actually happened (the seed-4242 playtest).

test('8.1.2: Vaelen thanks you for the Fire Brazier when that is what you placed', async () => {
  const { createRun } = await import('../src/run.js');
  const { checkWants } = await import('../src/run/questsEngine.js');
  const run = createRun(4242, { companions: ['elf'] });
  const elf = run.roster.find((f) => f.coreId === 'elf');
  run.talk = []; run.talkLater = [];
  elf.want = { id: 'room', coreWantId: 'elf_whetstone', label: 'x', goal: 'x', key: 'whetstone', item: 'Whetstone Rack', since: 0, until: 8 };
  elf.decor.fireBrazier = 1;
  checkWants(run);
  const said = JSON.stringify([...run.talk, ...(run.talkLater ?? [])]);
  assert.match(said, /brazier/i, 'the thanks names the brazier');
  assert.doesNotMatch(said, /whetstone|oil-stone/i, 'and not a whetstone that was never placed');
});

test('8.1.2: Vaelen only asks about Tarek once Tarek is in the house; otherwise she asks for a clean win', async () => {
  const { createRun, draftCompanion } = await import('../src/run.js');
  const { coreWantText } = await import('../src/dialogueTrees.js');
  const { CORE_WANTS } = await import('../src/dialogueTrees.js');
  const def = CORE_WANTS.elf.find((w) => w.id === 'elf_bond_basa');
  const run = createRun(4243, { companions: ['elf'] });
  const elf = run.roster.find((f) => f.coreId === 'elf');
  for (const key of ['ask', 'label', 'goal']) assert.doesNotMatch(coreWantText(def, key, run, elf), /Tarek/, `alone, the ${key} doesn't mention Tarek`);
  assert.match(coreWantText(def, 'ask', run, elf), /scratch|clean|unmarked|uninjured/i);
  // Without a bond, the thanks is for the clean win, not for Tarek's fish.
  assert.doesNotMatch(coreWantText(def, 'thanks', run, elf), /Tarek handed/);
  const both = createRun(4244, { companions: ['elf', 'basa'] });
  const elf2 = both.roster.find((f) => f.coreId === 'elf');
  const tarek = both.roster.find((f) => f.coreId === 'basa');
  assert.match(coreWantText(def, 'ask', both, elf2), /Tarek/);
  elf2.bond = { id: tarek.id, coreId: 'basa' };
  const thanks = coreWantText(def, 'thanks', both, elf2);
  assert.match(thanks, /Tarek/);
  assert.doesNotMatch(thanks, /Not a scratch/, 'a friendship is not thanked as a clean win');
  assert.ok(draftCompanion);
});

test('8.1.2: a request already met is not asked again; the hub says it is done and one reply settles it', async () => {
  const { createRun, resolveDialogueTree, applyDialogueChoice } = await import('../src/run.js');
  const { checkWants } = await import('../src/run/questsEngine.js');
  const { getHubTopics } = await import('../src/dialogueTrees.js');
  const run = createRun(4245, { companions: ['elf'] });
  const elf = run.roster.find((f) => f.coreId === 'elf');
  delete elf.want;
  elf.dialogue.wantChain = { index: 3, completed: ['elf_whetstone', 'elf_bond_basa', 'elf_gallery_or_liaison'], refused: [] };
  elf.titles = [{ tier: 1 }, { tier: 2 }, { tier: 3 }];
  const topic = getHubTopics(run, elf).find((t) => t.id === 'want_asked_elf_imperial_champion');
  assert.match(topic.label, /already done/);
  const tree = resolveDialogueTree(run, elf, 'want_asked_elf_imperial_champion');
  const said = JSON.stringify(tree.beats);
  assert.doesNotMatch(said, /Put me in the Final/, 'a triple Champion is not asked to become Champion');
  assert.deepEqual(tree.choices.map((c) => c.id), ['accept_want'], 'no refusing a request that is already met');
  applyDialogueChoice(run, elf.id, 'want_asked_elf_imperial_champion', 'accept_want');
  checkWants(run);
  assert.ok(elf.dialogue.wantChain.completed.includes('elf_imperial_champion'), 'the met request counts as done');
  assert.ok(!elf.want);
});

test('8.1.2: the friendship requests never talk about a companion who is not in the house', async () => {
  const { createRun } = await import('../src/run.js');
  const { coreWantText, CORE_WANTS } = await import('../src/dialogueTrees.js');
  const cases = [['elf', 'elf_bond_basa', 'basa', /Tarek/], ['basa', 'basa_bond_elf', 'elf', /her cloak|marble colonnade|still holds her chin/]];
  for (const [who, wantId, partner, absentRe] of cases) {
    const def = CORE_WANTS[who].find((w) => w.id === wantId);
    const alone = createRun(4246, { companions: [who] });
    const f = alone.roster.find((x) => x.coreId === who);
    for (const key of ['ask', 'sulk', 'thanks']) assert.doesNotMatch(coreWantText(def, key, alone, f), absentRe, `${wantId} ${key} alone`);
    const together = createRun(4247, { companions: [who, partner] });
    const g = together.roster.find((x) => x.coreId === who);
    assert.notEqual(coreWantText(def, 'ask', together, g), coreWantText(def, 'ask', alone, f));
  }
});

test('8.1.2: a quiet round never calls the fighters "whole" while one of them is wounded', async () => {
  const { narrateStory } = await import('../src/narrate.js');
  const { blank } = await import('./helpers.js');
  const a = blank({ id: 'a', name: 'Tarek' });
  const b = blank({ id: 'b', name: 'Liora' });
  b.injuries = [{ tag: 'poisoned', weight: 2 }];
  const m = { a: { f: a }, b: { f: b }, rounds: [] };
  for (let roll = 0; roll < 12; roll++) {
    const r = { round: 1, roll, winner: 'A', win: { chance: 50000 }, initiative: { first: 'A', reason: 'speed' }, checks: [], endEffects: [], signatures: [] };
    const lines = narrateStory(m, r).map((l) => l.text).join(' ');
    assert.doesNotMatch(lines, /whole/i, `roll ${roll}`);
  }
});

test('8.1.2: a wound is narrated with the weapon in hand, not the class\'s usual weapon', async () => {
  const { narrateStory } = await import('../src/narrate.js');
  const { blank } = await import('./helpers.js');
  const a = blank({ id: 'a', name: 'Kesh', cls: 'sagittarius', gear: { armor: null, weapon: 'warMaul', offhand: null } });
  const b = blank({ id: 'b', name: 'Liora' });
  const m = { a: { f: a }, b: { f: b }, rounds: [] };
  for (let roll = 0; roll < 8; roll++) {
    const r = { round: 1, roll, winner: 'A', win: { chance: 50000 }, initiative: { first: 'A', reason: 'speed' }, endEffects: [], signatures: [],
      checks: [{ attacker: 'A', defender: 'B', injury: { tag: 'fleshWound' } }] };
    const text = narrateStory(m, r).find((l) => l.type === 'injury').text;
    assert.doesNotMatch(text, /shaft|arrow|draws/i);
    assert.match(text, /maul/i);
  }
});

test('8.1.2: the coup epilogue only says "once spared" about a mercy from an earlier week', async () => {
  const { sparedEpilogue } = await import('../src/run/plotEngine.js');
  assert.equal(sparedEpilogue({ week: 40 }), null);
  assert.match(sparedEpilogue({ week: 40, spared: [{ name: 'Liora', week: 40 }] }), /Liora, spared on the sand only hours before/);
  const both = sparedEpilogue({ week: 40, spared: [{ name: 'Cato', week: 31 }, { name: 'Liora', week: 40 }] });
  assert.match(both, /Cato, whom you once spared/);
});

test('8.1.2: text client: gear by key, topics by name, no doubled name in a scene title, help names the real codex key', async () => {
  const { HELP } = await import('../scripts/play-text.js');
  assert.match(HELP, /codex basics:favor\b/);
  assert.match(HELP, /gallery/);
  const s = createSession(4248);
  s.exec('draft orc');
  const hub = s.exec('talk orc');
  assert.doesNotMatch(hub, /Topics: .*\*/);
  assert.match(hub, /\[ask_arena\] Ask about/);
  const orc = s.run.roster.find((f) => f.coreId === 'orc');
  s.run.gold = 99;
  s.run.inventory.gear.push('gladius', 'warMaul');
  const out = s.exec(`equip ${orc.id} warMaul`);
  assert.match(out, /equips the War Maul/);
  assert.equal(orc.gear.weapon, 'warMaul');
  assert.deepEqual(s.run.inventory.gear, ['gladius']);
  assert.match(s.exec('equip ' + orc.id + ' nope'), /No "nope" in the storeroom/);
});

test('8.1.2: text client: a scene title that already names the speaker is not prefixed twice', () => {
  const s = createSession(4249);
  const aux = s.run.market[0] ?? s.run.roster[0];
  if (!s.run.roster.includes(aux)) s.run.roster.push(aux);
  const out = s.exec(`talk ${aux.id} ask_past`);
  assert.match(out, new RegExp(`-- ${aux.name}: (Their Past|Deeper Memory)`));
  assert.doesNotMatch(out, new RegExp(`${aux.name}: ${aux.name}:`));
});

test('8.1.2: the Week 0 companion cards are slimmer: story folded, one Draft button, other classes under a fold', async () => {
  const { createRun } = await import('../src/run.js');
  const { marketTab } = await import('../src/ui/views.js');
  const html = marketTab(createRun(4250));
  assert.match(html, /<details class="record bio-fold"><summary class="label">Chronicle &amp; Keepsake<\/summary>/);
  assert.doesNotMatch(html, /<details class="record bio-fold" open/);
  assert.match(html, /<details class="class-pick"><summary>Or draft as another class<\/summary>/);
  // One primary draft button per companion: the class buttons are plain.
  const cards = html.split('✦ Core Companion').slice(1);
  for (const c of cards) assert.equal((c.match(/class="btn[^"]*primary[^"]*"[^>]*data-action="draft-companion"|data-action="draft-companion"[^>]*class="btn[^"]*primary/g) ?? []).length <= 1, true);
});

test('8.1.2: a new arena says how strong it is beside your best fighter, and the steward warns of a big gap', async () => {
  const { createRun } = await import('../src/run.js');
  const { newArenaHeadsUp } = await import('../src/run/tournaments.js');
  const { arenaPower } = await import('../src/run/houses.js');
  const run = createRun(4251, { companions: ['orc'] });
  const orc = run.roster.find((f) => f.coreId === 'orc');
  const close = newArenaHeadsUp(run, 2);
  assert.match(close.log, new RegExp(`Power ${arenaPower(run, 2, 0)}`));
  assert.match(close.log, /Your strongest, Varok/);
  orc.power = arenaPower(run, 2, 0) - 6;
  const far = newArenaHeadsUp(run, 2);
  assert.ok(far.steward, 'a big gap gets the steward\'s warning');
  assert.doesNotMatch(far.steward, /!|—/);
  orc.power = arenaPower(run, 2, 0) + 2;
  assert.equal(newArenaHeadsUp(run, 2).steward, null);
});

test('8.1.2: Send turns red and asks first when the odds give a High chance of death', async () => {
  const { createRun, boutFor } = await import('../src/run.js');
  const { sendButton } = await import('../src/ui/views.js');
  const run = createRun(4252, { companions: ['orc'] });
  const orc = run.roster.find((f) => f.coreId === 'orc');
  run.bouts = { 1: 'open' };
  const bout = boutFor(run, 1);
  const safe = sendButton(run, orc, 1, bout, { death: 'Low' });
  assert.match(safe, /btn primary small/);
  assert.doesNotMatch(safe, /data-risk/);
  const risky = sendButton(run, orc, 1, bout, { death: 'High' });
  assert.match(risky, /btn danger small/);
  assert.match(risky, /data-risk="death"/);
  assert.match(risky, /risky/);
});
