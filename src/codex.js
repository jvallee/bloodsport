// The Codex: an unlockable glossary that persists across careers. Pure.
// Rules entries unlock the first time you see something; lore unlocks when you defeat it.

import { ECONOMY, KINDS, TRAITS, CLASSES, WEAPONS, INJURIES, BOSS_DEBUFFS, BUILDINGS, DECOR, HEAL_WEEKS, STRESS, PERKS, GEAR, TRIBUTE, FAVOR, BLOODIED, KILL_MARKS, TACTICS, HUMORS, FESTIVALS, SCARS, AUGMENTS, SIGNATURES, WEAPON_SIGNATURES, SIGNATURE, MERCY, HOUSES, HUMOUR_DRIFT, AFFINITY, UNREST, ESPIONAGE, HADES, FAVOR_DEBT, HOUSE_DEBT, COMPANIONS, MORALE } from './data.js';
import { oracleLevel } from './ludus.js';
import { boutFor, unlockedTiers } from './run.js';

export const SECTIONS = {
  basics: 'Basics',
  kind: 'Kinds',
  trait: 'Kind traits',
  class: 'Classes',
  weapon: 'Weapon specialties',
  injury: 'Injuries',
  debuff: 'Arena rules',
  building: 'Buildings',
  perk: 'Perks',
  gear: 'Gear',
  rebellion: 'The Rebellion', // v6: hidden until its first entry is found
};
// Sections that stay out of sight (and out of the count) until something in them is discovered.
export const HIDDEN_SECTIONS = ['rebellion'];

export const LORE_GATE_KEYS = Object.freeze(['kind:android', 'kind:orc', 'kind:elf', 'rebellion:mark']);
export function isValidLoreKey(key) { return typeof key === 'string' && LORE_GATE_KEYS.includes(key); }

// PLACEHOLDER (8.0): Palatina kind lore drafts for the designer to review.
const LORE = {
  'kind:human': "Once the indentured stewards and overseers of the Elven estates on Palatina, caught between the silver spires above and the Basa pens below. When Silbannacus rallied the oppressed, humans marched at his back; now they run his courts, fill his debtors' prisons, and crowd his pits: bitter, stubborn, and most dangerous when cornered.",
  'kind:android': "Citizens of the Free Android Coalition, a galactic confederation of self-liberated machines rooted in compassion, impermanence, and the reliving of joy through perfect recall. The Empire is steadily gaining ground in the frontier war; every Android on Palatina's sand is a prisoner whose pacifist core has been forcefully jailbroken by the Emperor's engineers. They learn from every round they lose, caught between gentle philosophy and lethal combat subroutines.",
  'kind:elf': 'The rare, deposed remnants of the High Houses that ruled Palatina before Silbannacus. Elves are remarkably long-lived, commonly spanning three centuries or more, so elder survivors still remember the spires before the Revolution. They forced sapience onto the Basa, kept humans on a ledger-chain, and discovered the computer beneath their roots too late. Even in chains, elves fight like duellists at a court dance: swift, proud, and insufferable while untouched.',
  'kind:orc': "Subjugated early in the Principate's starward expansion, then bio-engineered and chemically dosed for shock aggression by Imperial artificers. Rather than keep them in chains forever, Silbannacus gave the clans eagles, senate seats, and the arena. Orc clans believe a death in the arena feeds their ancestors, and their blood-priests make sure a fallen orc's house still profits from the sacrifice.",
  'class:cestus': 'Boxers in iron-studded gloves called cestus. They start slow and hit harder every round; even the Romans thought them the most brutal of the arena specialists.',
  'class:sagittarius': 'Archers. In old Rome, sagittarii were auxiliaries from the eastern provinces; on Palatina they open every exchange with a volley, gambling on a quick lead or a crippling wound.',
  'class:ornitharius': 'Bird-handlers who fight beside hawks and ravens kept in their quarters. The birds swoop from the first bell, clawing at eyes and distracting every guard.',
  'class:fighter': 'Weapon masters with no single tradition, just a favourite tool and a lifetime of practice with it.',
  'kind:vampire': 'Nocturnal patricians from the tide-locked umbral provinces on the rim, from a world without a sun. They bought peace with Silbannacus by paying their annual tribute in second sons and debtors; they fight best when the sand is soaked and the torches burn low.',
  'kind:basa': 'The earth-bound indigenous people of Palatina\'s tidal coasts, upon whom the old Elven houses forced abstract intelligence in laboratory pens. After helping Silbannacus topple the spires, most Basa turned their backs on books for ocean waves and tradition. Hide like boiled leather, a pounce that clears half the arena, and a rage that grows with every round they win.',
  // PLACEHOLDER (5.3.0): for the designer to rewrite.
  'kind:revenant': 'A gladiator denied the quiet of Hades and carried to the Unnatural Temple of Vulcan. The smith-god\'s priests rebuild them in brass and stitched flesh. They remember every fight, and feel nothing at all.',
  'class:retiarius': 'The net-fighter of old Rome: a trident, a weighted net, and no helmet. Win an exchange and the net flies, leaving the opponent tangled and slow.',
  'class:ashHungry': 'A cult of fire-eaters who believe every wound they cause feeds the flame inside them. The longer a fight runs, the hotter they burn.',
  'class:bloodBearer': 'Fighters with a blade in each hand. Win an exchange against a Blood-Bearer and the second blade is already coming.',
  'class:thornBlade': 'Duellists who fight with a barbed blade and a cruel patience. Every exchange they win leaves something in the wound that slows the next.',
  'class:samnite': 'The oldest gladiators of Rome, armed like the Samnite warriors Rome defeated: a big shield, a short sword, and a wall-like calm even when their head is ringing.',
  'weapon:club': 'Crude, heavy and humiliating. A good hit leaves a champion face-down in the sand.',
  'weapon:fists': "A fist-fighter has no weapon to lose. Their specialty is taking yours away.",
  'weapon:bow': 'Range wins the opening exchanges, before a melee fighter can close the gap.',
  'weapon:spear': 'The oldest reach advantage in the world. Spearmen strike first and keep archers honest.',
  'weapon:axe': 'A heavy, honest weapon. It does not wound so much as open.',
  'weapon:dagger': 'For fighters who strike before the other has drawn breath.',
  'weapon:sword': 'The gladius: short, quick, and as good at turning a blow aside as dealing one.',
  'weapon:flail': 'A ball and chain that wraps around shields and laughs at armour.',
  'weapon:gun': 'Contraband from another century. Loud, armour-piercing, and slow to reload.',
};

