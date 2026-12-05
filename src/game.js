// Every player choice that changes the career, as one table shared by the web UI and scripts/replay.js.
// Each action is recorded in run.actions before it runs, so a career replays exactly from its seed. Pure: no DOM.

import { Refused } from './errors.js';
import { playRound, throwTowel, useSignature } from './fight.js';
import {
  boutFor, recruit, release, setJob, advanceWeek, advanceToTournament, buyDecor, surgeon, choosePerk, buildRoom, upgradeRoom, pray, reanimate, exhibition, host, enact, investigate, covertOp,
  assignDecor, buyAndAssignDecor, moveDecorAnchor, removeDecor, buyGear, equip, unequip, unequipAll, startMatch, finishMatch, skipBout, forfeitBout,
  recordMatchProgress, buyItem, useItem, placeBet, payTribute, sellGear, chooseEvent, houseOf, augment, retire, treatFirst, withdraw, resolveMercy, checkQuests,
  fightBlocker, answerSummons, refuseSummons, rite, stewardPlan, chooseFortune, rerollFortune, passFortune, rename,
  draftCompanion, recruitCompanion, retuneClass, retuneTrait, retuneHumor, setPerkFocus, respecPerk,
  reviveHades, restoreRevenant, borrowFavor, payFavorDebt, borrowHouse, payHouseDebt, applyDialogueChoice,
} from './run.js';

export const LORE_GATE_KEYS = new Set(['kind:android', 'kind:orc', 'kind:elf', 'rebellion:mark']);

// A finished match is settled at once (the fight screen shows the full report). Returns the summary when it settles.
export function settleMatch(state) {
  const { run, match } = state;
  if (!match) return null;
  recordMatchProgress(run, match);
  if (match.over && !match.summary) {
    match.summary = finishMatch(run, match);
    return match.summary;
  }
  return null;
}

