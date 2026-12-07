// Player-facing explanations shared by the web UI and the text port, so both always say the same thing. Pure.

import { ECONOMY, FAVOR, MORALE, STRESS, BRACKET, HOUSES, signatureDef } from './data.js';
import { computePower, computeSpeed, effectiveInjuries, deathGateAt, opponentUnleashesNext } from './fight.js';
import { boutFor, matchOptions, fightPowers, isChampionOf, bossLossFavor, GRAND_TIER, houseOf, opponentFor, crushingGapFor, hasBracket } from './run.js';

// Warnings about sending this fighter to this arena. Each has text and a tone ('warn' | 'bad' | 'info').
export function fighterWarnings(run, f, tier) {
  const bout = boutFor(run, tier);
  const opp = opponentFor(run, tier);
  const opts = matchOptions(run, f, tier);
  const out = [];
  if (f.stress >= STRESS.overtrained) out.push({ tone: 'bad', text: `Overtrained (Stress ${f.stress}): −1 Power and one ability lost` });
  const hurt = effectiveInjuries(f);
  const gate = deathGateAt(f, opts.debuff);
  if (hurt >= gate) out.push({ tone: 'bad', text: `Death Gate open (${hurt} injuries): can die on a lost round` });
  else if (hurt) out.push({ tone: 'warn', text: `${hurt} injur${hurt === 1 ? 'y' : 'ies'}` });
  if (!bout.top && tier !== GRAND_TIER) {
    const { mine, theirs } = fightPowers(run, f, tier);
    const gap = mine - theirs;
    if (isChampionOf(f, tier)) out.push({ tone: 'bad', text: `Champion here: a win earns no Prestige or Renown, and costs ${-FAVOR.championReturn} Favour and ${-MORALE.crowdJeers} Morale` });
    else if (f.renown >= ECONOMY.knownRenown && gap >= crushingGapFor(run, tier)) out.push({ tone: 'bad', text: `Crushing mismatch (+${gap} Power, ${f.renown} Renown): a win earns no Renown and costs ${-FAVOR.crushingWin} Favour and ${-MORALE.crowdJeers} Morale` });
    else if (f.renown < ECONOMY.knownRenown) out.push({ tone: 'info', text: 'Rookie: the crowd won\'t jeer them here' });
  }
  if (opts.scouted) out.push({ tone: 'warn', text: `Scouted: opponent +${opts.scouted} Power (your fighter fought here last month, so they've been studied; a month out of the top arena resets it)` });
  if (opts.grudge > 0) out.push({ tone: 'bad', text: `Feud: ${houseOf(run, opp).name} wants revenge (opponent +${opts.grudge} Power)` });
  if (opts.grudge < 0) out.push({ tone: 'info', text: `${houseOf(run, opp).name} owes you a life (opponent ${opts.grudge} Power)` });
  if (opts.vengeance) out.push({ tone: 'info', text: `Vengeance on ${houseOf(run, opp).name}: +${HOUSES.vengeanceWin / 1000}% win chance` });
  if (opts.debt) {
    const hName = houseOf(run, opp)?.name ?? 'Creditor house';
    const dBits = [
      opts.debt.power ? `opponent +${opts.debt.power} Power` : '',
      opts.debt.win ? `opponent +${Math.round(opts.debt.win / 1000)}% win` : '',
      opts.debt.injure ? `opponent +${Math.round(opts.debt.injure / 1000)}% injure` : '',
      opts.debt.garnish ? `${Math.round(opts.debt.garnish * 100)}% purse garnish` : '',
    ].filter(Boolean).join(', ');
    out.push({ tone: 'bad', text: `${opts.debt.label ?? 'House debt'} (${hName}): ${dBits}` });
  }
  if (opts.challenger) out.push({ tone: 'warn', text: `Challenger: opponent +${opts.challenger} Power (famous fighters draw tougher opponents)` });
  return out;
}

