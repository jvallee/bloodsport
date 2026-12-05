// The user's playtest notes (2026-10-28): prisoners, Stables, titles, gear, tribute, Prestige and auto-play.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CIRCUITS, KINDS } from '../src/data.js';
import { trainCap } from '../src/ludus.js';
import { createRun, recruit, advanceToTournament, advanceWeek } from '../src/run.js';

function atImperial(seed = 1) {
  const run = createRun(seed);
  recruit(run, run.market[0].id);
  advanceToTournament(run);
  for (const t of [2, 3, 4]) run.arenas[t] = { ...structuredClone(run.arenas[1]), tier: t, stage: 0, conquered: t < 4 };
  run.arenas[1].conquered = true;
  run.topTier = 4;
  run.prestigeLevel = 5;
  run.gold = 500;
  return run;
}

test('a prisoner of war arrives fight-ready, but the Power above their natural Power counts as training already done', () => {
  const run = atImperial();
  run.buildings.push({ id: 'bl', type: 'liaison', level: 2 });
  run.boutPending = false;
  advanceWeek(run); // a new month: the Liaison brings a prisoner
  const f = run.liaisonOffers[0];
  assert.equal(f.origin, 'Prisoner of war');
  const natural = KINDS[f.kind].basePower + CIRCUITS[3].marketPower;
  assert.ok(f.power > natural + 5, 'still a strong fighter on arrival');
  // Playtest #8: a prisoner of war may arrive seasoned, with perks; Power from perks isn't training.
  assert.equal(f.trainedPower, f.power - natural - (f.perkPower ?? 0));
  assert.equal(f.trained, f.trainedPower);
  // So a prisoner can't train far past a home-grown fighter: at most the Trainer cap in total.
  assert.ok(f.power <= natural + (f.perkPower ?? 0) + Math.max(f.trained, trainCap(run)));
});

test('a Championship also crowns the fighter in every arena below it, +1 Power for each new Title', async () => {
  const { crownChampion, championTitle, createFighter } = await import('../src/run.js');
  const { createRng } = await import('../src/rng.js');
  const f = createFighter(createRng(1), { id: 'f1' });
  const power = f.power;
  f.titles.push(championTitle(1)); f.power += 1; // already Champion of the Dirt Pits
  assert.deepEqual(crownChampion(f, 3), [championTitle(3), championTitle(2)]);
  assert.equal(f.power, power + 3);
  assert.deepEqual(crownChampion(f, 3), [], 'never twice');
});

test('Unequip all returns every fighter\'s gear to the storeroom', async () => {
  const { unequipAll, unequipAllBlocker } = await import('../src/run.js');
  const run = createRun(1);
  const f = recruit(run, run.market[0].id);
  const g = recruit(run, run.market[0].id);
  assert.equal(unequipAllBlocker(run), 'Nobody has gear equipped.');
  f.gear = { weapon: 'gladius', armor: 'leatherVest' };
  g.gear.weapon = 'trident';
  unequipAll(run);
  assert.deepEqual([f.gear, g.gear], [{ weapon: null, armor: null }, { weapon: null, armor: null }]);
  assert.deepEqual([...run.inventory.gear].sort(), ['gladius', 'leatherVest', 'trident']);
});

// 5.3.0: the Stables' Market section became the Unnatural Temple of Vulcan's (the designer's request).
test('the Market shows the Temple of Vulcan: how to build it, then the bodies it can raise', async () => {
  const { buildRoom } = await import('../src/run.js');
  const { marketTab } = await import('../src/ui/views.js');
  const run = createRun(3);
  assert.match(marketTab(run), /Build the Unnatural Temple of Vulcan/);
  run.prestigeLevel = 3;
  run.gold = 100;
  buildRoom(run, 'vulcan');
  assert.match(marketTab(run), /No bodies to raise/);
  run.fallen.push({ ...run.market[0], id: 'dead', name: 'Corvax', diedWeek: run.week, arena: true, alive: false });
  assert.match(marketTab(run), /Corvax[^]*Raise as a Revenant/);
});

test('Market sections fold away, and the Decor merchant shows each item\'s comfort', async () => {
  const { marketTab } = await import('../src/ui/views.js');
  const { DECOR, decorComfort } = await import('../src/data.js');
  // 8.1.2 (designer-approved UX pass): before the first fighter, the shops and temples start folded; once there is a
  // roster, every section starts open as before.
  const empty = marketTab(createRun(1));
  for (const key of ['fighters', 'liaison', 'storeroom', 'armourer']) assert.match(empty, new RegExp(`<details class="panel fold" data-key="market-${key}" open>`));
  for (const key of ['vulcan', 'apothecary', 'decor']) assert.match(empty, new RegExp(`<details class="panel fold" data-key="market-${key}">`));
  const run = createRun(1);
  run.roster.push(run.market[0]);
  const html = marketTab(run);
  for (const key of ['fighters', 'vulcan', 'liaison', 'storeroom', 'apothecary', 'decor', 'armourer']) assert.match(html, new RegExp(`<details class="panel fold" data-key="market-${key}" open>`));
  // Playtest #8: each item shows its own comfort, scaled by price.
  // 7.1: an item with no comfort (the Spiky Bed) says so.
  for (const d of Object.values(DECOR)) assert.match(html, new RegExp(`${d.name}</b>[^<]*<small>[^<]*</small> ${decorComfort(d) ? `<span[^>]*>\\+${decorComfort(d)} comfort` : '<span[^>]*>no comfort'}`));
  assert.ok(decorComfort(DECOR.bird) < decorComfort(DECOR.lionCage));
});

test('the fight screen shows the tournament bracket: this match, then who is up next', async () => {
  const { bracketStrip } = await import('../src/ui/fightView.js');
  const bracket = { round: 1, rounds: [{ label: 'Quarter-final', name: 'Aulus', power: 14 }, { label: 'Semi-final', name: 'Brutus', power: 15 }, { label: 'Final', name: 'Cato', power: 18 }] };
  const during = bracketStrip(bracket, false);
  assert.match(during, /<li class="done"><b>Quarter-final/);
  assert.match(during, /Semi-final · this match<\/b><small>Brutus · Power 15/);
  assert.match(bracketStrip({ ...bracket, round: 2 }, true), /Final · up next<\/b><small>Cato/);
  assert.equal(bracketStrip(null, false), '');
});

test('blind playtest: the caravan\'s "half price" War Paint really is half price', async () => {
  const { EVENT_BY_ID } = await import('../src/events.js');
  const { CONSUMABLES } = await import('../src/data.js');
  assert.equal(EVENT_BY_ID.caravan.choices[1].cost, CONSUMABLES.warPaint.price / 2);
});

test('blind playtest: a feud or a life owed set at a tournament lasts its full months', async () => {
  const { HOUSES } = await import('../src/data.js');
  const run = createRun(1);
  recruit(run, run.market[0].id);
  advanceToTournament(run);
  const h = run.houses[0];
  h.owed = HOUSES.feudMonths;
  h.since = run.week; // set during this tournament week
  run.boutPending = false;
  advanceWeek(run); // the tournament week ends
  assert.equal(h.owed, HOUSES.feudMonths, 'not counted down at the end of the week it was set');
});

test('blind playtest: capitulating as the stronger fighter isn\'t called "lost anyway"', async () => {
  const { adviceFor } = await import('../src/narrate.js');
  const m = { a: { f: { name: 'Ignatia' } }, result: { winner: 'B', reason: 'towel' }, preMatch: [], rounds: [{ delta: 3, win: { chance: 70000 }, checks: [] }] };
  assert.match(adviceFor(m), /You saved your fighter/);
});
