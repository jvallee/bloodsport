// The designer asked for a way to play without the Core Companions: a choice on the New career screen (setup.noCompanions).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  createRun, companionsOn, getCompanionPool, companionBlocker, freeDraftPicks, recruit, serialize, deserialize,
} from '../src/run.js';
import { createLegacy, careerSetup, dailySetup } from '../src/legacy.js';
import { applyGameAction } from '../src/game.js';
import { marketTab, setupModal, helpModal } from '../src/ui/views.js';
import { GUIDE } from '../src/tutorial.js';
import { createSession } from '../scripts/play-text.js';
import { playCareer } from '../scripts/bots.js';

const off = { short: true, noCompanions: true };
const recruitStep = GUIDE.find((s) => s.id === 'recruit');

test('companions are on by default, and the choice is only saved when they are switched off', () => {
  const run = createRun(5, { short: true });
  assert.ok(companionsOn(run));
  assert.equal('noCompanions' in run.setup, false);
  assert.equal('noCompanions' in careerSetup(createLegacy()), false);
  assert.equal(careerSetup(createLegacy(), { companions: false }).noCompanions, true);
  assert.equal('noCompanions' in dailySetup('2026-12-24'), false);
});

test('switched off: no pool, no draft, no recruiting later, no reminder', () => {
  const run = createRun(5, off);
  assert.deepEqual(getCompanionPool(run), []);
  assert.equal(freeDraftPicks(run), null);
  assert.match(companionBlocker(run, 'orc', { draft: true }), /without Core Companions/);
  run.week = 3;
  run.gold = 99;
  assert.match(companionBlocker(run, 'elf'), /without Core Companions/);
  const state = { run: createRun(5, off), match: null };
  assert.throws(() => applyGameAction(state, 'draft-companion', { id: 'orc' }), /without Core Companions/);
  assert.equal(state.run.roster.length, 0);
});

test('switched off: the rest of the start is the same as with companions', () => {
  const a = createRun(5, { short: true }), b = createRun(5, off);
  assert.equal(b.gold, a.gold);
  assert.deepEqual(b.market, a.market);
});

test('the choice survives saving, loading and replaying the seed', () => {
  const run = deserialize(serialize(createRun(5, off)));
  assert.equal(companionsOn(run), false);
  assert.equal(companionsOn(createRun(run.seed, run.setup)), false);
});

test('the New career screen has the choice, ticked unless switched off', () => {
  const box = (choice) => setupModal(createLegacy(), { patron: '', heat: 0, ...choice }).match(/<input type="checkbox" name="companions"[^>]*>/)?.[0];
  assert.match(box({}), /checked/);
  assert.doesNotMatch(box({ companions: false }), /checked/);
  assert.match(readFileSync(new URL('../src/main.js', import.meta.url), 'utf8'), /careerSetup\(legacy, \{[^}]*companions[^}]*\}\)/);
});

test('switched off: the Market, tutorial and help do not mention companions', () => {
  const on = createRun(5, { short: true }), run = createRun(5, off);
  for (const [r, seen] of [[on, true], [run, false]]) {
    assert.equal(/Core Companion/.test(marketTab(r)), seen);
    assert.equal(/Core Companion/.test(recruitStep.text(r)), seen);
    assert.equal(/Core Companion/.test(helpModal('play', { companions: companionsOn(r) })), seen);
  }
  run.buildings.push({ id: 'v1', type: 'vulcan', level: 1 });
  assert.doesNotMatch(marketTab(run), /Core Companion/);
  recruit(run, run.market[0].id);
  assert.ok(recruitStep.goal(run), 'one ordinary recruit finishes the step');
});

test('switched off: the text client shows no companions', () => {
  const s = createSession(5, { setup: off });
  const out = `${s.exec('look')}\n${s.exec('market')}`;
  assert.doesNotMatch(out, /Core Companion/);
});

test('switched off: whole careers play to an end with no companion in the house', () => {
  for (const seed of [31, 32]) {
    let seen = 0;
    const r = playCareer(seed, 'careful', { oddsSamples: 40, setup: off, onWeek: (run) => { seen += run.roster.filter((f) => f.coreId).length; } });
    assert.equal(seen, 0);
    assert.ok(r);
  }
});
