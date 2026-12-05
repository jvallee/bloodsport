// 8.1.3: the mutiny spiral (playtest). A Mutinous fighter could not fight, so could not win, so stayed Mutinous; and
// winter, with no tournaments, let fame expectation drag Morale down with no way to answer it. Designer's pick from the
// sweep: fame expects half as much in winter, and a Mutinous fighter will take one fight to win their way back.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createRun, recruit, advanceWeek, advanceToTournament, startMatch, finishMatch, fightBlocker, moraleTarget, moraleState,
  summonsBlocker, answerSummons, draftCompanion, buildRoom, choosePerk, resolveMercy, bracketOf,
} from '../src/run.js';
import { MORALE, SUMMONS } from '../src/data.js';
import { isWinter } from '../src/calendar.js';

const atBout = (seed = 1) => {
  const run = createRun(seed);
  const f = recruit(run, run.market[0].id);
  advanceToTournament(run);
  return { run, f };
};

const lose = (run, id, tier) => {
  const m = startMatch(run, id, tier);
  m.over = true;
  m.result = { winner: 'B', reason: 'rounds' };
  finishMatch(run, m);
  return m;
};

test('8.1.3: in winter, fame expects half as much (rounded)', () => {
  assert.equal(MORALE.winterExpects, 0.5);
  const run = createRun(1);
  const f = recruit(run, run.market[0].id);
  f.renown = 7; // expects 14 out of winter
  let summer = 0;
  while (isWinter(summer)) summer += 1;
  let winter = 0;
  while (!isWinter(winter)) winter += 1;
  run.week = summer;
  assert.equal(moraleTarget(run, f).expects, 14);
  run.week = winter;
  assert.equal(moraleTarget(run, f).expects, 7);
  f.renown = 5; // 10 halved is 5; an odd half rounds
  assert.equal(moraleTarget(run, f).expects, 5);
});

test('8.1.3: a Mutinous fighter will take one fight to win their way back', () => {
  const { run, f } = atBout();
  f.morale = 10;
  assert.equal(fightBlocker(run, f.id), null, 'the first fight is allowed');
  assert.match(moraleState(f).desc, /one more fight/i);
  lose(run, f.id);
  assert.ok(f.morale < MORALE.mutinous, 'the loss leaves them Mutinous');
  assert.ok(f.mutinyVolunteered != null, 'the volunteered fight is spent');
  f.renown = 30; // fame expects the most, so their Morale cannot climb out before the next fight day
  f.morale = 0;
  run.boutPending = false;
  run.bouts = null;
  advanceToTournament(run);
  assert.ok(f.morale < MORALE.mutinous, 'still Mutinous on the next fight day');
  assert.match(fightBlocker(run, f.id), /mutinous/, 'the next one waits until their Morale climbs');
  assert.match(moraleState(f).desc, /Refuses to fight/);
});

test('8.1.3: once a volunteer climbs out of Mutinous, a later mutiny may volunteer again', () => {
  const { run, f } = atBout();
  f.morale = 10;
  f.mutinyVolunteered = run.week;
  f.morale = 50;
  run.boutPending = false;
  run.bouts = null;
  advanceWeek(run);
  assert.ok(f.morale >= MORALE.mutinous);
  assert.equal(f.mutinyVolunteered, undefined);
});

test('8.1.3: still Mutinous next week, the mark stays', () => {
  const { run, f } = atBout();
  f.mutinyVolunteered = run.week;
  f.morale = 0;
  run.boutPending = false;
  run.bouts = null;
  advanceWeek(run);
  assert.ok(f.morale < MORALE.mutinous, 'Morale climbs at most 10 a week');
  assert.ok(f.mutinyVolunteered != null);
});

test('8.1.3: the Emperor\'s summons counts as the volunteered fight, and refuses once it is spent', () => {
  const run = createRun(1);
  const f = recruit(run, run.market[0].id);
  recruit(run, run.market[0].id);
  run.week = SUMMONS.fromWeek;
  run.summons = { week: run.week };
  run.boutPending = false;
  run.bouts = null;
  advanceToTournament(run);
  f.morale = 10;
  assert.equal(summonsBlocker(run, f.id, 'yield'), null);
  f.mutinyVolunteered = run.week - 1;
  assert.match(summonsBlocker(run, f.id, 'yield'), /mutinous/);
  delete f.mutinyVolunteered;
  answerSummons(run, f.id, 'yield');
  assert.ok(f.mutinyVolunteered != null);
});

test('8.1.3: a volunteer sees their bracket through; a fighter who turns Mutinous mid-bracket does not volunteer', () => {
  const run = createRun(5, { short: false });
  run.prestige = 60;
  run.gold = 100;
  run.prestigeLevel = 4;
  buildRoom(run, 'quarters');
  const f = draftCompanion(run, 'orc');
  draftCompanion(run, 'basa');
  run.topTier = 4;
  run.arenas[2] = { ...run.arenas[1], tier: 2, stage: 0 };
  run.arenas[3] = { ...run.arenas[1], tier: 3, stage: 2 };
  run.arenas[4] = { ...run.arenas[1], tier: 4, stage: 0 };
  advanceToTournament(run);
  f.morale = 2;
  const m = startMatch(run, f.id, 3);
  m.over = true;
  m.result = { winner: 'A', reason: 'rounds' };
  finishMatch(run, m);
  for (const x of run.roster) while (x.pendingPerks.length) choosePerk(run, x.id, x.pendingPerks[0][0]);
  if (run.mercy) resolveMercy(run, 'spare');
  assert.equal(bracketOf(run, 3).round, 1, 'through to the next leg');
  assert.ok(f.morale < MORALE.mutinous, 'one win is not enough to lift them out');
  assert.equal(fightBlocker(run, f.id, 3), null, 'the volunteer fights on in the bracket they entered');
  delete f.mutinyVolunteered;
  assert.match(fightBlocker(run, f.id, 3), /mutinous/, 'turned Mutinous mid-bracket without volunteering: withdraw, as before (8.0.1)');
});

test('8.1.3: with the lever off, the old rule holds (a Mutinous fighter always refuses)', () => {
  const { run, f } = atBout();
  f.morale = 10;
  MORALE.mutinyVolunteer = false;
  try {
    assert.match(fightBlocker(run, f.id), /mutinous/);
  } finally {
    MORALE.mutinyVolunteer = true;
  }
});