const BASICS = [
  ['power', 'Power', 'Decides who wins each round. What matters is the difference (Delta): +1 gives 55%, +3 gives 70%, +5 gives 95% per round. Being out-powered also makes injuries worse.'],
  ['speed', 'Speed', 'Decides who strikes first each round (Speed + a d6 roll). The first striker gets +10% to win the round and rolls to injure before the other can hit back. Speed trains at +6 a week in a season (+3 on the Long Road), and every point faster than your opponent is −4% to be injured (up to −20%).'],
  ['rounds', 'Rounds and matches', 'A match is best of 3 rounds. Each round: strike order (Speed + a die), then Power, then trait bonuses, then a roll for the round winner. Then BOTH fighters try to injure each other, whoever won: the round loser is much easier to hurt (25% vs 10% at even Power, more as the gap grows), and the first striker swings first.'],
  ['champions', 'Championships', 'A fighter becomes Champion of an arena by beating its Boss or winning 3 matches there (+1 Power, one Title per arena). A Championship also crowns them in every arena below it, +1 Power for each Title they did not already hold. Champions are too famous for lower arenas: a Champion who returns to one earns no Prestige or Renown, loses Morale, and costs a little Favour. Rookies (under 5 Renown) are never jeered.'],
  ['deathGate', 'The Death Gate', 'A fighter with fewer than 2 injuries can never die (3 for an Unbreakable Orc). At 2 or more (Poisoned, Maimed, Senseless and Blinded count as 2; Distracted doesn\'t count), losing a round and being hit can be fatal. Capitulate between rounds to guarantee survival.'],
  ['bloodied', 'Bloodied Victory', `Winning a match with 2+ injuries is a Bloodied Victory: the crowd loves it. +${FAVOR.spectacleWin} Favour, +${BLOODIED.renown} Renown, +${BLOODIED.xp} XP and +${BLOODIED.morale} Morale on top of the usual win.`],
  ['kills', 'Kills and marks', `Fighters keep a tally of opponents they kill. ${KILL_MARKS.map((k) => `${k.at} kills earns the mark ${k.name} (${k.desc})`).join('; ')}.`],
  ['tactics', 'Tactics', `Before each round you pick a tactic. ${Object.values(TACTICS).map((t) => `${t.name}: ${t.desc}`).join(' ')} Press beats Feint, Feint beats Guard, Guard beats Press: the side that reads the other gets +10% to win the round. Every class (and several Fighter weapons) also has a favourite tactic that rewards fighting in style unless its class ability is disabled. Opponents choose by their Humour. With an Oracle you see their tell: what they mean to do, usually right. The crowd's hype rises with Press and drama and falls with Guard; at the mark, the crowd is with your fighter (+1 Power that round). All In is only for the Death Gate.`],
  ['humors', 'The Four Humours', `Every fighter has a temperament that shapes how they fight round by round, and which tactic they lean towards. ${Object.values(HUMORS).map((h) => `${h.name}: ${h.desc}`).join(' ')}`],
  ['events', 'Weekly events', 'About one week in four, something happens in or around the Ludus: a brawl, a senator\'s offer, a fever, a wandering trainer. Each card offers a choice with visible stakes; some are a gamble. The week can\'t end until you decide.'],
  ['festivals', "Gods' Days", `Some months end in a festival tournament that favours a style or pays out more. ${Object.entries(FESTIVALS).map(([month, f]) => `${f.name} (${f.god}, end of ${month}): ${f.desc}`).join(' ')}`],
  ['challenger', 'Challengers', `From the Silver Coliseum on, famous fighters draw tougher opponents in your top arena: +1 Power for the opponent per ${ECONOMY.challengerRenown} Renown of the fighter they face, up to +${ECONOMY.challengerMax}.`],
  ['houses', 'Rival houses', `Three rival houses climb the same arenas, and every opponent fights for one of them. Glory ranks the houses: a win is worth its arena tier (three times that for a Boss). Kill a house's fighter and they feud with you: +1 Power against you for ${HOUSES.feudMonths} months. Lose a fighter to them and your house fights for vengeance: +5% win chance against them for ${HOUSES.feudMonths} months. A grudge cools by one month at every fight day; the standings and each opponent's card show how long is left. The Grand Tournament's champion fights for the leading rival. At the start of each winter the Emperor pays a year-end purse to the top two houses in the standings (8 and 4 Gold × the year), before tribute is collected.`],
  ['scars', 'Scars', `Surviving a severe wound (Concussed or worse) can leave a lasting scar against the style of fighter who caused it, melee or ranged. ${Object.values(SCARS).map((x) => `${x.name}: ${x.desc}`).join(' ')} Most scars leave a fighter Enraged. Choleric fighters never turn Afeared; Melancholic ones do a quarter of the time, others only now and then.`],
  ['cyborg', 'Cyborg surgery', `With a Medbay level 2+, a Maimed limb or a Blinded eye can be replaced for good. ${Object.values(AUGMENTS).map((x) => `${x.name}: ${x.desc}`).join(' ')} It costs Gold and 1 Renown: the crowd distrusts machines.`],
  ['retire', 'Retirement', 'A veteran (level 4+ or holding a Title) can retire to the Hall of Champions: the house gains Prestige and the roster takes heart. The Hall remembers them across careers.'],
  ['signatures', 'Signature moves', `From level ${SIGNATURE.level}, every fighter can unleash their signature move once per fight, for one round (the ★ button on the fight screen, before any round). ${Object.entries(SIGNATURES).filter(([k]) => k !== 'fighter').map(([k]) => `${CLASSES[k].name}: ${SIGNATURES[k].name} (${SIGNATURES[k].desc})`).join(' ')} Fighter (by weapon group): Bladed (Sword, Dagger, Axe): ${WEAPON_SIGNATURES.bladed.name} (${WEAPON_SIGNATURES.bladed.desc}) Heavy (Club, Flail, Fists): ${WEAPON_SIGNATURES.heavy.name} (${WEAPON_SIGNATURES.heavy.desc}) Ranged (Bow, Spear, Gun): ${WEAPON_SIGNATURES.ranged.name} (${WEAPON_SIGNATURES.ranged.desc}) Seasoned opponents have theirs too (from level ${SIGNATURE.bossLevel}: in every round of a Boss tournament, otherwise only in a tournament's Final), and save it for when they fall behind, or for Round 3.`],
  ['mercy', 'Thumbs up or down', `After a win over an opponent who is wounded but alive, you decide their fate. Spare them: +${MERCY.spareFavor} Imperial Favour in your top arena, but only when mercy is wanted: if the crowd roars for blood, or the Emperor has demanded a death this month, he gives nothing for clemency. Finish them: +${MERCY.killRenown} Renown and a kill toward the kill marks. The crowd calls for blood against a feuding house or a fighter left at the Death Gate, and for mercy otherwise; giving it what it wants adds +${MERCY.crowdRenown} Renown and +${MERCY.crowdMorale} Morale. A kill the crowd demanded is the crowd's will, so their house can't hold it against you; killing when the crowd wanted mercy makes their house swear a feud.`],
  ['brackets', 'Three-match tournaments', 'From the Silver Coliseum up (and in the Grand Tournament), a tournament is three matches in a row for one fighter: a Quarter-final and a Semi-final against weaker opponents, then the Final against the arena\'s listed opponent. Injuries carry over between matches. Each early win pays a small purse and XP; the prize comes with the Final. Lose any match and the tournament is lost. Between matches you can withdraw, which counts as capitulating.'],
  ['affinity', 'Wound styles', `Some fighters leave a signature wound. After a blow lands, their style may turn the rolled wound into theirs: Dagger, Serrated Spatha, Thorn-Blade and Blood-Bearer make it Bleed; Club, War Maul and Cestus Concuss, or on a heavy blow leave them Senseless; Axe, Executioner's Axe and Flail turn a heavy blow into Maimed; Bow, Hunter's Bow and Ornitharius turn one into Blinded (${AFFINITY.steer / 1000}% each). Styles only steer: the new wound never counts for more at the Death Gate than the one rolled. Only single-use items (Viper Venom, Blood Thinner, Blinding Powder) can push a hard hit (${AFFINITY.minScore}+) one step heavier. The Whetstone Rack and Viper Terrarium add the same in a fighter's room.`],
  ['espionage', 'Moles and covert ops', `A Mutinous fighter can be bought by a feuding house (or by the palace, once it suspects you), and some months a Market fighter is a rival's mole, cheap for their Power. A mole hides their first week, then leaves clues; once a clue is found you can investigate any fighter for ${ESPIONAGE.investigate} Gold (an Oracle Lv 2 or the Whispering Gallery names two suspects). Unmasked, execute them, turn them into a double agent, or ransom them back. With a Liaison or the Whispering Gallery you can run one covert op a month against your next top-arena opponent: steal their playbook, doctor their wine, or bribe their armourer. Get caught, and it costs Favour, or a feud.`],
  ['towel', 'Capitulating', 'Between rounds you can capitulate: you lose the buy-in and the match, but your fighter is guaranteed to survive. (Forfeiting is different: it gives up a bout before it starts.)'],
  ['stress', 'Stress', `Training (+${STRESS.train}) and fighting (+${STRESS.fight}) raise it; rest (${STRESS.rest}) lowers it. At ${STRESS.overtrained}+ a fighter is overtrained: no training, and −1 Power with one ability lost in the arena.`],
  ['armor', 'Armour', 'Alloyed Skin and Ego Armour lower your chance to be injured. Gun (rounds 1 and 3) and Flail ignore armour, but not Speed evasion.'],
  ['prestige', 'Prestige and House level', "Your house's reputation. Staked as tournament buy-ins and won back with interest. Reaching 12 / 30 / 60 / 110 raises your House level for good, unlocking room plots and buildings."],
  ['favor', 'Imperial Favour', 'The Emperor\'s opinion of your house (0–100). Boss wins, upsets and Bloodied Victories raise it. Losing or forfeiting a Boss in your top arena, capitulating there, crushing weak opponents in lower arenas, and unpaid tribute lower it. At 0 you are executed.'],
  ['scouted', 'Scouted', 'Opponents study fighters who keep fighting in your top arena. A fighter who fought there last tournament week faces +1 opponent Power there this time. Sit them out of the top arena for a month (lower arenas are fine) and the scouting fades.'],
  ['tribute', 'Tribute', `Each winter Censor Numerius Gallo collects the Emperor's tribute: ${TRIBUTE.perYear} Gold × the year. You can pay early from the week panel. If you can't pay, he takes all your Gold and ${-FAVOR.unpaidTribute} Favour. It only ends the career if Favour reaches 0.`],
  ['arenas', 'Arenas and divisions', 'Every arena you have reached holds a bout each tournament week, and you may send one fighter to each. Your highest arena is your top arena: only its Bosses move you up, and Boss results, forfeits and capitulating count for Favour only there. Lower arenas pay half the Prestige and half the Gold per tier down, and crushing a much weaker opponent there angers the crowd.'],
  ['growth', 'Levels and perks', 'Fighters earn XP from every match (more for wins, Bosses and upsets). Each level lets you choose 1 of 3 perks: stat boosts, combat edges, or combo perks that need both Power and Speed.'],
  ['renown', 'Renown', 'Fame. Wins (especially Bosses and upsets) raise it; capitulating lowers it. Every 5 Renown adds +1 Gold to a fighter\'s winnings, but famous fighters expect better rooms.'],
  // 8.1.3 PLACEHOLDER: one more fight before refusing; fame expects less in winter.
  ['morale', 'Morale', `Drifts each week toward comfort (Quarters level, decor, Entertainment Room) minus expectations (Renown). 80+: Inspired, +5% win chance. Below 40: Discontented, won't train. Below 20: Mutinous: they take one more fight to earn back their pride (one tournament, or the Emperor's summons), then refuse until their Morale climbs out. In winter, with no tournaments, fame expects only ${Math.round(MORALE.winterExpects * 100)}% as much. Every Mutinous fighter adds to the house's unrest each week (more if Choleric, a convict, a champion or by a Skull Rack); it cools while nobody is Mutinous. At ${UNREST.warn} you are warned; at ${UNREST.threshold} the chains break: pay to calm them, send in the guards (lose, and the Ludus falls), or, in the rebels' cause, turn them on the Palatine. A Revenant feels nothing: their Morale settles at 50 whatever the room.`],
  ['items', 'Fight items', 'Single-use items from the Apothecary (in the Market): War Paint, Adrenaline Draught, Blessed Bandage, Iron Tonic, Viper Venom, Blood Thinner, Blinding Powder, Berserker Mushroom, Throwing Net, Smelling Salts and Crowd Bribe. Use them before Round 1 or between rounds: one of each kind per fight, though different items can be combined. Boosts last the next round only.'],
  ['gear', 'Gear and the storeroom', 'Each fighter has a weapon and an armour slot. Gear and decor belong to the house: buy them, hand them out, take them back. A fallen or released fighter\'s things return to the storeroom. Beaten opponents sometimes drop their gear (Bosses always do). Spare gear sells back for half its price.'],
  ['decor', 'Room decor', `Items for a fighter's quarters, in three groups. Comfort pieces add comfort (Morale); Arena Craft pieces help certain fighters in a fight; Temperament pieces reshape a fighter's Humour: the piece with the most copies in a room changes its occupant's Humour after ${HUMOUR_DRIFT.weeks} weeks, for good (while two pieces are tied, the change waits). Most items add comfort; the Spiky Bed adds none. ${Object.values(DECOR).map((d) => `${d.name}: ${d.effect}`).join(' ')}`],
  // PLACEHOLDER (8.0): Palatine Engine & Emperor Silbannacus lore draft for the designer.
  ['palatine', 'The Palatine Engine and Emperor Silbannacus', 'Three centuries ago, the 3rd-century Roman usurper Marcus Silbannacus was plucked from Earth by the Palatine Engine, an ancient, near-omnipotent arcane computer buried beneath the crust of Palatina. Silbannacus charmed the bored machine with Roman law and the drama of bloodsport; it granted him near-immortality alone, leaving him to build everything else with cunning and steel. Allying with the world\'s indentured Humans and indigenous Basa, he overthrew the ruling Elven High Houses and launched the Astral Principate into the stars.'],
  // PLACEHOLDER (8.0): Legate Cassian Vane lore draft for the designer.
  ['rightHand', 'Legate Cassian Vane', 'First Legate of the Games and Master of Imperial Petitions, Emperor Silbannacus\'s Right Hand. While the undying Princeps watches only the Imperial Coliseum and the Grand Tournament, Legate Vane runs the lower circuits of Palatina, issues palace spectacle demands, warns failing Lanistas, and brokers emergency Favour Debt advances against the Princeps\' patience.'],
  // PLACEHOLDER (8.0): Censor Numerius Gallo lore draft for the designer.
  ['taxCollector', 'Censor Numerius Gallo', 'Censor of the Winter Rolls and Imperial Tax Collector. Every winter he weighs your Ludus Tribute on his calibrated brass beam, audits unpaid Favour Debt interest, and certifies inter-house debt liens. To Gallo, a gladiator\'s triumph and a Lanista\'s execution are simply column totals that must reconcile to zero.'],
  // PLACEHOLDER (8.0): Temple of Hades vs. Vulcan summary draft for the designer.
  ['hades', 'Temple of Hades vs. Vulcan', `Two very different answers to death on the sand. The Temple of Hades (buildable from House level 1) revives a fallen gladiator whole within ${BUILDINGS.hades.per[0]} to ${BUILDINGS.hades.per[1]} weeks of death, preserving their soul, name, Humour, friendships and story for a steep Gold tithe (from ${HADES.price} Gold + ${HADES.perTier} per tier; each subsequent revival of the same soul costs +50% more Gold, with no hard cap). It can also restore a hollowed Core Companion raised by Vulcan for ${HADES.restoreGold} Gold and ${HADES.restoreFavor} Favour. The Unnatural Temple of Vulcan keeps ordinary bodies for ${BUILDINGS.vulcan.per[0]} or ${BUILDINGS.vulcan.per[1]} weeks (${BUILDINGS.vulcan.per[0] + COMPANIONS.vulcanBonusWeeks} or ${BUILDINGS.vulcan.per[1] + COMPANIONS.vulcanLv2BonusWeeks} weeks for Core Companions) and costs far less, but raises them as a hollow brass-stitched Revenant whose living voice is gone.`],
  // PLACEHOLDER (8.0): Debt and liens rules summary draft for the designer.
  ['debt', 'Debt and liens', `A desperate house can raise immediate Gold in two ways. Favour Debt (brokered by Legate Cassian Vane) trades Imperial Favour for Gold via a Writ (requires ${FAVOR_DEBT.writMinFavor}+ Favour) or a Palatine Loan (requires ${FAVOR_DEBT.loanMinFavor}+ Favour). A Palatine Loan carries a first-month grace period (4 full weeks before the first monthly audit), then is audited monthly by Censor Gallo (${FAVOR_DEBT.monthlyFavorInterest} Favour/month, or ${FAVOR_DEBT.overdueFavorInterest} Favour/month when overdue, floored at 1 Favour on routine audits); at term end (${FAVOR_DEBT.termMonths} months) it auto-settles when solvent, with winter tribute settled first. Rival House Debt borrows Gold from up to ${HOUSE_DEBT.maxActive} non-feuding rival houses (+${Math.round((HOUSE_DEBT.usury - 1) * 100)}% usury, waived if they owe you a life-debt); every month a rival house loan goes unpaid, their gladiators fight harder against you in the arena (+3% win at start, escalating to +1/+2/+3 Power, +5%/+10% win and injure, and purse garnishment). Once a rival house loan is at least 1 month unpaid, sparing their beaten fighter when the crowd calls for blood forgives ${HOUSE_DEBT.spareForgiveBase} Gold plus ${HOUSE_DEBT.spareForgivePerTier} per arena tier.`],
  // PLACEHOLDER (8.0): Core Companions and Keepsakes summary draft for the designer.
  ['companions', 'Core Companions and Keepsakes', 'Five famed gladiators: Unit-non-machine-91 ("Nona", an affectionate barracks truncation of non-machine, not Latin ninth), Tarek of the Salt-Reach, Varok of Clan Varg, Solace-4, and Vaelen of Fallen House Aethelgard. Each carries personal traits, strong memories, and their own ambitions. Listen closely when you speak with them: furnishing their quarters with what brings them peace (while avoiding pieces they despise) awakens a cherished Keepsake, and the Shrine of Fortuna on your villa roof lets you re-tune their class, trait and Humour.'],
];