// state = { run, match }. Each returns a match summary when a match settles, otherwise nothing.
export const GAME_ACTIONS = {
  recruit: ({ run }, d) => { recruit(run, d.id); },
  'draft-companion': ({ run }, d) => { draftCompanion(run, d.id, { cls: d.cls, weapon: d.weapon, kindTrait: d.trait || d.kindTrait, humor: d.humor }); },
  'recruit-companion': ({ run }, d) => { recruitCompanion(run, d.id, { cls: d.cls, weapon: d.weapon, kindTrait: d.trait || d.kindTrait, humor: d.humor }); },
  release: ({ run }, d) => { release(run, d.id); },
  job: ({ run }, d) => { setJob(run, d.id, d.job); },
  'buy-decor': ({ run }, d) => { buyDecor(run, d.item); },
  'buy-item': ({ run }, d) => { buyItem(run, d.item); },
  'use-item': ({ run, match }, d) => { useItem(run, match, d.item); },
  // Actions that settle no match return nothing: the page reads any result as a match summary (bug report: the Exhibition Ring crashed).
  bet: ({ run, match }, d) => { placeBet(run, match, Number(d.amount)); },
  signature: ({ match }) => { useSignature(match); },
  mercy: ({ run }, d) => { resolveMercy(run, d.choice); },
  'assign-decor': ({ run }, d) => { assignDecor(run, d.id, d.item, d.slot || null); },
  'buy-assign-decor': ({ run }, d) => { buyAndAssignDecor(run, d.id, d.item, d.slot || null); },
  'move-decor': ({ run }, d) => { moveDecorAnchor(run, d.id, d.item, d.slot); },
  'remove-decor': ({ run }, d) => { removeDecor(run, d.id, d.item); },
  'buy-gear': ({ run }, d) => { buyGear(run, Number(d.index)); },
  'sell-gear': ({ run }, d) => { sellGear(run, Number(d.index)); },
  equip: ({ run }, d) => { equip(run, d.id, Number(d.index)); },
  unequip: ({ run }, d) => { unequip(run, d.id, d.slot); },
  'unequip-all': ({ run }) => { unequipAll(run); },
  perk: ({ run }, d) => { choosePerk(run, d.id, d.perk); },
  pray: ({ run }, d) => { pray(run, d.id); },
  'retune-class': ({ run }, d) => { retuneClass(run, d.id, d.cls, d.weapon || null); },
  'retune-trait': ({ run }, d) => { retuneTrait(run, d.id, d.trait); },
  'retune-humor': ({ run }, d) => { retuneHumor(run, d.id, d.humor); },
  'perk-focus': ({ run }, d) => { setPerkFocus(run, d.id, d.focus); },
  'set-focus': ({ run }, d) => { setPerkFocus(run, d.id, d.focus); },
  'respec-perk': ({ run }, d) => { respecPerk(run, d.id, d.drop); },
  reanimate: ({ run }, d) => { reanimate(run, d.id); },
  'revive-hades': ({ run }, d) => { reviveHades(run, d.id); },
  'restore-revenant': ({ run }, d) => { restoreRevenant(run, d.id); },
  'borrow-favor': ({ run }, d) => { borrowFavor(run, d.kind || 'loan'); },
  'pay-favor-debt': ({ run }, d) => { payFavorDebt(run, d.amount ? Number(d.amount) : null); },
  'borrow-house': ({ run }, d) => { borrowHouse(run, d.id); },
  'pay-house-debt': ({ run }, d) => { payHouseDebt(run, d.id, d.amount ? Number(d.amount) : null); },
  'talk-choice': ({ run }, d) => applyDialogueChoice(run, d.id, d.scene, d.choice), // 8.1: the result (what it did) reaches the page
  'mark-lore': ({ run, codex }, d) => {
    const key = d.key ?? d.entry;
    if (typeof key !== 'string' || !LORE_GATE_KEYS.has(key)) {
      throw new Refused(`Cannot note lore key "${key ?? ''}" for conversations.`);
    }
    if (codex) {
      const unlocked = key.startsWith('rebellion:')
        ? Boolean(codex.seen?.includes(key))
        : Boolean(codex.lore?.includes(key));
      if (!unlocked) throw new Refused(`Lore entry "${key}" is not unlocked in the Codex yet.`);
    }
    if (!(run.loreRead ?? []).includes(key)) run.loreRead = [...(run.loreRead ?? []), key];
  },
  host: ({ run }) => { host(run); },
  enact: ({ run }, d) => { enact(run, d.policy); },
  investigate: ({ run }, d) => { investigate(run, d.id); },
  'covert-op': ({ run }, d) => { covertOp(run, d.op); },
  exhibition: ({ run }, d) => { exhibition(run, d.id, d.index); },
  // The Emperor's summons (5.4.2): a dropdown sends a fighter with an order (index: 'yield' or 'death'); a button refuses.
  summons: ({ run }, d) => { answerSummons(run, d.id, d.index); },
  'refuse-summons': ({ run }) => { refuseSummons(run); },
  rite: ({ run }, d) => { rite(run, d.id); },
  'steward-plan': ({ run }) => { stewardPlan(run); }, // version 6: everyone's job in one click
  // Version 6: the monthly Fortune draft (index: the card), a reroll for Gold, or letting it pass.
  fortune: ({ run }, d) => { chooseFortune(run, Number(d.index), d.drop ?? null); },
  'fortune-reroll': ({ run }) => { rerollFortune(run); },
  'fortune-pass': ({ run }) => { passFortune(run); },
  surgeon: ({ run }, d) => { surgeon(run, d.id, Number(d.index)); },
  build: ({ run }, d) => { buildRoom(run, d.type, d.slot || null); },
  upgrade: ({ run }, d) => { upgradeRoom(run, d.id); },
  advance: ({ run }) => { advanceWeek(run); },
  'advance-tournament': ({ run }) => { advanceToTournament(run); },
  skip: ({ run }) => { skipBout(run); },
  forfeit: ({ run }) => { forfeitBout(run); },
  'pay-tribute': ({ run }) => { payTribute(run); },
  'event-choice': ({ run }, d) => { chooseEvent(run, Number(d.index)); },
  augment: ({ run }, d) => { augment(run, d.id, Number(d.index)); },
  retire: ({ run }, d) => { retire(run, d.id); },
  rename: ({ run }, d) => { rename(run, d.id, d.name); },
  'treat-first': ({ run }, d) => { treatFirst(run, d.id, Number(d.index)); },
  withdraw: ({ run }, d) => withdraw(run, Number(d.tier)),
  fight: (state, d) => {
    const { run } = state;
    const tier = Number(d.tier) || run.topTier;
    // 8.1.1: check the rules before reading the arena, so a closed arena is a refusal, not a crash.
    const why = fightBlocker(run, d.id, tier);
    if (why) throw new Refused(why);
    const bout = boutFor(run, tier); // snapshot before the match changes the arena
    state.match = startMatch(run, d.id, tier);
    state.match.bout = bout;
    const house = houseOf(run, state.match.b.f);
    if (house) state.match.house = { name: house.name, color: house.color };
  },
  'next-round': (state, d) => {
    playRound(state.match, { stance: d.stance });
    return settleMatch(state);
  },
  towel: (state) => {
    throwTowel(state.match);
    return settleMatch(state);
  },
  'leave-fight': (state) => {
    const summary = settleMatch(state); // settles the match if it somehow isn't yet
    state.match = null;
    return summary;
  },
};

export const isGameAction = (name) => Object.hasOwn(GAME_ACTIONS, name);

// Record, then run. Data is copied down to plain strings (what a button's dataset holds).
export function applyGameAction(state, name, data = {}) {
  if (!isGameAction(name)) throw new Refused(`Unknown action: ${name}`);
  const d = Object.fromEntries(Object.entries(data).filter(([k, v]) => k !== 'action' && v !== undefined).map(([k, v]) => [k, String(v)]));
  state.run.actions?.push(Object.keys(d).length ? [name, d] : [name]);
  const result = GAME_ACTIONS[name](state, d);
  checkQuests(state.run); // a quest done by this action is noticed at once (5.4.0)
  return result;
}