// What's at stake in this arena, in plain words.
export function arenaStakes(run, tier) {
  const bout = boutFor(run, tier);
  if (!bout.top) {
    return `Lower arena: no Favour for winning; Prestige and the purse are halved per tier below your top arena. Rookies (under ${ECONOMY.knownRenown} Renown) fight here freely. `
      + `A known fighter winning with ${ECONOMY.crushingGap}+ more Power is jeered (${FAVOR.crushingWin} Favour, ${MORALE.crowdJeers} Morale, no Renown)${hasBracket(tier) ? `; in a tournament only the Final is judged, at ${ECONOMY.bracketCrushingGap}+` : ''}; `
      + `a Champion of this arena gets no Prestige or Renown and costs ${-FAVOR.championReturn} Favour. `
      + `Win ${ECONOMY.titleWins} times here (or beat the Boss) to become its Champion. Upsets and Bloodied Victories (wins with 2+ injuries) still earn Favour.`;
  }
  if (!bout.boss) return '';
  if (tier === GRAND_TIER) return `Win: the career. Lose: ${bossLossFavor(tier, run)} Favour and try again next month.`;
  const notes = [];
  if (hasBracket(tier) && !run.setup?.decrees?.includes('harshJudges')) {
    notes.push(`${Math.round(bossLossFavor(tier, run) * BRACKET.earlyBossLoss)} if you fall before the Final`);
  }
  if (hasBracket(tier) && BRACKET.bossFinalRefund) {
    notes.push('lose the Final itself and the buy-in comes back');
  }
  const detail = notes.length ? ` (${notes.join('; ')})` : '';
  return `Win: the arena's Title (+1 Power) for a fighter who isn't its Champion yet, +${FAVOR.bossWin} Favour and the next arena. Lose: ${bossLossFavor(tier, run)} Favour${detail}. Forfeit: ${bossLossFavor(tier, run) + FAVOR.forfeitExtra} Favour.`;
}

// 8.1.4 (playtest: executed after losing to the same Boss again and again without seeing it coming): what losing to
// your top arena's Boss does to Favour, counted at the full Boss loss (a bracket's early rounds cost less). `ends`: a loss
// ends the career. Tone: 'bad' if it ends it, 'warn' if one more loss after that would, else 'info'. Null when this
// isn't your top arena's Boss. PLACEHOLDER wording.
export function bossFavorRisk(run, tier) {
  const bout = boutFor(run, tier);
  if (!bout.top || !bout.boss) return null;
  const loss = -bossLossFavor(tier, run);
  const after = run.favor - loss;
  const ends = after <= 0;
  const next = !ends && after - loss <= 0;
  const beaten = run.history.filter((h) => h.tier === tier && h.boss && !h.won && !h.skipped).length;
  const again = beaten ? ` This Boss has beaten you ${beaten === 1 ? 'once' : `${beaten} times`}.` : '';
  const text = ends
    ? `A loss here ends the career: you have ${run.favor} Favour and losing to the Boss costs ${loss}.${again}`
    : `You have ${run.favor} Favour; losing to the Boss leaves ${after}${next ? ', and one more loss after that ends the career' : ''}.${again}`;
  return { loss, after, beaten, ends, tone: ends ? 'bad' : next ? 'warn' : 'info', text };
}

// Power and Speed each side brings to the next round, including queued and guaranteed opponent signatures.
export function roundStats(match) {
  const round = Math.min(3, match.round + (match.over ? 0 : 1)) || 1;
  let a = match.a;
  let b = match.b;
  if (opponentUnleashesNext(match)) {
    const sig = signatureDef(b.f);
    if (sig) {
      a = { ...a, boosts: sig.foe ? [...(a.boosts ?? []), { ...sig.foe, name: sig.name, round }] : a.boosts };
      b = { ...b, boosts: sig.boost ? [...(b.boosts ?? []), { ...sig.boost, name: sig.name, round }] : b.boosts, ash: sig.ash ? (b.ash ?? 0) + sig.ash : b.ash };
    }
  }
  const side = (c, o) => {
    const p = computePower(c, o, round);
    return { power: p.total, speed: computeSpeed(c, round).total, mods: p.mods };
  };
  return { round, A: side(a, b), B: side(b, a) };
}