function ruleText(cat, id) {
  if (cat === 'kind') {
    const k = KINDS[id];
    return `Base Power ${k.basePower}. Each ${k.name} has one of these traits: ${k.traits.map((t) => TRAITS[t].name).join(', ')}.`;
  }
  if (cat === 'trait') { // 7.12.1 (the designer): say whose trait it is
    const kind = Object.values(KINDS).find((k) => k.traits.includes(id));
    return `${kind ? `${kind.name} trait. ` : ''}${TRAITS[id].desc}`;
  }
  if (cat === 'class') return `${CLASSES[id].ability}: ${CLASSES[id].desc}`;
  if (cat === 'weapon') return `${WEAPONS[id].ability}: ${WEAPONS[id].desc}`;
  if (cat === 'injury') {
    const i = INJURIES.find((x) => x.tag === id);
    return `${i.desc} Injury roll ${i.min}–${i.max}. Heals in ${HEAL_WEEKS[id]} Medbay week${HEAL_WEEKS[id] > 1 ? 's' : ''}.`;
  }
  if (cat === 'debuff') return BOSS_DEBUFFS[id].desc;
  if (cat === 'perk') return `${PERKS[id].desc}${PERKS[id].reqText ? ` Requires ${PERKS[id].reqText}.` : ''}${PERKS[id].repeatable ? ' Can be taken again: it stacks.' : ' Once only: never offered again after you take it.'}`;
  if (cat === 'gear') return `${gearText(GEAR[id])} ${GEAR[id].slot === 'weapon' ? 'Weapon' : 'Armour'}, ${GEAR[id].price} Gold.`;
  if (cat === 'building') {
    const b = BUILDINGS[id];
    const levels = b.per.length > 1 ? `${b.effect(b.per[0])} at level 1, up to: ${b.effect(b.per.at(-1))}.` : `${b.effect(b.per[0])}.`; // one level: say it once (playtest LLM-11)
    return `${levels} Build cost ${b.cost[0]} Gold.${b.unique ? ' One per estate.' : ''}`;
  }
  return '';
}

// A gear slot as players read it (the code's 'armor' slot is spelled the British way on screen).
export const slotLabel = (slot) => (slot === 'armor' ? 'armour' : slot);

// Plain description of a gear item's effects, e.g. "+1 Power, −10% chance to be injured."
export function gearText(g) {
  const bits = [];
  if (g.power) bits.push(`${g.power > 0 ? '+' : '−'}${Math.abs(g.power)} Power`);
  if (g.speed) bits.push(`${g.speed > 0 ? '+' : '−'}${Math.abs(g.speed)} Speed`);
  if (g.injure) bits.push(`+${g.injure / 1000}% chance to injure`);
  if (g.guard) bits.push(`−${g.guard / 1000}% chance to be injured (armour)`);
  if (g.win) bits.push(`+${g.win / 1000}% win chance`);
  return `${bits.join(', ')}.`;
}

const nameOf = (cat, id) => ({ kind: KINDS, trait: TRAITS, class: CLASSES, weapon: WEAPONS, debuff: BOSS_DEBUFFS, building: BUILDINGS, perk: PERKS, gear: GEAR })[cat]?.[id]?.name
  ?? INJURIES.find((i) => i.tag === id)?.name;

// v6, the hidden plot: entries only the plot can unlock. Placeholder text, for the designer's voice.
const REBELLION = [
  ['mark', 'The broken chain', 'The rebels\' sign, chalked on doors across the city. Copy it, and they know you have answered.'],
  ['political', 'Political prisoners', 'Some of the Liaison\'s prisoners were locked up for what they said, not what they did. Their prison records give them away to anyone who reads closely, and they always come cheap: someone pays to place them in a house.'],
  ['officer', 'The Officer', 'A former centurion. Freed, an officer arms your barracks for the rising without costing you any gear.'],
  ['scribe', 'The Scribe', 'A clerk from the palace archives. Freed, a scribe sometimes sends a forged imperial pass, good for one visit from the Praetorians.'],
  ['priest', 'The Priest', 'A priest of a forbidden god. Freed, a priest\'s blessing lifts every fighter\'s Morale each month.'],
  ['courier', 'The Courier', 'A runner who knows every alley. Freed, a courier keeps the Praetorians looking elsewhere: suspicion falls each month.'],
  ['suspicion', 'The Emperor\'s eye', 'Every favour you do the rebels draws the palace\'s attention, and so does every prisoner and every freed contact. A Praetorian taking notes, Favour slipping for no reason, a curious guest: these are the signs. Ignore them and the Praetorians come at dawn.'],
  ['freed', 'The freed', 'Everyone you free becomes a contact outside the Ludus. When the day comes, they will be in the crowd: each one a voice cheering your champion (+5% win chance, up to +20%). The armed barracks rise with them (+10%).'],
  ['usurper', 'Silbannacus', 'He took the throne with a knife and a bribed legion, and he has feared knives ever since. The rebels say a usurper can be usurped.'],
  ['coup', 'The day of the games', 'When the barracks are armed, the rebels trust you, and your champion is ready, the Emperor will come to watch the Grand Final. If your champion wins it, the empire changes hands.'],
];

// Every entry, grouped by section. Basics are always unlocked.
export const ENTRIES = [
  ...BASICS.map(([id, name, rules]) => ({ key: `basics:${id}`, cat: 'basics', name, rules, always: true })),
  ...Object.keys(KINDS).map((id) => ({ key: `kind:${id}`, cat: 'kind', id })),
  ...Object.keys(TRAITS).map((id) => ({ key: `trait:${id}`, cat: 'trait', id })),
  ...Object.keys(CLASSES).map((id) => ({ key: `class:${id}`, cat: 'class', id })),
  ...Object.keys(WEAPONS).map((id) => ({ key: `weapon:${id}`, cat: 'weapon', id })),
  ...INJURIES.filter((i) => i.tag !== 'death').map((i) => ({ key: `injury:${i.tag}`, cat: 'injury', id: i.tag })),
  ...Object.keys(BOSS_DEBUFFS).map((id) => ({ key: `debuff:${id}`, cat: 'debuff', id })),
  ...Object.keys(BUILDINGS).map((id) => ({ key: `building:${id}`, cat: 'building', id })),
  ...Object.keys(PERKS).map((id) => ({ key: `perk:${id}`, cat: 'perk', id })),
  ...Object.keys(GEAR).map((id) => ({ key: `gear:${id}`, cat: 'gear', id })),
  ...REBELLION.map(([id, name, rules]) => ({ key: `rebellion:${id}`, cat: 'rebellion', name, rules, hidden: true })),
].map((e) => ({ ...e, name: e.name ?? nameOf(e.cat, e.id), rules: e.rules ?? ruleText(e.cat, e.id), lore: LORE[e.key] ?? null }));

export const createCodex = () => ({ seen: [], lore: [], fresh: [] });

const fighterKeys = (f) => [`kind:${f.kind}`, f.kindTrait && `trait:${f.kindTrait}`, f.cls && `class:${f.cls}`, f.weapon && `weapon:${f.weapon}`].filter(Boolean);

function unlock(codex, list, keys) {
  const added = [];
  for (const k of keys) {
    if (!codex[list].includes(k)) {
      codex[list].push(k);
      if (!codex.fresh.includes(k)) codex.fresh.push(k);
      added.push(k);
    }
  }
  return added;
}

// Everything visible in the career right now. Returns the newly unlocked keys.
export function discover(codex, run) {
  const keys = [];
  const opponents = unlockedTiers(run).map((t) => run.arenas[t].opponent);
  for (const f of [...run.market, ...run.roster, ...run.fallen, ...opponents, ...(run.liaisonOffers ?? [])].filter(Boolean)) {
    keys.push(...fighterKeys(f));
    for (const i of f.injuries) keys.push(`injury:${i.tag}`);
    for (const p of [...(f.perks ?? []), ...(f.pendingPerks ?? []).flat()]) keys.push(`perk:${p}`);
    for (const g of [f.gear?.weapon, f.gear?.armor]) if (g) keys.push(`gear:${g}`);
  }
  for (const g of [...(run.inventory?.gear ?? []), ...(run.armourerStock ?? [])]) keys.push(`gear:${g}`);
  for (const [id, b] of Object.entries(BUILDINGS)) if (run.prestigeLevel >= b.req[0] && !b.secret) keys.push(`building:${id}`); // a secret building only once built
  for (const t of unlockedTiers(run)) {
    if (boutFor(run, t).boss || oracleLevel(run) >= 2) keys.push(`debuff:${run.arenas[t].debuff}`);
  }
  for (const [id, b] of Object.entries(BUILDINGS)) if (run.buildings.some((x) => x.type === id)) keys.push(`building:${id}`);
  keys.push(...rebellionKeys(run));
  return unlock(codex, 'seen', keys);
}

// v6: what the player has learned about the rebellion so far.
function rebellionKeys(run) {
  const p = run.plot;
  if (!p) return [];
  const keys = [];
  if (p.trust > 0 || p.stage !== 'mark') keys.push('rebellion:mark', 'rebellion:political');
  // A cell is learned from someone you freed: never from a prisoner just bought (playtest #7: that unmasked them).
  for (const c of p.freed.map((x) => x.cell)) keys.push(`rebellion:${c}`);
  if (p.suspicion >= 20) keys.push('rebellion:suspicion');
  if (p.freed.length) keys.push('rebellion:freed');
  if (['cause', 'ready'].includes(p.stage) || ['coup', 'martyr'].includes(p.ended)) keys.push('rebellion:usurper');
  if (p.stage === 'ready' || ['coup', 'martyr'].includes(p.ended)) keys.push('rebellion:coup');
  return keys;
}

// After a match: injuries both fighters took, and lore for whatever you defeated.
export function discoverMatch(codex, match) {
  const keys = [...match.a.f.injuries, ...match.b.f.injuries].map((i) => `injury:${i.tag}`);
  if (match.debuff) keys.push(`debuff:${match.debuff}`);
  const added = unlock(codex, 'seen', [...keys, ...fighterKeys(match.b.f)]);
  if (match.result?.winner === 'A') added.push(...unlock(codex, 'lore', fighterKeys(match.b.f).filter((k) => LORE[k])));
  return added;
}

export const isUnlocked = (codex, entry) => entry.always || codex.seen.includes(entry.key);
export const hasLore = (codex, entry) => codex.lore.includes(entry.key);

export function progress(codex) {
  // Hidden entries only count once found, so the total never hints at them.
  const total = ENTRIES.filter((e) => !e.always && (!e.hidden || isUnlocked(codex, e))).length + ENTRIES.filter((e) => e.lore).length;
  const found = ENTRIES.filter((e) => !e.always && isUnlocked(codex, e)).length + ENTRIES.filter((e) => e.lore && hasLore(codex, e)).length;
  return { found, total };
}

export function loadCodex(text) {
  try {
    const c = JSON.parse(text);
    if (Array.isArray(c?.seen) && Array.isArray(c?.lore)) return { seen: c.seen, lore: c.lore, fresh: Array.isArray(c.fresh) ? c.fresh : [] };
  } catch { /* fall through */ }
  return createCodex();
}
