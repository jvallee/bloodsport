# Blood and Circus — Fight Rules (Web MVP)

Combat follows Tab 4 and Tab 6 of the design doc: the Power Delta table, the 5-step round order (4A → 4B → 4C), and the Escalating Injury Table with the 2-Injury Death Gate.

## Placeholder decisions (tune after playtesting)

These are not from the design doc. They exist so the MVP can be built now. Items marked **(amended)** differ from the first draft of these placeholders; the reason is given inline.

### 1. Match win — (amended)
- Best of 3: the match ends as soon as one fighter wins 2 rounds.
- A fighter who dies loses the match immediately. Capitulating is a loss.
- The towel prompt appears after Round 1, and after Round 2 only when the score is 1–1.
- *Why amended:* if all 3 rounds are always played, a fighter leading 2–0 must fight a round that can only hurt them, and capitulating would forfeit a match already won. Round 3 traits (Cestus +15%, Melancholic, Phlegmatic) still matter in every 1–1 decider.

### 2. Economy — (amended)
- Start: **10 Gold, 5 Prestige.**
- Buy-ins: **1 / 2 / 3 Prestige** (Tournament 1 / Tournament 2 / Boss), paid on entry.
- Win: buy-in returned **×2** (net +1 / +2 / +3 Prestige) plus **3 / 5 / 8 Gold**.
- Loss or towel: buy-in lost, **+1 Gold** participation cut.
- Costs: fighter **3 Gold**, training **1 Gold** per +1 stat, room decor **1 Gold** per stack (max 3 per type), Medbay **2 Gold** per injury healed (instant in the MVP, since there's no calendar).
- **Morale is deferred.** Nothing in the MVP changes it, so it is not tracked or used as a loss condition.
- *Why amended:* the draft had no Prestige reward for a win, so 5 Prestige couldn't cover 1 + 2 + 3 buy-ins and the Boss was unreachable. It also gave Gold nothing to buy besides fighters.

### 3. Opponents and run structure
- One match per tournament, in the order Tournament 1 → Tournament 2 → Boss. You advance whether you win or lose; only the Boss decides the run.
- Opponent Power: **5 / 7 / 9**. Speed 3. Random Kind, Kind trait and Class (same rules as the player's fighters).
- **Boss debuff (amended):** *First Injury Counts Double*. The first injury your fighter takes in the match has weight 2, which opens the Death Gate immediately.
  - *Why:* "Rainy Mud" uses the retired initiative-pass system, and the MVP has no healing passives for "No Healing Passives" to disable.
- **Win:** beat the Boss.
- **Loss (amended during implementation):** after a match, either you have no fighters and less than 3 Gold (so you can't recruit one), or you can't afford the next buy-in.
  - *Why:* "no living fighters" alone would end the run before the first recruit. "Gold and Prestige both 0" is already covered by the buy-in check.
- **Opponent decor:** an opponent whose build uses decor (Ornitharius, Firebug) gets 1 / 2 / 3 stacks at Tournament 1 / 2 / Boss.

### 4. Stats
- Fighters start at **Power 5, Speed 3**.
- Each training action gives **+1 Power or +1 Speed** (1 Gold), up to **3 total points per fighter** (Trainer Lv 1 cap).
- Trainer Lv 1 option `P:0 S:2` corrected to **`P:0 S:3`**.

### 5. Traits — (amended)
Each fighter has **1 Kind trait + 1 Class**, rolled at recruitment:

| Kind | Kind trait pool (one rolled) |
| :--- | :--- |
| Human | Hateful, Masochist |
| Android | Quantum Analyzer, Alloyed Skin, Perpetual Motion Machine |
| Elf | Firebug, Footwork, Ego Armour, Elven Eyes |
| Orc | Blood Faith; **starts at Power 6** to make up for having no combat trait |

- Classes: Cestus, Sagittarius, Ornitharius, Fighter (with one random Weapon Specialty out of the 7).
- *Why amended:* Perpetual Motion Machine is an Android **Kind** trait, not a Class, and the worksheet's "Android/Quantum Analyzer" build already pairs Android with a Kind trait. Classes stay the 4 core ones. *Versatile Baseline* has no effect and *Specialized* only matters with multiple class slots, so both are left out of the MVP pools. Orc's Power 6 is a placeholder balance fix.
- Room decor (`Bird`, `FireBrazier`) is bought per fighter and feeds Ornitharius and Firebug.

### 6. Rule clarifications made during implementation
- **Blood Faith:** the MVP has no Titles and you advance whether you win or lose, so "keeps non-monetary rewards" becomes: if the Orc dies, the Prestige buy-in is refunded. The match still counts as a loss.
- **Armor** means the negative "chance to be injured" modifiers from Alloyed Skin and Ego Armour. Gun (in rounds 1 and 3) and Flail ignore them. Positive self-injury modifiers (Senseless, Overheating) still apply.
- **Concussed beats Footwork.** If both fighters are Concussed, they roll normally. Footwork compares current Speed, including Spear, Prone and Riposte modifiers.
- **Fists disarm** disables the opponent's class ability (or weapon specialty) for the next round, whatever their class.
- **Distracted/Maimed** disable the Kind trait and/or Class slot for the rest of the match. The injury itself persists until healed.
- **Bow** counts Sagittarius and Bow/Gun/Spear Fighters as not melee-only.
- **Injury chance** is recomputed at each roll, so an injury from Roll 4B changes the 4C retaliation in the same round. Win chance is locked at Roll 4A.
- **Chances** are clamped to 0.001%–99.999% for winning a round and 0–100% for injuries.
- **Elven Eyes** counters are a flat 15% that the target can still parry; a counter can't trigger another counter.
- **Boss debuff** applies only to your fighter, not the Boss.
- **Healing** costs 2 Gold per injury, is instant, and is available any time outside a match.

## Career rules (M5–M8; supersede sections 2–4 above where they differ)

All numbers live in `src/data.js` and were tuned with `npm run career` (see `docs/roadmap.md`, "Balance snapshot").

### Calendar
- 10 Roman months × 4 weeks, then a 4-week **Winter Dead Season** (no tournaments): 44 weeks a year.
- **Week 4 of every month is a tournament week.** You must fight, skip (Tournament 1/2 only) or forfeit (Boss) before the week can end.
- The market and Liaison refresh at the start of each month.

### Weekly jobs (one per fighter, kept until changed)
| Job | Effect |
| :--- | :--- |
| Train Power | +1 Power, +20 Stress, costs the Trainer level in Gold (1–5); needs a free Trainer Room and room under the trainer cap |
| Train Speed | +2 Speed (counts as 1 training point), same cost and Stress |
| Rest | −40 Stress |
| Medbay | Heals the oldest injury by 1 week per week (2 at Medbay Lv 2+), −10 Stress; needs a free bed |

- **Overtrained (Stress ≥ 50):** can't train (rests instead, job kept), and in the arena fights at **−1 Power** with one random ability disabled. A fight adds +15 Stress. Train, train, rest stays under the line.
- **Injury healing times (Medbay weeks):** Distracted 1, Flesh Wound 1, Bleeding 1 (7.2), Concussed 2, Poisoned 2, Senseless 2, Maimed 3, Blinded 3. Injuries don't heal outside the Medbay.
- **Emergency Surgeon:** heals one injury instantly for 8 Gold (+4 per tier above 1).

### Fight changes
- **First Strike:** the first striker gets +10% win chance that round.
- **Injury roll:** d100 + **20** per prior effective injury + 5 per point of opponent Power advantage (the design doc used +15; raised so fighting on at the Death Gate is a real risk). Fatal at 100+ with 2+ injuries on a round loss, as before.
- **Boss debuff pool** (one per circuit, drawn at random): First Blood Counts Double, Rainy Mud (−2 Speed), Stripped of Armor, Iron Rules (no decor), Blood Moon (+10% injury both sides), Crowd Favorite (Boss +1 Power).
- **Cestus** nerfed to +3/6/9% win chance (injure bonus unchanged).

### Circuits and career
| Tier | Arena | Opponent Power (T1 / T2 / Boss) | Buy-in | Win Gold | Win Prestige | Market price |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | The Dirt Pits | 5 / 6 / 7 | 1 / 1 / 2 | 6 / 8 / 12 | 2 / 3 / 5 | 3 |
| 2 | The Bronze Arena | 8 / 9 / 10 | 2 / 2 / 4 | 10 / 13 / 18 | 4 / 6 / 10 | 5 |
| 3 | The Silver Coliseum | 11 / 12 / 13 | 3 / 3 / 6 | 14 / 18 / 25 | 6 / 9 / 15 | 7 |
| 4 | The Imperial Coliseum | 15 / 16 / 17 | 4 / 4 / 8 | 18 / 23 / 32 | 8 / 12 / 20 | 9 |
| — | The Grand Tournament | 20 | 10 | 40 | 30 | — |

- Losses pay 2 Gold × tier (10 for the Grand Tournament). The buy-in is lost on a loss, towel or forfeit, and returned with the win Prestige on a win.
- Opponent Speed is 3 + (tier − 1), +1 for Bosses. Opponent decor is 1 / 2 / 3 / 3 by tier. Market fighters get +0 / 2 / 4 / 6 Power by tier.
- **Skip** (Tournament 1/2): no buy-in, +2 Gold, the whole roster −20 Stress, and the circuit moves on.
- **Boss win:** the fighter earns a **Title** (+1 Power, permanent) and the next tier opens. After Tier 4 comes the Grand Tournament; winning it wins the career.
- **Boss loss or forfeit:** an **Imperial Strike**, and that tier's circuit restarts with new opponents and a new debuff. Losing the Grand Tournament is also a Strike, and you try again next month. **Three Strikes: executed (career lost).**
- **Also lost:** no fighters and not enough Gold to buy the cheapest one.

### House Prestige levels (kept once reached)
| Level | Prestige | Room plots | Max fighters |
| :---: | :---: | :---: | :---: |
| 1 | 0 | 3 | 3 |
| 2 | 10 | 5 | 6 |
| 3 | 25 | 8 | 12 |
| 4 | 50 | 13 | 24 |
| 5 | 90 | 21 | 48 |

### Estate (start: Fighter Quarters, Trainer Room, Medbay; all 3 plots used)
| Building | Build / upgrade Gold | Prestige level needed | Effect per level |
| :--- | :--- | :--- | :--- |
| Fighter Quarters | 6 / 6 / 10 | 1 / 1 / 3 | Houses 2 / 4 / 5 fighters (v5 update; was 2 / 3 / 4); decor cap per item = best Quarters level |
| Trainer Room | 8 / 10 / 16 / 26 / 40 | 1 / 2 / 3 / 4 / 5 | Trainer cap 3 / 5 / 8 / 13 / 21 points; each room trains one fighter a week |
| Medbay | 8 / 8 / 14 | 1 / 2 / 4 | 1 / 2 / 3 beds; Lv 2+ heals 2 weeks per week |
| Oracle *(one only)* | 8 / 12 | 2 / 3 | Odds shown as words → ~10% → exact; Lv 2 reveals the Boss debuff early |
| Liaison *(one only)* | 6 / 10 | 2 / 4 | Monthly convict (1 Gold, weaker, Flesh Wound) → POW (4 Gold, stronger, Concussed) |
| Entertainment Room *(one only)* | 8 / 12 | 2 / 3 | All fighters −15 / −30 Stress a week |

- Roster cap = total Quarters capacity, limited by the Prestige level's max fighters (4 / 6 / 12 / 24 / 48; level 1 was 3 before the v5 update, so a level-2 Quarters' extra bed is usable at once).
- *One only* buildings are capped because only the best one would count; a second would be a trap.

### Saves
- The career autosaves to the browser after every action. *(7.5.1: a match is saved with the career and resumes after a reload, with the same dice, so quitting still can't undo a bad fight. Before 7.5.1, reloading during a match counted as capitulating.)*

## v2 rules (supersede the career rules above where they differ)

All numbers live in `src/data.js`; balance is checked with `npm run check` (see `docs/roadmap-v2.md`).

### Arenas and Favor
- **Every arena you've reached holds a bout each tournament week.** You may send one fighter to each arena, and a fighter fights at most once a week. Your highest arena is your **top arena**: only its Bosses open new arenas, and only it must be resolved before the week can end.
- **Lower arenas** pay Prestige ×½ and Gold ×½ (rounded up) per tier below your top (Gold since the v5 economy pass). Beating a conquered arena's Boss again gives no new Title. A **crushing win** (your fighter has 3+ more Power than the opponent) in a lower arena earns no Renown, costs −10 Morale and −2 Favor.
- **Imperial Favor** (0–100, start 50) replaces Strikes:

| Event | Favor |
| :--- | :---: |
| Win your top arena's Boss | +15 |
| Win an upset (opponent had more Power) | +5 |
| Win while at the Death Gate (2+ injuries) | +5 |
| Lose your top arena's Boss | −10 / −15 / −20 / −25 by tier (Grand −25) |
| Forfeit your top arena's Boss | loss −5 |
| Capitulate in your top arena (non-Boss) | −5 |
| Crushing win in a lower arena | −2 |
| Unpaid tribute | −25 |

- **At 0 Favor you are executed.** The top bar warns at 25.
- **Tribute:** 15 Gold × the year, paid automatically at the start of winter (warning in December). If you can't pay, you lose all your Gold and 25 Favor.
- **Rivals:** a top-arena Boss who beats you returns as that arena's next Boss at the arena's Boss Power +1 (never more, however often they win).
- **Scouted:** a fighter who fought in your top arena last tournament week faces +1 opponent Power there this week. Sitting out the top arena for one tournament week resets it. Lower arenas never scout.
- **Crushing wins and upsets** compare Power including gear (the number on the fighter card).
- **Championships:** a fighter becomes Champion of an arena by beating its Boss *or* winning 3 matches there (+1 Power; one Title per arena, never for the Grand Tournament).
- **Champions in lower arenas:** a Champion who fights back in a lower arena gets no Prestige and no Renown for a win, loses 10 Morale, and costs 3 Favor ("a champion picking on newcomers").
- **Rookies:** fighters under 5 Renown are never jeered for mismatches; only known fighters (5+ Renown) crushing a weak opponent by 3+ Power are. **Tournaments (v5 update):** bracket Quarter- and Semi-finals are never jeered (the opponents are weaker by design), and a bracket Final only at 5+ Power (`ECONOMY.bracketCrushingGap`).
- **Injuries go both ways every round:** whoever wins the round, both fighters roll to injure. The round loser is much easier to hurt (25% vs 10% at even Power).
- **Gentle start, tough finish:** the Dirt Pits Boss fights without an arena rule, and Tier 1 opponents are 6 / 6 / 7.
- **Challengers:** from the Silver Coliseum on, top-arena opponents gain +1 Power per 30 Renown of the fighter they face (max +2). Famous stars draw tougher opponents. Shown on the odds and in the fight.
- **Fights show real numbers:** each fight card shows the Power and Speed that side brings to the coming round, with everything applied (gear, Titles, items, injuries, Scouted, Challenger, arena rules). Odds labels say "Match:" because they're for the whole best-of-3, not one round.
- **Training never fails silently:** training can't be chosen when it can't happen (trainer cap reached, Discontented, Stress 50+, or Gold short for every trainee's fee), and the button says why. If it can't happen anyway when the week ends, it counts as a Rest week (−40 Stress); a fighter who becomes unable to train switches to Rest at the end of the week. Either way the card shows "Switched to Rest: …".
- **Calming decor:** each Bird or Fire Brazier in a fighter's quarters gives −5 Stress a week (Trophy Racks are Morale only).
- **Fight items** (Apothecary, in the Market): War Paint (+1 Power next round, 10 Gold), Adrenaline Draught (+3 Speed next round, +15 Stress after, 8), Blessed Bandage (−10% to be injured next round, not armor, 10), Crowd Bribe (no Favor or Renown lost for capitulating this fight; a Boss loss still counts, 12). Used before Round 1 or between rounds, one of each kind per fight (different items can be combined; it was one item per fight, and after Round 1 only).
- **"Throw in the towel" is now "capitulate"** in all player-facing text.
- **Reloading mid-match** counts as capitulating, but keeps any injuries (or death) from rounds already played. *(Replaced in 7.5.1: the fight resumes; an older save without the stored fight still settles this way.)*
- **Revolt:** if the roster's average Morale stays below 20 for 4 weeks in a row, the career is lost. *(Replaced in 7.3 by unrest and The Chains Break: see "7.3.0" at the end.)*

### Fighter growth
- **XP:** win 3, loss 1, ×2 for Bosses, +2 for an upset win. Levels at 3 / 8 / 15 / 25 / 40 XP (max level 6).
- **Each level** offers 3 random perks; you must choose before the week can end or that fighter can fight:
  - Mighty (+1 Power) and Swift (+3 Speed), both repeatable
  - Thick Skin, Killer Instinct, Fast Starter, Closer, Iron Constitution, Crowd Pleaser
  - Survivor (needs Level 3)
  - Duelist (Power 9+, Speed 7+), Tactician (Speed 9+, Power 8+), Juggernaut (Power 12+)
- **Renown:** win +2, Boss win +3 more, upset +1, Crowd Pleaser +1, towel −1. Every 5 Renown adds +1 Gold to that fighter's winnings.
- **Morale** (0–100, start 60) drifts 10 a week toward 40 + 10×Quarters level + 5×decor items + 10×Entertainment level − 2×Renown (expectations capped at 60). Fights: win +10, loss −5, towel −5, ally death −10.

| Morale | State | Effect |
| :---: | :--- | :--- |
| 80+ | Inspired | +5% win chance |
| 20–39 | Discontented (was "Restless") | Won't train |
| Below 20 | Mutinous | Refuses to fight |

### Speed
- Speed training gives **+3 Speed** per training point (Power gives +1).
- **Evasion:** each point of Speed above the opponent's (after Spear, Prone, Riposte, Rainy Mud and gear) is **−4% chance to be injured, up to −20%**. It is not armor, so Gun and Flail don't ignore it.

### Storeroom and gear
- **Decor** (Bird 1 Gold, Fire Brazier 1, Trophy Rack 2) is bought into the house storeroom and placed in a fighter's quarters (up to the best Quarters level per item). Every item adds Morale comfort; Birds and Braziers also feed Ornitharius and Firebug.
- **Gear:** one weapon slot and one armor slot per fighter. Tier 1 gear costs 6 Gold, tier 2 costs 14–16 Gold, and items give +Power, +Speed, +injure chance or armor (see the Codex).
- **Armourer** building (one per estate; 10 / 16 Gold; Prestige level 2 / 3): 5 / 6 / 8 items stocked each month (v5 update; was 3 / 4 / 5), tier 2 gear from level 2.
- **Loot:** your top arena's Boss always drops one of its gear items. Other wins drop gear 35% of the time if the opponent had any.
- A fallen or released fighter's decor and gear return to the storeroom.

### Opponents
- Opponents get one combat perk per tier above 1 (+1 for Bosses), a weapon from Tier 2, armor from Tier 3, and tier-2 gear in Tier 4.
- **Opponent Power** (T1 / T2 / Boss by tier):
  - Tier 1: 6 / 6 / 7 (the first Boss also has no arena rule)
  - Tier 2: 12 / 13 / 14 (v3: +3 after playtest #3 found the middle too easy)
  - Tier 3: 16 / 17 / 18 (v3: +3)
  - Tier 4: 21 / 22 / 23 (v3: +2 for a harder finish)
  - Grand Tournament: 26 (v3: +2)
- The Armourer and Liaison stock up the moment they are built.

### Playtest 3 additions (placeholders, tune after playtesting)
- **New kind traits:**
  - Human **Underdog**: +2 Power when the opponent has equal or more Power (compared before Underdog itself).
  - Orc **Unbreakable**: the Death Gate opens at 3 effective injuries instead of 2.
  - Orc **Bloodlust**: +1 Power once the opponent has an injury.
- **Survivor** perk (Level 3+): once injured, −10% chance to be injured; −20% at 2+ injuries (was −10% at 2+ only).
- **Bloodied Victory:** winning with 2+ effective injuries gives +5 Favor (the old "win at the Death Gate"), plus +2 Renown, +2 XP and +5 Morale.
- **Kill marks:** fighters keep a tally of opponents they kill. 3 kills: **Dreaded** (+5% win chance). 6 kills: **Reaper** (+5% chance to injure).
- **New decor:** Shrine of Mars (3 Gold; −10 Stress a week), War Banner (4 Gold; +1 Renown per win, per Banner).
- **Selling gear:** spare storeroom gear sells for half its price (rounded down).
- **Tribute:** can be paid early from the week panel. Unpaid tribute takes all your Gold and 25 Favor; it only ends the career if Favor reaches 0.
- **Auto-play** is per match: every fight starts paused.
- **The Dirt Pits never turn a house away:** if your Prestige is below a Dirt Pits buy-in, you pay what you have (even 0). A win pays its Prestige in full, so a career can't get stuck with no affordable fight. Other arenas still need the full buy-in.
- **Fight items** can also be used before Round 1 (they boost Round 1).

## v3 rules (roadmap v3)

### Phase A: tactics and the Four Humors
- **Tactics**, chosen before every round (opponents choose theirs at the same time, from their humor):
  - **Steady:** no change.
  - **Press:** +3% win chance and +5% chance to injure, but +7.5% chance to be injured (was +10%; cut in the v3 tuning pass).
  - **Guard:** −15% chance to be injured, −5% win chance.
  - **Feint:** +10% win chance, only if you strike first that round (so it rewards Speed).
  - **Counters:** Press beats Feint, Feint beats Guard, Guard beats Press. The side whose tactic counters the other's gets **+10% win chance** that round.
- **Four Humors:** every fighter has one (fighters from older saves get one from their name, so it never changes).
  - **Choleric:** +1 Power in Round 1, −1 Power in Round 3. Picks Press 70%, Feint 15%, Guard 15%.
  - **Sanguine:** +3 Speed in Round 1. Picks Feint 70%, Press 15%, Guard 15%.
  - **Melancholic:** −5% chance to be injured every round; +1 Power in Round 3. Picks Guard 70%, Press 15%, Feint 15%.
  - **Phlegmatic:** +5% win chance in Rounds 2 and 3. Guards first (70%); from Round 2 counters the tactic you used last round 70% of the time (unless you held Steady).
- **Suggested tactic** (the ★, and what auto-play and the careful bot use): Guard at the Death Gate. Otherwise the tactic with the best expected value: ±10% for each likely counter, the tactic's own effects (wound chances at half weight), Feint's bonus times the chance to strike first, and any festival bonus. Against an opponent with no humor, the festival's favoured tactic or Steady. (Playtest #3: humor tells held only about half the time, so each humor's favourite went up from 50–60% to 70%.)
- **Gates:** reading the opponent beats always-Steady by 3–15 points a match (measured: +7) and beats always-Press (measured: +4). Press was +5% win at first; always-Press came within 2 points of reading, so it was cut to +3%. Feint was +3 Speed at first; that erased trained Speed's value (a balanced build was best vs 0 of 4 Bosses), so it became the first-strike bonus.

### Phase B: a world that moves
- **Weekly events** (`src/events.js`): after each week, a 30% chance (20% in winter) of an event card, never the same one twice in a row. The week can't end until you choose. 12 events (brawl, senator's offer, fever, wandering lanista, gifts from fans, escaped beast, merchant caravan, omen, revelry, spy, stray dog, sparring). Some choices cost Gold (they're disabled, with the reason, if you can't pay); some are a gamble. Seeded on their own stream. Measured: events move the careful win rate by −2.7 points (limit ±5).
- **Gods' Days:** festival tournaments (the month's tournament week):
  - **Floralia** (Maius): wins pay +50% Gold.
  - **Ludi Apollinares** (Quintilis): ranged fighters (Sagittarius, Bow, Gun, Spear) +1 Power.
  - **Ludi Romani** (September): wins pay +50% Prestige.
  - **Armilustrium** (Mars, October): Press gives +5% win chance, and wins +1 Renown. (Moved from Martius so a career's first tournament is plain.)
  - **Ludi Plebeii** (Fortuna, November): upset wins pay double Gold and double Favor.
  - **Saturnalia** (December): no buy-ins.
- **Rival houses:** three per career, seeded on their own stream. Every opponent fights for one (the Grand Tournament's champion for the leading rival).
  - **Glory** ranks the houses: a win is worth its arena tier (×3 for a Boss, 20 for the Grand Tournament). When you beat a house's fighter it loses 1 Glory; when its fighter beats you it gains the same as you would have.
  - After each tournament week every rival wins a bout half the time (+its tier in Glory) and climbs a tier at 8, 20 and 40 Glory.
  - **Feuds:** kill a house's fighter and its fighters get **+1 Power** against you for 3 tournament weeks. **Vengeance:** lose a fighter to a house and yours get **+5% win chance** against it for 3 tournament weeks.

### Phase C: fighter stories
- **Scars:** surviving a severe wound (Concussed or worse) has a 50% chance to leave one, against the style (melee or ranged) of the fighter who caused it, at most one per style. Choleric fighters become Enraged, Melancholic ones Afeared, others 50/50.
  - **Afeared:** −1 Power, −10% chance to injure, −10% chance to be injured against that style.
  - **Enraged:** +1 Power, +15% chance to injure, +15% chance to be injured against that style.
  - **Battle-Hardened** (first Bloodied Victory): −5% chance to be injured.
- **Cyborg surgery** (Medbay Lv 2+): replace a Maimed limb (Cyborg Arm: +1 Power) or a Blinded eye (Cyborg Eye: +1 Power, can't be Blinded again; that wound lands as a Flesh Wound). Costs 10 Gold + 4 per tier above 1, and −1 Renown (cut after playtest #3: it was never worth it).
- **Chronicle:** each fighter keeps up to 12 story lines (joined, first win, first kill, titles, marks, scars, augments, death). A death adds a eulogy to the report.
- **Retirement:** a fighter at level 4+ or with a Title can retire: +5 Prestige, +10 Morale to the roster, and they join the Hall of Champions (kept across careers).
- **Renaming** (`RENAME`, the designer, 6.0.3): free, any time the house is idle. 65% of the time (own dice, `rng.rename`) the fighter resents it: mood −10 for 4 weeks, like an event's. A name is 1–20 characters (spaces tidied) and can't be anyone else's (`takenNames`, any case). Their Story keeps the old name.

### Phase D: a run, not just a career
- **Score:** Glory + 25 per arena tier above 1 + 10 per House level above 1 + 2 per win; a won career adds 200 plus its decrees' bonus.
- **Achievements** (kept across careers, `src/legacy.js`): First Blood (beat a Boss: patron The Old Veteran), Into the Bronze (Thorn-Blade class), Blood and Sand (a Bloodied Victory: patron A Friend at Court), A Rising House (Silver: patron A Merchant's Purse), Dreaded (a kill mark: patron The War Chest), The Gods' Favourite (win on a Gods' Day), First Among Houses (top the standings: patron A Defector), Imperial Ambitions (Imperial: Samnite class), Master of the Games (win: the Emperor's Decrees).
- **Patrons:** The Old Veteran (a level-3 fighter, +2 Power, +3 Speed, two perks), A Friend at Court (+15 Favor), A Merchant's Purse (+10 Gold), The War Chest (2 War Paint, 1 Blessed Bandage), A Defector (a +3 Power fighter).
- **Emperor's Decrees:** Iron Bosses (every Boss +1 Power; +30 score), A Greedy Emperor (tribute ×1.5; +20), Harsh Judges (Boss losses and forfeits −5 Favor more; +20).
- **Legacy classes:** **Thorn-Blade** (winning a round: opponent −2 Speed and −1 Power next round) and **Samnite** (20% shield parry; Concussed doesn't cost the first strike) join the market and opponents once unlocked.

### Phase F: look and sound
- Portraits are generated SVG (kind, humor expression, class gear, laurel for titles, wounds), from a hash of the name: cosmetic, never the game RNG.
- Sound is synthesized (Web Audio), on by default with a mute toggle in the top bar.
- Save files hold the career, the Codex and the Legacy.

### Playtester requests (after v3.0)
- **Three-match tournaments:** from the Silver Coliseum up, and in the Grand Tournament, a tournament is a bracket for one fighter: a Quarter-final (opponent −4 Power), a Semi-final (−3), then the Final against the arena's listed opponent.
  - The buy-in is paid once. Each early win pays 2 Gold × tier, XP, +1 Renown and Glory. The prize comes with the Final.
  - Losing any match loses the tournament (Favor and rivals as for the Final). Withdrawing between matches counts as capitulating.
  - Injuries carry over, and the week can't end mid-bracket. Brackets are drawn when the tournament week begins.
  - (Playtest #4) Early opponents are truly weaker: their total Power, gear included, is the Final opponent's total Power −4 and −3. (A Prestige reward for early wins was tried and dropped: it took careful careers from 41% to 54%.) Losing a Boss bracket before its Final costs half the Boss-loss Favor.
  - The odds line names the next opponent and adds the whole-tournament odds (match odds multiplied; injuries that carry over aren't counted).
- **Fight items:** one of each kind per fight; different items can be combined in the same round.
- **Medbay:** you choose which injury it treats first.
- **Year-end purse:** at the start of winter, before tribute, the Emperor pays the top two houses in the Glory standings 8 and 4 Gold × the year. It gives winter some income and makes the standings a race with a prize. (Swept: 30 / 20 / 10 took careful careers far too high.) With brackets, the purse and lower-arena Titles unchanged: careful 35%, reckless deaths 2.90, first Boss 67%, Grand +19 points harder; all gates pass.
- **Firebug's Fire Braziers and cyborg augments** count in the card's Power, as they always did in fights.

## v5 content (2026-10-28)
- **Kinds:**
  - **Vampire** (base Power 5): Blood Drinker (wounding the opponent closes this fighter's newest light wound from this fight), Nightborn (+1 Power in Round 3), Mesmerize (+5% win chance in Round 1).
  - **Basa** (base Power 6, exotic: only from the **Stables**): Thick Hide (armor, −10% chance to be injured), Pounce (+3 Speed in Round 1), Rampage (+1 Power per round won, for the match).
- **Classes:**
  - **Retiarius:** winning a round entangles the opponent: −3 Speed next round.
  - **Ash-Hungry:** each injury inflicted gives +1 Power and +5% chance to injure for the rest of the match.
  - **Blood-Bearer:** +5% win chance; after losing a round, a free 15% off-hand strike at the winner.
- **Weapons:** **Axe** (wounds +15 on the injury roll); **Dagger** (+10% chance to injure when striking first).
- **Matchups** (`MATCHUPS` in data.js; a fighter's style is their weapon, or their class):
  - Spear vs Cestus, Fists, Dagger: +5% win.
  - Club vs anyone in armor: +10% to injure.
  - Axe vs Samnite or armor: +5% to injure.
  - Sword vs Dagger, Club: +5% win.
  - Dagger vs Retiarius, Sagittarius: +5% win.
  - Retiarius vs Sword, Axe: +5% win.
  - Bow vs Retiarius: +5% win.
  - Flail vs Samnite, Sword: +5% to injure.
- **Items:**
  - Iron Tonic (+5% win next round, 6 Gold)
  - Viper Venom (+10% to injure next round, 7)
  - Berserker Mushroom (+2 Power and +10% to be injured next round, 8)
  - Throwing Net (opponent −3 Speed next round, 5)
  - Smelling Salts: Distracted and Concussed stop working for the rest of the fight, but still count toward the Death Gate and still need healing (6).
  - Prices were cut after playtest #5, which found the items not worth their Gold at Bronze.
- **Gear:**
  - Wooden Buckler (armor: −4% to be injured, +2% win)
  - Throwing Axes (tier 2: +1 Power, +1 Speed, +3% to injure)
  - Tier 3 (Armourer level 3, 24 Gold, Prestige level 4): Imperial Gladius (+2 Power, +2 Speed), Executioner's Axe (+2 Power, +10% to injure, −1 Speed), Lorica Segmentata (−12% to be injured, +1 Power), Lion Pelt (−5% to be injured, +5% win).
- **Decor:** Bathhouse (−15 Stress a week, 4 Gold); Lion Cage (a Basa gets +1 Power, 5 Gold).
- **Perks:** Bloodthirsty (+10% to injure a hurt opponent), Counterpuncher (+10% win after losing a round), Iron Will (Level 4+: the Death Gate opens one injury later).
- **Boss arena rules:** Lions in the Arena (the Death Gate opens one injury earlier for both fighters); The Emperor's Gaze (no capitulating).
- **Stables** (Prestige level 2 / 3, 9 / 14 Gold): 1 / 2 Basa fighters in the Market each month.
- **Events:** old wound, poet, insult, wandering healer (heals the newest wound), onlookers, imperial envoy. Events now fire 25% of weeks (was 30%).
- **Mortal Danger shows the death risk:** the chance of dying in the next round if you fight on, simulated on copies of the match.
- **Deaths are more likely:** the injury roll adds +25 per existing effective injury (was +20). Measured with the v5 content: careful careers lose 0.28 fighters (was about 0.2), reckless ones 3.27 (was 2.97). The reckless-deaths gate is now 1–4 (was 1–3), at the user's request for more death.

### Saves
- Save format version 3. Version-2 careers are upgraded on load: Favor = 50 − 15 per Strike, the old circuit becomes the top arena, and earlier arenas count as conquered. The Codex is stored separately and is never touched by career saves.

### Still deferred
Four Humors, Cowardly/Afeared/Enraged traumas, Gods' Days and the Temple, blind auctions and rival houses, Oracle fog of war on opponent traits (opponent cards are always shown in full), cyborg surgery, save export/import.

## v5 update (on request, no new tag)

- **Armourer** stocks 5 / 6 / 8 pieces a month (was 3 / 4 / 5).
- **Fighter Quarters** house 2 / 4 / 5 (was 2 / 3 / 4); Prestige level 1 allows 4 fighters (was 3).
- **Power on the card** shows its sources on hover: Natural, Training (counted from this update; older saves fold it into Natural), Titles, gear, Firebug braziers, Lion Cage, augments. In a fight the badge shows this round's Power with ▲/▼ and lists what changed (Rampage, Nightborn, Blinded, Overtrained, items, Scouted...).
- **Effective Power** now includes a Basa's Lion Cage (+1), which the fight already counted.
- **Tournament crowds**: no jeers in a bracket's Quarter- or Semi-final; a bracket Final jeers only at 5+ Power.
- **Fight screen**: the line naming a round's winner waits a beat ("Steel meets steel…"), then lands with a banner (who took the round and the score), the winner's card glows and the loser's dims; new wounds appear when the story reaches the blow; sounds and auto-play follow the same timing.
- **Signature moves** (level 3+): once per fight, before any round, a fighter unleashes their class's move for that round (`SIGNATURES` in `src/data.js`): Haymaker (Cestus: +2 Power, +10% to be injured), Aimed Shot (Sagittarius: +10% win, +20% to injure), Hawk Strike (Ornitharius: opponent −3 Speed, +10% to injure), Champion's Blow (Fighter: +15% win), Cast the Net (Retiarius: opponent −5 Speed and −5% win), Feed the Ash (Ash-Hungry: one Ash Stack now), Twin Fangs (Blood-Bearer: +10% win, +10% to injure), Thorn Storm (Thorn-Blade: opponent −2 Power, −2 Speed), Shield Bash (Samnite: −20% to be injured, +10% win). Opponents of level 3+ (`SIGNATURE.opponentLevel`: Bosses from the Bronze Arena, regulars from the Silver Coliseum) use theirs once they fall behind, or in Round 3. Measured at even Power: each is worth about +4 to +8 points of match win chance.
- **Thumbs up or down**: after a win over an opponent who is wounded but alive, the player decides. Spare: +2 Favor. Kill: +2 Renown and a kill (marks, graveyard); killing when the crowd wanted mercy also starts the opponent's house feud (a kill the crowd demanded doesn't: following the crowd shouldn't be a trap, and feuds were costing careful careers 15 points of win rate). The crowd calls for blood against a feuding house (either way) or an opponent with 2+ effective injuries, otherwise for mercy; following it gives +1 Renown and +5 Morale. Nothing else can happen until the verdict is given (`run.mercy`). The careful bot follows the crowd; the reckless bot always kills.

## v5 economy pass

Measured with `npm run check`'s bots plus two probes: each item's and gear piece's match win-rate change at even Power (an avoided injury valued at 3 points per 0.1), divided by its price; and Gold held by careful bots by arena tier.

- **Items** (Gold): War Paint 10 → 7, Adrenaline Draught 8 → 6, Blessed Bandage 10 → 6, Iron Tonic 6 → 5, Viper Venom 7 → 5, Throwing Net 5 → 7 (it did everything Adrenaline did, without the Stress, for less).
- **Gear** (Gold): Gladius 6 → 7, Spiked Gauntlet 6 → 5 (now +10% to injure and +2% win; it did nothing for winning), Hunter's Bow and Light Greaves 6 → 12 (+2 Speed was worth twice anything else), Leather Vest 6 → 5, War Maul 14 → 12, Trident 14 → 11, Serrated Spatha 16 → 22, Bronze Cuirass 14 → 9 (no Speed penalty: it lost more fights than it saved), Throwing Axes 15 → 17, Imperial Gladius 28 → 32, Executioner's Axe 26 → 24 (no Speed penalty), Lorica Segmentata 28 → 24, Lion Pelt 24 → 20. Tier 1 now gives about 1–1.3 points per Gold, tier 2 about 0.7–1.1, tier 3 about 0.6–0.9 (better gear costs more per point, as it should).
- **Lower-arena purses** are halved per tier below your top arena, like Prestige. Before, a late house sending a fighter to every arena piled up Gold it couldn't spend (a quarter of Imperial-arena weeks above 60 Gold, up to 559).

## Playtest #6 changes (v5, no new tag)

- **Arena Power:** Bronze 11 / 12 / 14 (was 12 / 13 / 14), Silver 17 / 18 / 19 (was 16 / 17 / 18), Imperial 24 / 25 / 26 (was 21 / 22 / 23), Grand 29 (was 26). The wall moves later and the finish gets tougher: softening Bronze alone took careful careers from 32% to 66%.
- **Signature moves:** opponents in Boss tournaments use theirs in every round from level 3 (`SIGNATURE.bossLevel`). Regular opponents only use theirs in a tournament's Final, not its Quarter- or Semi-final. Hawk Strike gains +5% win; Cast the Net is now −10% opponent win (was −5%).
- **Thumbs up or down:**
  - Sparing a fighter the crowd wanted dead ends their house's feud, and the house owes you a life: −1 Power against you for 3 months (`house.owed`, "Owes you a life" in the fight math).
  - Killing one the crowd wanted spared adds +2 Renown of infamy, as well as the feud.
  - Sparing gives Favor only in your top arena.
- **Kill marks:** Dreaded at 2 kills (was 3), Reaper at 5 (was 6).
- **Underdog** (Human): +2 Power only when the opponent has 2+ more Power (was: equal or more).
- **Items** cost half: War Paint 4, Adrenaline 3, Bandage 3, Iron Tonic 3, Viper Venom 3, Berserker Mushroom 4, Throwing Net 4, Smelling Salts 3, Crowd Bribe 6.
- **Lower-arena wins** always pay at least the loss stipend + 2 Gold (`ECONOMY.lowerWinOverLoss`).
- **Brackets:** Quarter- and Semi-final wins pay 3 × tier Gold (was 2 ×). Prestige per early win (+15 points of careful win rate) and refunding the buy-in on a lost Final (+9) were both measured and rejected: Prestige snowballs through House level and the Trainer cap.
- **Skip to tournament** rests a trainee before training would leave them Overtrained on fight day.
- **Display:**
  - The Power breakdown gains a Perks part (Mighty, Juggernaut: `f.perkPower`). New fighters never show "Natural and training".
  - The Morale chip shows where Morale is heading, why, and "Discontented soon".
  - Opponent cards show their signature move when they'll use it.
  - The text interface shows gear in Power and Speed, a per-round Power breakdown in fights, and whole-tournament odds; it prints the lower-arena rules once per screen.
- **Names:** 40 more in the pool; retired fighters' names are never reused; the last 60 opponents' names aren't either.

## Playtest #7 changes (designer's notes, no new tag)

- **Championships cascade:** becoming Champion of an arena also crowns the fighter in every arena below it, +1 Power for each Title they didn't hold (`TITLES = { cascade: true, cascadePower: 1 }`, `crownChampion` in `src/run.js`).
- **Arena Power to pay for it:** Silver 18 / 18 / 19 (was 17 / 18 / 19), Imperial 25 / 26 / 27 (was 24 / 25 / 26), Grand 30 (was 29).
  - Careful career win rates, 300 careers each: no cascade 43%; cascade 54% (fails the gate); cascade titles without Power 44%.
  - With the cascade: +1 from Silver up 45% (on the edge); +2 from Silver up 30%; +1 from Bronze up 26%.
  - Raising the Silver Boss to 20 tipped the best Silver build to 1 Speed week, failing the balanced-build gate (1/4). 18 / 19 / 19 broke the rule that a Boss is stronger than Tournament 2, so the Boss stays at 19.
- **Prisoners of war:** still arrive at their arena's Power + 1, but everything above a Market fighter's natural Power (kind base + the arena's `marketPower`) counts as training already done (`trained` and `trainedPower`), so they can't train a full cap on top.
- **Veteran training cap (+1 week per level): tried and reverted.** Careful wins: 85% at +1 per level, 64% at +1 every 2 levels, 64% from level 4. Kept in history (`e26085f`).
- **Gates after these changes:** all 9 pass. Careful 41%, careful deaths 0.54, reckless deaths 3.21, balanced build best vs 2 of 4 Bosses, first Boss 71%, tactics +8, always-Press −7, Grand +25 points harder than the first Boss.

## v6: the hidden plot (design: docs/roadmap-v6.md)

All numbers are tunables in `src/data.js` (`POLITICAL`, `PLOT`, `LIAISON`); story text is placeholder for the designer.

- **Political prisoners.**
  - 25% of Liaison offers are political (`POLITICAL.chance`). From Year 2, the first offer is political if none has been yet.
  - Political prisoners cost 2 Gold less (minimum 1).
  - Each has a telling clue on their prison record, sometimes with an ambiguous one too. 25% of ordinary prisoners show one ambiguous clue.
- **The Liaison** (playtest #7):
  - A convict has a Market fighter's natural Power and costs 2 Gold.
  - A prisoner of war (Lv 2) has the top arena's Power − 1 and costs 3 + 2 × tier Gold.
  - Power above natural counts as training already done.
- **The thread** runs mark → favours → cause → ready, then ends in coup, martyr, loyalist, treason or cold.
  - **Card spacing:** plot cards come every 3–6 weeks, and the first 1–3 weeks after buying a political prisoner.
  - **Refusals:** two in a row end the thread (cold). It also goes cold if no political prisoner is left and trust is under 2.
  - **Reaching the Cause** needs trust 4, 3 favours done, 12 weeks since the Mark, and House level 3. Trust is capped at 10.
  - **Reaching "ready"** needs trust 6, armed barracks and a recruited champion. Arms and a champion keep being asked for, first half the time.
  - **The prefect's offer** comes no earlier than 16 weeks into the Cause.
  - **Recruiting the champion:** the chance of a yes is the fighter's Morale, from 20% to 90%. A failure costs 5 Morale.
- **Suspicion** (hidden, 0–100).
  - **Each month:** +1 per political prisoner, +1 per contact, −2 decay, and −3 if a courier is free.
  - **Signs:** log lines from 20; the informer card from 40; −1 Favor a month from 60; a raid at 80.
  - **Raid choices:**
    - Pay 15 Gold: −30 suspicion.
    - Hand over a prisoner: executed, −40 suspicion, −3 trust, −10 Morale for everyone.
    - Show a forged pass: −40 suspicion.
    - Bar the gates: 50% chance of −20 suspicion and +2 trust, otherwise treason (the career ends).
- **Contacts** (freed prisoners):
  - Scribe: a forged pass, about a third of months.
  - Officer: arms the barracks.
  - Priest: +5 Morale mood each month (eases a bad mood, never prolongs it).
  - Courier: −3 suspicion.
- **The coup.**
  - The Grand Tournament with the plot ready opens with "Tonight" or "Not tonight".
  - With the coup on, the Emperor's Gaze applies (no capitulating).
  - The champion gets +10% win chance for the armed barracks, plus +5% per contact (up to +20%).
  - The champion winning the Final is the coup.
  - The champion losing the Final is the Martyr ending.
  - Any earlier exit, or another fighter losing, postpones the coup to the next Grand Tournament.
- **Betrayal** (the Loyalist): +30 Favor and a purse of 20 Gold × tier (swept: 0 → 46%, 20 → 54%, 40 → 50% loyalist wins, ±4). Every political prisoner and contact is executed. The career goes on. By the designer's choice, the evil road is the easy one.
- **Score:** a coup is +100.
- **Gates** (`scripts/checks.js`, bots with `opts.plot`):
  - The loyalist wins 5–20 points more often than careful.
  - The coup ends 5–25% of rebel careers.
  - Treason ends under 10% of rebel careers.
  - The careful bot never builds a Liaison, so the v5 gates are untouched.
- **Blind playtest fixes (not plot):**
  - The caravan's War Paint costs 2 Gold, really half price.
  - Feuds and lives owed set in a tournament week start counting down the month after.
  - The crowd calls for blood at the beaten fighter's real Death Gate.
- **Gates after playtest #7** (`npm run check`, 300 careers, 150 per plot bot): all 12 pass.
  - Careful 41%, careful deaths 0.54, reckless deaths 3.28. Balanced build 2/4, first Boss 71%, tactics +8, always-Press −7, Grand +26 points harder.
  - Loyalist wins 13 points more than careful (54%).
  - Rebel careers: 9% coup, 27% ordinary wins, 0% treason. Raids are rare when suspicion is managed.

## Playtest #8 changes (5.1.0, from the designer's playthrough notes)

- **Prestige for every tournament win:** +1 per bracket Quarter- or Semi-final win (`BRACKET.prestige`). A lower-arena win earns at least 1 (`ECONOMY.lowerArenaMinPrestige`).
- **House levels** at 12 / 30 / 60 / 110 Prestige (were 10 / 25 / 50 / 90), to offset that.
  - Swept with 150 careful careers each. Per-win Prestige alone: 52% (32% without it).
  - Raised thresholds: 41%. Per-win only in the top arena: 49%. Bracket buy-ins +2: 42% (rejected: it cancels the gain, so a lost Final costs as much as before).
- **Morale** climbs 10 a week and sinks 3 (`MORALE.driftDown`; it sank 10).
- **Injuries:** Distracted weighs 0 (a passing daze); Maimed and Senseless weigh 2, like Poisoned. Death risk about doubles (an even fight 0.18% → 0.52%). On its own this makes careers harder: 65% → 52% careful.
- **Seasoned recruits:** Market fighters and prisoners of war arrive at levels `RECRUIT.levels` = [1], [1, 2], [2], [2, 3] by tier, with a perk per level, at +2 Gold per level.
- **New buildings:** Temple of Fortuna (perk reroll: 3 Gold, then 1) and Exhibition Ring (`EXHIBITION`: XP 3 / 2, the winner +1 Renown and 2 Gold × tier, the loser 15% Flesh Wound, never deadly).
- **Smaller rules:** Blood Faith pays 5 Gold × tier. Merciful perk. Masochist immune to injury switch-off.
- **Gates** (300 careers): all 12 pass.
  - Careful 44%. Careful deaths 0.82, reckless deaths 3.77.
  - Balanced build best vs 2 of 4 Bosses. First Boss 68%. Tactics +7, always-Press −6. Grand +28 points harder than the first Boss.
  - Loyalist +8 over careful. Coup 15% of rebel careers. Treason 0%.
- **After the LLM playtest #8 fixes** (decor comfort 2 + price, owed lives not renewed, Exhibition XP 2/1 and 1 Gold × tier, a daze passes on its own, odds with signature rules), all 12 gates pass.
  - Careful 43%. Careful deaths 0.85, reckless deaths 3.95.
  - Loyalist +7. Coup 17%. Treason 1%. Grand +21.

## 5.2.0: the fun ideas

Numbers are tunables in `src/data.js`; the words are placeholders for the designer.

- **Nemeses (`NEMESIS`):** an opponent who beats one of yours (not a Boss) is remembered with an epithet.
  - Once 8 weeks have passed since they were last seen, each new non-Boss opponent has a 35% chance to be a returning nemesis, with +1 Power per win over you (up to +3).
  - Beating one pays 3 Renown, 5 Gold × tier and 3 Favour. A house keeps at most 3.
- **Short careers (`SHORT`):** Tournament → Boss in each arena. Purses ×2, Prestige ×2.5, and a head start (+20 Gold, 12 Prestige).
  - Swept with 100 careers each: ×1.5 purses only 13% won; ×2 training 99%.
- **The daily Emperor's Challenge:** a short career on `dailySeed(day)`, with no patron or decrees. The best score per day is kept in Legacy.
- **Betting (`BET`):** before Round 1. Payout = stake × 0.9 / win chance (up to 5×). Stake up to 10 × tier.
- **The Emperor's demands (`DEMAND`, `DEMANDS`):** 50% of months from week 8, outside winter. Met: +4 Favour and 4 Gold × tier. Missed: −2 Favour. They use their own RNG stream (`rng.emperor`).
- **Bonds (`BOND`):** formed by an exhibition bout, or by two fighters who both win on one fight day.
  - +8 comfort while together. A partner 3+ levels higher teaches 1 XP a week. A death brings −20 Morale for 4 weeks.
- **The crowd's hype (`HYPE`):** upset round +25, wound +15, kill +40, comeback +20, signature +10, Press +5 (up to 100).
  - A win pays 1 Renown per 35 hype and tier Gold per 50. A loss pays 1 Renown per 50.
- **The Patron Lounge (`LOUNGE`):** hosting costs 3 Gold × tier, once a month, and earns 1 Influence + 1 per 10 Renown of your star (up to 3).
  - Policies last 16 weeks (1 at a time, 2 at Lounge level 2). Loyalist policies −10 suspicion; reformist +5.
- **The Liaison:** convicts are seasoned too (`RECRUIT.levels`).
- **Gates** (300 careers, plus 150 each for the plot bots and short careers): all 13 pass.
  - Careful 35%, careful deaths 0.73, reckless deaths 3.54. Balanced build 2/4. First Boss 67%. Tactics +7, always-Press −6. Grand +14.
  - Loyalist +6. Coup 11%. Treason 0%.
  - Short careers: 47% won in 83 weeks (full careers 109).

## 5.3.0

- **Lower arenas move on without you:** at the end of a tournament week, every arena below your top one whose bout nobody from your house fought advances as if it had been fought: Tournament 1 → Tournament 2 → Boss (a short career goes straight to the Boss), each with a new opponent; after the Boss, a new circuit with a new arena rule. A nemesis who was waiting there isn't lost: they stay remembered and can return later. (Playtests #7 blind, #8 and #8b: the Dirt Pits sat on one opponent for 13 months.)
- **Basa** are an ordinary kind (5.3.0, the designer's request): they appear in the Market and as opponents, 1 kind in 6. The Stables are removed. **Base Power 6 → 5**, measured with `scripts/probes/kind-value.js` (1,500 matches per trait × class against random Power-5 opponents; a Lion Cage still gives them +1):

  | Kind | Win rate at equal Power | At its base Power |
  |---|---|---|
  | Human (5) | 51.2% | 50.7% |
  | Android (5) | 53.2% | 53.1% |
  | Elf (5) | 51.8% | 51.7% |
  | Orc (6) | 50.0% | 57.7% |
  | Vampire (5) | 51.0% | 51.1% |
  | Basa (was 6) | 52.4% | 60.6% |
  | Revenant (5) | 54.0% | 54.0% (Grave Chill 58%, Cinder Heart 55%, Deathless 50%) |

  The Orc keeps 6: its traits are the weakest at equal Power. A Basa at 6 would have been the best fighter in the Market for its price.
- **The Unnatural Temple of Vulcan** (`BUILDINGS.vulcan`, `REANIMATE`; replaces the Stables, and old saves' Stables become it at the same level): unique, Medical, Prestige level 2 / 3, 10 / 16 Gold. Raises a fighter killed in the arena (not one executed in the plot) as a **Revenant**, up to 4 / 12 weeks after death, for 6 + 4 × top-arena tier Gold (10 / 14 / 18 / 22).
  - Keeps name, class, weapon, humor, level, XP, perks, titles, kills, Renown, scars and augments; gets a new id, no injuries, Stress 0, job Rest; loses any bond and the political flag. Level 1: −1 Power; level 2: no loss.
  - The death still counts (it stays in `run.fallen`, marked `raised`). A body can't be raised twice, and a Revenant who dies stays dead.
  - Morale target is fixed at 50 (never Inspired, never Discontented); events and wins still move it for a while.
  - Kind `revenant` (exotic: never in the Market or the arena), base Power 5, one trait of: Deathless (Death Gate +1), Grave Chill (opponent −5% win chance every round), Cinder Heart (+1 Power in Rounds 2 and 3).
- **Bots:** the careful bot now bets (the largest stake it can spare, up to the cap, when its win chance is 60%+), builds the Patron Lounge last when a plot is spare, hosts the Senate whenever it has Gold, and keeps a policy in force (Bread and Circuses, Grain to the Ludus, Edict of Mercy, Lower the Tribute; a rebel bot Amnesty first). When a fighter dies in the arena it builds the Temple of Vulcan if it can and raises them.
- **Spare Favour** (`spareFavor` in `src/run.js`, the designer's note): +2 Favour only in your top arena (or any arena under the Edict of Mercy), and only when the crowd chants for mercy and the Emperor's demand this month isn't a death. Sparing against a call for blood earns no Favour (it still makes their house owe you a life). The bots spare only when the crowd wants it, so the gates don't move.
- **Betting (playtest #9):** a win returns floor(stake × odds) Gold, stake included; a stake whose return wouldn't exceed it is refused. Odds are shown as ×odds. (Unchanged: odds = 0.9 / win chance, up to ×5.)
- **Demands (playtest #9):** judged when fight day ends, before the new month can issue the next one (issuing came first, so each demand was judged against no fights and failed).
- **Short careers** start at the House level their starting Prestige (17) earns: level 2.
- **Flesh Wounds on Rest (playtest #9, #8):** a fighter on Rest heals a Flesh Wound at half speed (0.5 week of healing per week), so 2 weeks of Rest heal a fresh one. Worse wounds still need the Medbay.
- **The Emperor's demands, re-tuned (5.3.0):** met +3 Favour and 3 Gold × tier (was +4 and 4); missed −4 Favour (was −2). Why: until playtest #9 every demand failed the moment it was issued, so 5.2.0's gates were measured with a steady −2 Favour drain. With demands working, careful careers rose from 35% to 49% (gate: 45%) and short careers to 65% (gate: 55%). Probes (`scripts/probes/bot-options.js`, 100 careers, seeds 1–100; the bots don't chase demands):

  | Variant | Careful wins | Short careers won |
  |---|---|---|
  | Demands still broken (commit 0a5a5e8) | 34% | |
  | Demands working, +4 / −2 / 4 Gold | 49% | 65% (the check) |
  | No demands at all | 56% | |
  | +2 / −3 / 2 Gold | 47% | |
  | **+3 / −4 / 3 Gold (chosen)** | **43%** | **50%** |
  | +2 / −5 / 2 Gold | 34% | |

  Other suspects measured and ruled out: no Temple of Vulcan 48%; no Lounge and no bets 55%.
- **Short careers, re-tuned (5.3.0):** purses ×2 → ×1.75. With working demands and the level-2 start, the check had them at 59% (gate 20–55%). Probes on the check's seeds (150 careers from seed 1000): start Gold 20 → 10 gave 56%; purses ×1.75 gave **43%** in 78 weeks (chosen).
- **Gates at 5.3.0** (`npm run check`, 300 careers; 150 each for the plot bots and short careers): all 13 pass.
  - Careful 41%, careful deaths 0.71, reckless deaths 2.96. Balanced build 2/4. First Boss 69%. Tactics +8, always-Press −7. Grand +21.
  - Loyalist +5 (at the edge of its 5–20 gate). Coup 19%. Treason 3%.
  - Short careers 43% in 80 weeks (full careers 111); 42% after the crowd's chant for Revenants (all 13 still pass).
- **A Revenant's first fight back** (fun idea): +20 hype from the start (`HYPE.risen`), paid out like any hype; the `risen` flag clears after that match. The rebel's stage scenes (`dueRebelStage`) are cosmetic.

## 5.4.0: the Bronze wall

Playtests #5, #8 and #9 all stalled at the Bronze Arena (both #9 careers). Two changes, chosen by the designer from the table below:

- **The Bronze Boss fights at Power 13** (was 14): `CIRCUITS[1].oppPower` = 11 / 12 / 13.
- **Cheap training below Silver:** training costs at most 2 Gold a fighter-week while your top arena is the Dirt Pits or the Bronze Arena (`TRAINING = { fullFeeFrom: 3, cheapFee: 2 }`, `trainCost` in `src/ludus.js`). From the Silver Coliseum the fee is the Trainer Room's level again (3 / 4 / 5). The cap is unchanged.

Probe (`bronze.js`, a scratch copy of `scripts/probes/bot-options.js` that also counts weeks with Bronze as the top arena; the check's seeds: 300 careful careers, 150 loyalist and 150 short):

| Variant | Careful wins | Weeks at Bronze | Careful careers past Bronze | Loyalist − careful | Short careers won |
|---|---|---|---|---|---|
| 5.3.0 | 41% | 36.1 | 72% | +5.3 | 42% |
| A. Training ≤ 2 Gold below Silver | 38% | 35.5 | 73% | +8.0 | 43% |
| B1. Trainer level 3 at House level 2 | 47% (fails) | 32.1 | 77% | +10.3 | 44% |
| B2. Trainer level 2 cap 5 → 7 | 53% (fails) | 28.0 | 85% | +11.3 | 45% |
| C. Bronze Boss 14 → 13 | 41% | 31.6 | 77% | +8.7 | 49% |

- The bots stall at Bronze for want of Power, not Gold, so A barely moves them; it is there for the Gold famine human players report (Gold 0–3 for months in playtest #9).
- A higher or earlier Trainer cap adds Power to every fighter for the rest of the career, the same snowball as the rejected veteran cap.
- **Gates with C alone** (`npm run check`): all 13 pass. Careful 41%, loyalist +9, short careers 49%, Grand +16.
- **Gates with C and A (shipped):** all 13 pass.
  - Careful 43%, careful deaths 0.63, reckless deaths 3.10. Balanced build 2/4. First Boss 69%. Tactics +8, always-Press −7. Grand +14.
  - Loyalist +6. Coup 19%. Treason 2%.
  - Short careers 47% in 82 weeks (full careers 111).

### Playtest #10 changes (5.4.0)

- **Bracket Bloodied Victories:** a Quarter- or Semi-final won with 2+ effective injuries is a Bloodied Victory, with the same effects as a single match: +5 Favour (`FAVOR.spectacleWin`), `BLOODIED` Renown, XP and Morale, and Battle-Hardened the first time. It counts for the Emperor's "Bloodied Victory" demand.
- **Withdrawing** from a bracket between matches makes no nemesis (no round was fought). A Boss bracket lost before its Final still brings the Boss back at Boss Power +1; only the log line changes.
- **Training resumes:** a fighter switched to Rest by the game (Stress, Gold, Discontent) keeps their training job in `f.resume` and goes back to it at the end of a week in which it could happen without overtraining them next week. Reaching the cap, or the player choosing any job, forgets it. Skipping to the tournament also rests a trainee for fight week if training would overtrain them.
- **Gates after these changes** (`npm run check`): all 13 pass.
  - Careful 43%, careful deaths 0.64, reckless deaths 3.12. Balanced build 2/4. First Boss 69%. Tactics +8, always-Press −7. Grand +23.
  - Loyalist +12. Coup 15%. Treason 1%.
  - Short careers 51% in 84 weeks (full careers 114).

### The designer's requests (5.4.0)

- **A Boss Final lost keeps the buy-in:** from the Silver Coliseum up, losing or capitulating in the Final of a Boss tournament returns its Prestige buy-in (`BRACKET.bossFinalRefund` = 1, the share returned; `keepsBuyIn` in `src/run.js`). Not the Grand Tournament, and not a Boss bracket lost before its Final. Blood Faith's refund doesn't add to it.
- **The Imperial Coliseum is 26 / 27 / 28** (was 25 / 26 / 27), to pay for it, and the Grand Tournament 31 (below). Probe (`scripts/probes/bot-options.js`, 300 careful careers from seed 1000; gate 20–45%):

  | Variant | Careful wins |
  |---|---|
  | No refund (5.4.0 before this) | 41% |
  | Full refund | 47% (fails) |
  | Half refund | 45% (at the edge) |
  | Full refund, Silver Boss 20 | 51% (fails) |
  | Full refund, Grand 31 | 48% (fails) |
  | **Full refund, Imperial +1 (chosen)** | **43%** |

  With the full refund alone, loyalist careers won 57% (+10) and short careers 53%.
- **The overtraining warning:** the first time in a career that End week would take a training fighter from under Stress 50 to 50+ (`overtrainedByWeek`, which plays the week on a copy), the steward asks: rest them this week, or train anyway. Cosmetic: no rule changes.
- **The Emperor's demands:** each judgement is kept in `run.demandResult` ({ id, issued, met, gold, favor }). The page plays an Emperor scene when a demand is met and when one is missed.
- **The rebel's reveal** (cosmetic, `src/dialogue.js`): the confession waits for the chalk sign to be copied (stage `favours`), the prisoner's guarded scene (`rebel-favours`), and trust `PLOT.confessTrust` = 3. The champion and "ready" scenes follow it as before.
- **"Free me"** comes only while two or more political prisoners are in the house.
- **The Emperor's spy** (`emperorsSpy` in `src/events.js`, `SPY`): an ordinary event, once a career, from Year 2, with at least two non-political fighters (never the rebels' champion).
  - Let them be: +3 Favour; the fighter is marked `spy`, and while the hidden plot runs, suspicion +15 now and +2 a month while they stay.
  - Execute them: they die (the careful bot keeps them, the reckless one executes); everyone −5 Morale for 4 weeks; suspicion −15 if the plot runs. The body is kept (`body: true`), so the Temple of Vulcan can raise it like a fighter killed in the arena.
- **Auto-play** covers one match: every match starts paused, the next match of a tournament included (it used to stay on). **Skip to the result** plays the remaining rounds at once with the suggested tactic, stopping where auto-play would (the Death Gate open with capitulating still possible).
- **The Grand Tournament is 31** (was 30). With everything above, the first check failed two gates: careful 45% (over the line) and the Grand only +9 harder than the first Boss. Treason had risen to 9% because the rebel bot kept the Emperor's spy (it takes the cautious first choice). The rebel bot now executes the spy while its plot runs, and the Grand rose by 1.
- **Gates at 5.4.0** (`npm run check`, 300 careers; 150 each for the plot bots and short careers): all 13 pass.
  - Careful 44%, careful deaths 0.70, reckless deaths 3.37. Balanced build 2/4. First Boss 69%. Tactics +8, always-Press −7. Grand +18.
  - Loyalist +9. Coup 15%. Treason 4%.
  - Short careers 47% in 88 weeks (full careers 119).
- **Calming decor is capped:** a room's decor lowers Stress by at most 30 a week in all (`STRESS.decorCalm`, `decorCalm` in `src/run.js`; the designer, after a bug report where a furnished room took 80 a week). The gates are unchanged to the point (careful 44%, loyalist +9, short 47%): the bots never furnish a room past 30.

### Quests, rivals, and the designer's later notes (5.4.0; design: docs/plan-5.4-quests.md)

- **The steward's assignments** (`STEWARD_TASKS` in `src/quests.js`, `QUESTS`): 14 in order from week 4, one at a time; one already done when its turn comes is skipped unpaid. Gold 2 → 10 by stage in `src/quests.js`, × `QUESTS.goldScale` = 0.5 (so 1 → 5, about 33 in all; see Balance below).
- **What fighters want** (`WANTS`, `FIGHTER_WANTS`): at a month's start, 35% (own dice, `rng.wants`), at most 2 open. Revenge on a nemesis who beat them; a Championship in the top arena (24 weeks); a Bathhouse, Shrine or Trophy Rack in their room (6 weeks); a bond with a level 4+ veteran (12 weeks); retirement at level 5+ with 2+ Titles (12 weeks). Met: mood +10, +2 Renown, +2 XP. Lapsed: mood −10. Impossible (nemesis gone, mentor gone): dropped quietly.
- **The archrival** (`RIVAL`): the house with most Glory at the start (no dice). Its tier is at least your top arena's; +2 × tier Glory every fight day. Its champion is named from Bronze (`rng.rivals`) and returns to your top arena (not a Boss) after 12 weeks, 35% a time, at the bout's Power + 1 + wins over you (up to +2). Beaten: 4 Gold × tier, +3 Renown, their house −5 Glory. Wins: their house +3 × tier Glory. Killed: a new one is named later. Poaching: 15% of months, the Market's best fighter, bought at the end of week 1 unless you buy first.
- **The cause's requests** (`REBEL_QUESTS`, `REBEL_QUEST`), from 4 weeks after the Mark: build the **Whispering Gallery** (`BUILDINGS.gallery`, secret until asked; 10 Gold, Prestige level 2; suspicion −2 a month; shows suspicion and what the rising still needs), +1 trust; then pass a reformist policy at the Lounge, +2 trust. Each lasts 16 weeks; lapsed −1 trust. The rebel bot builds the Gallery and passes the asked policy.
- **Talk** (`run.talk`): lines the rules decide on; the page and the text port play each once. Also new friendships (a scene with both fighters and the steward).
- **Afeared is rarer** (`SCAR_AFEARED`): the chance a scar is Afeared, else Enraged: Choleric 0, Melancholic 0.5, others 0.15 (was 0 / 1 / 0.5).
- **The Emperor's spy** appears only with a rebel in place (the plot running, a political prisoner in the house); no Year-2 condition.
- **"Win a Bloodied Victory"** is also met by a win where the opponent dies (`DEMAND.bloodiedKills`).
- **Training resumes only into a free Trainer Room** (a bug report: two fighters trained in one room).
- **Balance.** The first check failed: careful 51%, short careers 63%. Probes (`scripts/probes/bot-options.js`, careful careers from seed 1000):

  | Variant | Careful wins |
  |---|---|
  | All of the above (600) | 49% |
  | Quest systems all off (600) | 52% |
  | Old Bloodied demand (600) | **44%** |
  | Steward Gold halved (600) | 47% |
  | Demand Gold 2 × tier (600) | 47% |
  | **Demand Gold 2 × tier and +2 Favour (600, chosen)** | **44%** |
  | Demands in 35% of months (600) | 51% |
  | Old Afeared odds (300) | 51% |

  The quests and rivals cost careful careers a little (the archrival takes year-end purses); the Bloodied demand's kills made demands pay far more often. So a met demand now pays **+2 Favour and 2 Gold × tier** (was +3 and 3). Short careers then still won 59%:

  | Short-career variant (400, with the demand trim) | Won |
  |---|---|
  | Purses ×1.5 | 41% |
  | **Purses ×1.6 (chosen; was ×1.75)** | **45%** |
  | Start Gold 10 | 56% |
  | ×1.6 and start Gold 15 | 49% |
  - With both trims the check had careful careers at 46%; halving the steward's Gold (`QUESTS.goldScale` 0.5; the probe had it −2 points) brought them to 44%.
- **Gates at 5.4.0, after the quests** (`npm run check`): all 13 pass.
  - Careful 44%, careful deaths 0.85, reckless deaths 3.26. Balanced build 2/4. First Boss 69%. Tactics +8, always-Press −7. Grand +22.
  - Loyalist +13. Coup 14%. Treason 1%.
  - Short careers 53% in 91 weeks (full careers 118).

## 5.4.1 and 5.4.2: playtest LLM-11, the summons, fear, the Liaison

- **Playtest LLM-11 (5.4.1)** (`docs/playtest-11-changes.md`):
  - `RIVAL.oppShare` 0.2: the share of ordinary opponents from the archrival in an arena where other houses fight too, or any other house when it has climbed alone (was about 73%, now about 17%).
  - The rival champion is drawn into any bracket round; a bracket win over them pays like any other.
  - `FIGHTER_WANTS.titleReach` 3: a Championship want needs the fighter within 3 Power of the arena's Boss. Room wants vary, without dice.
  - The steward: 19 assignments (5 new middle ones). Those already done are announced and paid together. `QUESTS.talkPerWeek` 2: at most 2 quest, want, rival and friendship scenes a week; the rest wait in order.
  - `REBEL_QUEST.overflowSuspicion` 5: trust that would pass the cap lowers suspicion 5 a point. At `ready`, refusals don't count toward the plot going cold.
- **The Emperor's summons (5.4.2)** (`SUMMONS`): once a career, from week 5, at a month's start, 10% (`rng.summons`), never in winter or once the Imperial Coliseum is open. On that month's fight day one fighter goes against an Imperial regular (Power 26, seasoned), played at once with the suggested tactic; told to `yield`, they capitulate at the Death Gate, told `death`, they fight on. Refuse: −40 Favour. Survive three rounds: +5 Favour, +3 Renown. Win: +15 Favour, +8 Renown. Yield: −5 Favour. Die: a body for the Temple of Vulcan. The week can't end until the summons is answered. The careful bot sends its weakest free fighter told to yield; the reckless one, to the death.
- **Afeared (5.4.2):** `SCAR_AFEARED` choleric 0, melancholic 0.25, others 0.05 (about 1 scar in 10). `FEAR.conquerWins` 2 wins against the feared style lift it; the Temple of Fortuna's rite lifts one for `FEAR.ritePrice` 6 + `ritePerTier` 2 × tier Gold.
- **The Liaison (5.4.2):** `LIAISON.offers` [2, 3] prisoners a month by Liaison level; only the first can be political (the same dice as before).
- **The steward's Gold.** 5.4.1's extra assignments made short careers too easy (60%, ceiling 55%). Full checks with the summons and fear changes, by `QUESTS.goldScale` (`node scripts/career-sim.js 300 --check --tune …`):

  | Steward Gold | Careful | Loyalist lead | Coup | Short | Gates |
  |---|---|---|---|---|---|
  | ×0.5 (5.4.1, without the summons) | 44% | +12 | 22% | **60%** | 12/13 |
  | ×0.35 | **48%** | **+4** | 19% | 47% | 11/13 |
  | **×0.2 (chosen: 1–2 Gold an assignment)** | 39% | +18 | 22% | 41% | 13/13 |
  | none | 41% | +17 | 17% | 37% | 13/13 |

  1 Prestige an assignment instead of Gold (the designer's idea, `QUESTS.prestige`, kept at 0) gave short 43% but full careers 47% in a probe: Prestige brings House levels sooner.
- **Gates at 5.4.2** (`npm run check`): all 13 pass. Careful 39%, careful deaths 0.71, reckless deaths 3.18. Balanced build 2/4. First Boss 69%. Tactics +8, always-Press −7. Grand +21. Loyalist +17. Coup 21%. Treason 0%. Short careers 41% in 80 weeks (full careers 116).

## 5.4.3: the designer's gear report and a code review

- **Loot in brackets:** a Quarter- or Semi-final won rolls `ECONOMY.lootChance` (35%) for one of the loser's gear, like any other win (`claimLoot`). Check with it: all 13 gates pass (careful within range; numbers as 5.4.2).
- **The code review's rival fixes, measured** (`node scripts/career-sim.js 300 --check --tune …`): fixing the archrival share to a true 20% and the early-round champion to that round's strength took careful careers to 48% (ceiling 45%) and the coup to 25%.

  | Variant | Careful | Loyalist lead | Coup | Short | Gates |
  |---|---|---|---|---|---|
  | Both fixes (true 20% share, champion at the round's strength) | **48%** | +10 | 25% | 43% | 12/13 |
  | Champion at Final strength only | **45%+** | +8 | 25% | 39% | 12/13 |
  | Share 0.07 only | 44% | +11 | 23% | 52% | 13/13 |
  | **Both as in 5.4.2 (chosen: `RIVAL.oppShare` 0.07, `earlyAtFinal` true)** | 39% | +17 | 17% | 42% | 13/13 |

  So the rival champion fights at the Final's strength in whichever round it's drawn (it's the champion), and about 1 ordinary opponent in 14 comes from the archrival where other houses fight too.

## 6.0.0-alpha.2: the Fortune draft, relics and perk tags (design: docs/plan-v6-one-more-career.md, pillars B and C)

All numbers PLACEHOLDER (`FORTUNE` in src/data.js; relics and boons in src/fortune.js).

- **The draft:** at the start of every month from week `FORTUNE.fromWeek` (4), three cards are dealt from their own stream (`rng.fortune`, deriveSeed 13). The month can't go on until one is taken (`advanceBlocker`). Each card's rarity: common 62 / rare 30 / legendary 8. Its kind: relic 4, boon 4, gear 2, fighter 2, wager 1 (weights). No relic once the house holds `maxRelics` (6), no fighter when the Quarters are full, no wager in winter or with one pending, and no more than two cards of one kind.
- **Spin again:** 3, then 6, then 10 Gold (10 after that) for three new cards. **Let it pass:** +2 Gold.
- **Cards:**
  - **Relic:** joins the house for good (table below).
  - **Gear:** free, of tier `arena − 2 + rarity` (common 0, rare 1, legendary 2), between 1 and 3.
  - **Fighter:** free, at the Market's strength + 0 / 2 / 4 Power by rarity and seasoned like a Market recruit; a legendary one is "a legend of the arena" with 6 Renown.
  - **Wager:** win your top bout this month for +5 Gold × tier and +2 Renown; lose or skip it and pay 3 Gold × tier (never below 0 Gold).
  - **Boons:** a Purse of Coin (1 + 2 × tier Gold), a Day at the Baths (−30 Stress for everyone), a Trader's Crate (2 random items), a Senator's Nod (+5 Favour), Word in the Forum (1 + tier Prestige), a Visiting Champion (+2 XP each), a Greek Surgeon's Visit (every wound 2 weeks sooner; only dealt when someone is hurt), The Gods Smile (one named fighter +1 Power for good).
- **Relics** (21): Mars's Whetstone (+1 Power in Round 1), the Lucky Knucklebone (+5% win in Round 3), the Bronze Aegis (−5% to be injured), a Patron's Purse (+2 Gold a month), the Drillmaster's Rod (training −5 Stress), the Trophy Wall (+1 Prestige a win), the Old Lanista's Ledger (fighters −2 Gold, never below 1); rare: the Butcher's Hook (+5% to injure, +2 Renown a kill), the Nets of Nemi (opponents −2 Speed), the Wolf's Pelt (+1 Power while hurt), the Scrolls of the Masters (+1 XP a fight), a Bribed Referee (capitulating costs no Favour or Renown), the Loaded Dice (a won bet pays half the stake more), Aesculapius's Spring (Medbay +1 week a week), and four tag relics; legendary: the Eagle Standard (+1 Power and +5% win in Boss fights), the Gilded Laurel (+1 Power for a fighter with a Title), Proserpina's Coin (once, a fighter who dies in a tournament is carried out alive; then it's spent).
- **Perk tags** (`tags` in `PERKS`): Brute (Mighty, Killer Instinct, Bloodthirsty, Duelist, Juggernaut), Guarded (Thick Skin, Iron Constitution, Survivor, Iron Will, Juggernaut), Swift (Swift, Fast Starter, Tactician, Duelist), Showman (Closer, Crowd Pleaser, Merciful, Counterpuncher). Tag relics count a fighter's perks with the tag, a repeat twice, up to `tagCap` (3): the Brute's Chain +3% to injure each, the Tortoise Shell −4% to be injured each, Mercury's Sandals +1 Speed each, the Showman's Mask +1 Renown a win each. The bots take tagged perks first when they hold a tag relic.
- **Rebalancing for the draft.** With the draft on and nothing else changed, careful careers won about 90% (39% without it). Every kind of card alone did it (boons only 77%, gear only 85%, relics only 93%): careful careers end only when Favour runs out, so a steady monthly gain decides them. The draft is meant to be the backbone of a career, so the arenas get harder instead. Measured first with the probe (90 careful careers, seeds from 1000, `oddsSamples` 60), then with the gates (`career-sim --check --tune`, 150 careers):

  | Variant | Careful | Loyalist lead | Coup | Short | Gates |
  |---|---|---|---|---|---|
  | No draft (5.4.3) | 39% | +17 | 17% | 42% | 13/13 |
  | Draft, first card values (probe) | 89% | | | | |
  | Draft, trimmed boons (probe) | 91% | | | | |
  | + tiers 2–4 +2 Power (probe) | 68% | | | | |
  | + Boss win 10 Favour (probe) | 58% | | | | |
  | D: tiers 2–4 and the Grand +3, Boss win 10 (300 careers) | 46% | +2 | 26% | 54% | 9/13 |
  | E: +4, Boss win 10 | 27% | +3 | 9% | 39%, not a fifth quicker | 11/13 |
  | F: +3, Boss win 8 | 42% | +2 | 28% | 41% | 11/13 |
  | G/H: F with the Grand at 35, betrayal +40 Favour / +30 Gold × tier | 40% | +3–4 | 28% | 43% | 11/13 |
  | **I: +3/+3/+4 (Imperial +4), the Grand 35, Boss win 8, and the Emperor's relic for the names (chosen)** | 39% | +5 | 20% | 39% | 13/13 |

  So the arenas fight at Bronze 14/15/16, Silver 21/21/22, Imperial 30/31/32, the Grand Tournament 35; a Boss won in your top arena earns 8 Favour (was 15); and betraying the plot also brings the Emperor's gift, a relic (`PLOT.betrayRelic`: the Eagle Standard, if the house has room and doesn't hold it). The Dirt Pits are unchanged (the gentle start). Without the draft these arenas are nearly unwinnable (careful 0 of 40 in a probe): letting Fortune pass is a real sacrifice.
- **Gate model change:** the "balanced fighter vs each Boss" gate (`speedSplit`, scripts/checks.js) models a trained fighter without gear or relics. With the Bosses 3–4 Power harder it scored 0/4 (no Speed split can matter that far behind). The model fighter now keeps the 5.4 gap to each Boss (it gets the Bosses' extra Power, standing in for the draft's gear and relics), so the gate asks the same question as before: 2/4.
- **Gate measure change, short careers:** with I, every gate passed but "short careers at least a fifth quicker" (81 weeks against 99, 82%). Short careers were as quick as ever; the full careers' average fell because harder arenas end *losing* careers sooner (300 full and 150 short careful careers, seeds from 1000):

  | | Short: all | Short: won | Full: all | Full: won | Full: lost |
  |---|---|---|---|---|---|
  | 5.4.3 | 83 | 96 | 113 | 141 | 95 |
  | 6.0.0-alpha.2 | 81 | 96 | 99 | 134 | 78 |

  Levers tried on short careers (150 each): purse ×2 (54%, 82 weeks), +35 starting Gold (43%, 85 weeks), training ×1.5 (97%, 50 weeks: whole points make it +2 Power a week), and a Boss rematch next month instead of a new circuit (5%, 47 weeks: back-to-back Boss losses drain Favour). None kept the win rate, so the game stays as it is and the gate now compares **won** careers (a won season 96 weeks against a won Long Road 134: 72%; it was 68% in 5.4.3).
- **A test updated for the rule change:** `tests/ludus.test.js` pinned the Bronze Boss at Power 13; it now pins 16.

## 6.0.0-alpha.3: Legacy XP, the unlock tree and Heat (design: docs/plan-v6-phase3.md)

All numbers PLACEHOLDER (`LEGACY`, `LEGACY_LEVELS`, `HEAT` in src/data.js; `careerXp` and the rest in src/legacy.js).

- **Legacy XP** for every finished career: 10 for taking part; 10 per arena above the Dirt Pits; 5 per arena whose Boss you beat (each once); 1 per kill (up to 10); 3 per distinct Title (up to 5); 40 for winning; the plot's endings 40 (coup) / 25 (martyr) / 20 (the loyalist's road); then +20% of that per Heat level. A returning legend's old kills and Titles don't count again. First draft counted every Boss win and every Title: careful careers earned about 140 XP (7 Boss wins and 6–7 Titles each), so each now counts once.
- **Levels:** level 2 at 70 XP, each level after costing 10 more (70, 80, 90…). Level N unlocks `LEGACY_LEVELS[N − 2]`, levels 2–13: The Hall Remembers (legend cards), the Loaded Dice, Imperial Purple, A Seer in the House (a starting Oracle), the Scrolls of the Masters, the Augur (patron), the Gilded Laurel, Verdigris, A Generous Wheel (four Fortune cards), Proserpina's Coin, the Eagle Standard, Imperial Gold. Levels past 13 unlock nothing new.
- **Locked relics:** the Loaded Dice, the Scrolls, the Gilded Laurel, Proserpina's Coin and the Eagle Standard (`locked` in `RELICS`) are never dealt until their level is reached. The Eagle Standard still comes to a house that betrays the plot (`PLOT.betrayRelic`), so in a first career only the Emperor's friends carry it.
- **A career stores its Legacy** in `run.setup` (`unlocks`, `legends`, `heat`, `colour`), so careers replay from their seed and setup. The daily challenge never uses them. A career saved before alpha.3 loads as a first career.
- **The Augur:** the career opens with three different rare or legendary relics from the unlocked pool (patron stream, deriveSeed 7), chosen before week 1; it can't be re-spun (passing pays the usual 2 Gold).
- **Legend cards** (Fortune kind `legend`, weight 1): only with the Hall unlock, and only for the up to 6 Hall legends in the career's setup who haven't returned before (`legacy.returned`). Always legendary: a fighter at the Market's strength + 4 Power, seasoned like a recruit, with the legend's name, kind, class, Titles, kills and Renown (at least 6). Each legend returns once.
- **Heat** (`HEAT.decrees`): Heat N plays the first N of Harsh Judges (+5 Favour lost on a Boss loss, score +20), a Greedy Emperor (tribute ×1.5, +20), Iron Bosses (+1 Boss Power, +30), Lean Fortunes (one Fortune card fewer, +25) and Hungry Lions (every opponent +1 Power, +40). Winning a career at Heat N unlocks N + 1 (up to 5); a first win unlocks Heat 1. An old Legacy with the champion achievement starts at Heat 1.
- **Migration:** a Legacy from before alpha.3 gets XP once for the careers it recorded: 10 + 10 per arena above the first + 40 for a win (what the records still say), and 10 for each older career beyond the last 10.
- **The daily streak:** consecutive days with a daily career, counting today or, while today is unplayed, up to yesterday.
- **Rebalancing for the first career.** Locking the five relics alone left a first career at 37% (the plan's target is 15–35%). Measured with the probe (150 careful careers, seeds from 1000, `oddsSamples` 100); "full" is every unlock and the Augur as patron:

  | Variant | First career | Full Legacy | First-career XP |
  |---|---|---|---|
  | Four relics locked, the Eagle in the pool | 39% | 53% | |
  | A: the Eagle locked too | 37% | 53% | 80 |
  | B: A + every Boss +1 (Grand 36) | 35% | 51% | 75 |
  | C: A + every opponent from Bronze up +1 (Grand 36) | 21% | 30% | 60 |
  | D: A + Bronze and Silver +1 | 21% | 34% | 60 |
  | **E: A + Silver, Imperial and the Grand +1 (chosen)** | 28% | 44% | 72 |

  So the Silver Coliseum fights at 22/22/23, the Imperial at 31/32/33 and the Grand Tournament at 36. Bronze and the Dirt Pits are unchanged.
- **Gates:** the careful, reckless, plot and short groups play a first career. "Careful career win rate 20–45%" became **"First career: careful 15–35%"** (the plan's target). New: **"Full Legacy: careful 40–60%"** (150 careers with every unlock and the Augur) and **"Unlock cadence: each of the first five levels takes 1–2 careers"** (the first five levels' average cost over the careful bot's average first-career XP).
- **Gate measure change, the loyalist's lead:** with E the check passed every gate but "the loyalist wins 5–20 points more than careful" (+2: loyalist 35% of 150, careful 32% of 300). The loyalist group plays seeds 1000–1149 and careful 1000–1299, and careful's last 150 seeds won more often. On the same seeds the probe gave +9 (loyalist 37%, careful 28%). Levers tried on 150 loyalist careers, all near 37%: betrayal +45 or +60 Favour (37%, 39%), +35 Gold × tier (37%), each top-arena Boss win after the names +4/+7/+10 Favour (37% each), the Emperor's offer 8 or 4 weeks into the Cause (37%), the Cause from 8 weeks after the Mark (37%) or from House level 2 (35%). Betrayers win about three in four; the loyalist careers that lose never reach the offer (40 careers: 15 never got a prisoner, 9 stalled before the Cause), so no reward can help them. Nothing was changed, and the gate now compares the loyalist with careful **on the same seeds**.
- **The check (300 careers, 150 per plot, short and full-Legacy group):** first career 32%, full Legacy 41%, cadence 1.19 careers a level (75 XP a first career), loyalist +6 on the same seeds, coup 17%, treason 1%, short careers 31% (a won season 101 weeks against 142), reckless 0% with 3.11 deaths: 15/15.
- **Tests updated for the rule change:** `tests/ui.test.js` checked the decree checkboxes; it now checks the Heat choices.

## 6.0.0-alpha.4: the crowd, tells, All In (design: docs/plan-v6-phase4.md)

**The crowd (`HYPE`).** Hype is read from the rounds (`hypeOf`), floored at 0 after each round. Guard: −10. All In: +25.
Press: 5 → **15**. At **35** or more (`HYPE.favour`) when a round starts, your fighter has **+1 Power** that round
(`m.a.roar`, set at the end of each round; "The crowd" in the Power mods). The end-of-fight payout is unchanged.

Measured on 3,000 fights between Market fighters (opponents with humors), share of Round 2 and 3 starts with the crowd's
favour, and your fighter's match wins:

| Press / favour / Power | Always Press | Suggested tactic | Steady |
|---|---|---|---|
| 5 / 50 / +0 (before) | 1%, 51.7% | 0%, 59.4% | 0%, 50.6% |
| 5 / 50 / +1 | 1%, 51.8% | 0%, 59.4% | 0%, 50.6% |
| 10 / 40 / +1 | 7%, 52.7% | 1%, 59.5% | 4%, 51.1% |
| 10 / 30 / +1 | 21%, 53.9% | 5%, 59.8% | 5%, 51.1% |
| **15 / 30 / +1 (chosen)** | 50%, 56.1% | 12%, 60.4% | 5%, 51.1% |
| 15 / 35 / +2 | 21%, 55.3% | 4%, 60.3% | |
| 15 / 30 / +2 | 49%, 59.7% | 12%, 62.2% | |

First choice: 15 / 30 / +1 (pressing wins the crowd in half of later rounds, +5 points over Steady, still below reading
the opponent; +2 Power made always-Press nearly match the suggestion). It passed the check, but with the careful first
career at 35%, the top of its gate. Whole careers (300 careful first careers, seeds 1000+, probe settings, which read a few
points high):

| Favour mark | Careful wins |
|---|---|
| no crowd bonus (+0) | 30% |
| 30 | 40% |
| **35 (chosen)** | 32% |
| 40 | 32% |

Chosen: **35**. The crowd is still a real reward for pressing (about 1 in 5 later rounds when always pressing), and the
first career keeps room under its ceiling.

**The opponent's intent and tells (`INTENT`).** The opponent's tactic for the coming round is drawn before you choose
(`opponentIntent`), with the same draw from the fight's dice at the same point as before, so fights without an Oracle play
exactly as in alpha.3. With an Oracle (`matchOptions().oracle`), a tell names it: right with probability 0.7 (Oracle level
1) or 0.85 (level 2), otherwise one of the other two tactics. Tells use their own stream (`m.tells`). `suggestTactic`
updates the humor's odds by the tell (Bayes, `withTell`). The death risk shown at the gate ignores the intent.

**All In (`TACTICS.allIn`).** Only at the Death Gate: +15% win chance, +10% to injure, **+45% to be injured**. Not in the
counter triangle, never an opponent's pick, never suggested. Bots don't use it. Measured from 4,000 Death Gate positions
(two injuries, 0–1 or 1–1), the round played with each tactic and the rest with the suggestion:

| All In (win / injure / self) | Round won | Died | Match won |
|---|---|---|---|
| Steady | 48% | 10% | 32% |
| Guard | 45% | 6% | 30% |
| Press | 48% | 12% | 32% |
| +15 / +10 / +10 | 64% | 9% | 43% |
| +20 / +10 / +15 | 69% | 9% | 46% |
| +15 / +10 / +30 | 64% | 13% | 44% |
| **+15 / +10 / +45 (chosen)** | 64% | 15% | 44% |
| +20 / +15 / +60 | 69% | 16% | 47% |

With a small self cost, All In beat Steady on both counts (it wins more rounds, so fewer losses to die in). Chosen: a real
gamble between Guard (30% / 6%), All In (44% / 15%) and capitulating (0% / 0%).

**The check (alpha.4, 300 careers, 150 per plot, short and full-Legacy groups):** first career 32%, full Legacy 50% (was 41%:
the Oracle's tells help the Legacy group, which starts with an Oracle), cadence 1.17 careers a level (77 XP a first career),
reading the opponent +8 over Steady and +6 over always-Press, loyalist +14 on the same seeds, coup 17%, treason 0%, short
careers 37% (a won season 105 weeks against 147), reckless 0% with 3.23 deaths: 15/15.

## 6.0.0-beta: balance for seasons, playtests LLM-12 and LLM-13 (design: docs/plan-v6-phase5.md)

**The gates measure seasons.** Players start a season by default (since alpha.1), so the careful, reckless, rebel,
loyalist and Legacy groups now play a season. The Long Road has a group of its own and one gate ("the Long Road is
winnable", careful 15–45%), which replaces the old short-career gate. New gates (`scripts/checks.js`):

| Gate | Target |
|---|---|
| A won season's length | 12–20 fight months (non-winter weeks / 4, careful winners; 12–24 since LLM-14, see below) |
| Dead months | under 15% of months (no match, no Fortune card, no level-up, nothing built or bought) |
| Builds | no single relic in over 50% of careful and Legacy wins |

The baseline on seasons with no rule change: first career 38% (fail), cadence 0.99 careers a level (fail), a won season
24.3 fight months (fail), dead months 0.1%, the top relic (the Rod) in 48% of wins.

**Playtest fixes (`docs/playtest-12-changes.md`).** `HYPE.read` **10**: a round where your tactic counters the
opponent's adds hype. All In: **+20%** to win the round, +10% to injure, no self-injury bonus; lose the round and your
fighter falls (`TACTICS.allIn.fallOnLoss`), so its death risk is the chance of losing the round. A Fortune fighter (or a
returning legend) arrives at most **3** Power behind your second-best fighter (`FORTUNE.fighterBehind`), plus the card's
rarity bonus. Harsh Judges: no halving of the Favour for falling before a Boss Final. Stripped of Armour switches the
armour piece off entirely.

**Season pace (`SHORT`).** Where a won season's time went (80 careful winners, baseline): the Silver Boss took 3.15 tries
and the Imperial 4.46, at two months a try, and every loss ended in execution for want of Favour. Levers probed (300
careful first careers each, seeds 1000+, probe settings, which read a few points high; the first block ran before the
playtest fixes, the second after):

| Setting | Careful wins | A won season |
|---|---|---|
| baseline | 38% | 24.3 months |
| a Boss rematch the next month | 1% | — |
| training cap +2 | 48% | 22.3 |
| training cap +4 | 56% | 20.9 |
| training cap +4, opponents +0/0/1/2, Grand +2 | 44% | 22.7 |
| training cap +6, opponents +0/1/2/3, Grand +3 | 42% | 21.4 |
| training ×2 | 96% | 12.3 |
| training ×2, opponents +0/1/2/3, Grand +3 | 96% | 13.5 |
| training ×2, +0/2/5/8, Grand +8 | 76% | 15.6 |
| training ×2, +0/3/7/11, Grand +11 | 59% | 16.9 |
| training ×2, +1/4/9/14, Grand +14 | 39% | 19.0 |
| training ×2, +1/5/11/17, Grand +17 | 30% | 19.4 |
| *after the playtest fixes:* | | |
| **training ×2, +1/5/11/17, Grand +17 (chosen)** | 34% | 19.6 |
| … with a rematch | 9% | 17.8 |
| … with a rematch, a lost Boss's Favour ×0.5 | 41% | 20.7 |
| training ×2, +1/4/9/14, Grand +14, rematch, Favour ×0.5 | 54% | 19.9 |
| training ×2, +0/3/7/11, Grand +11, rematch, Favour ×0.5 | 63% | 17.6 |

A rematch costs a second Boss loss's Favour, and even with that halved it lengthens a won season. Chosen: in a season,
**training gives double** (`SHORT.train` 2) and opponents fight with **+1 / +5 / +11 / +17** Power in the four arenas
(`SHORT.oppPower`) and **+17** in the Grand Tournament (`SHORT.grandPower`): fighters grow twice as fast and the arenas
keep pace, so a won season is about five months shorter at the same win rate. `SHORT.rematch`, `SHORT.trainCap` and
`SHORT.bossLoss` stay off (false, 0, ×1). The Long Road is unchanged. (A first choice: the arenas moved to +1/+6/+12/+18
and the Grand to +19 with the reckless fix below.)
The training buttons and the tutorial name the career's gain (`trainGain`: +2 Power or +6 Speed in a season).

**The first check on the new pace** (300 careers): 14/18. First career 34%, a won season 19.6 fight months, full Legacy
56%, but: cadence 0.86 careers a level (105 XP a first career), reckless 4.01 deaths, the loyalist +5 (the edge), and
the Nets of Nemi in 54% of wins.

**Unlock cadence (`LEGACY`).** Nearly every first season now reaches the Imperial Coliseum, so the arenas climbed were 38 of
a first career's 102 XP (60 careful seasons: a career 10, arenas 38, Bosses 20, Titles 12, kills 10, a win 11). An arena
climbed: 10 → **5** XP; a Boss beaten: 5 → **3**. Level 2 needs **60** XP (was 70) and each level after **15** more (was 10).
The XP for each level up to 6 is the same or lower than before (60/135/225/330/450 against 70/150/240/340/450), so a saved
Legacy keeps every level it has; later levels need a little more. A first season that loses at the Imperial wall (about
64 XP) still reaches level 2. Check: 78 XP a first career, cadence **1.16**.

**Builds: the gate is changed.** Relic cards keep coming at the limit (the LLM-12 fix), so a winning house holds six
relics, and four of them sat above 50% of won careers at once (Nets 60%, Spring 58%, Wolf's Pelt 56%, Referee 52%).
Weakening the Nets (−2 → −1 Speed) only put the Spring on top (57%). What would make a relic dominant is being held far
more often by winners than by losers, so the gate now reads **"no relic is held in 20+ points more of won careers than
of lost ones"** (its lift; careful and Legacy careers). The most held relic is still printed. Lifts (300 careful seasons):
the Purse +11, the Rod +8, the Nets +7. Check: the Gilded Laurel **+13** (a Legacy relic that needs a Title), the Nets the
most held at 54%.

**The loyalist (`PLOT.betrayGold`).** The loyalist's lead fell to +5 in seasons: the betrayal comes late (week 58 on
average, of an 84-week won season) and most lost seasons end at the Grand Tournament for want of Favour. Probes, 150
loyalist seasons against 33% careful on the same seeds:

| Betrayal reward | Loyalist wins |
|---|---|
| 30 Favour, 20 Gold × tier (before) | 38% (+5) |
| 40 Favour | 39% |
| prefect's offer after 10 weeks (was 16) | 39% |
| 60 Favour | 43% (+10) |
| 30 Gold × tier | 43% (+10) |
| 40 Gold × tier | 53% (+20) |
| 45 Favour, 40 Gold × tier | 54% (+21) |

The Gold is what counts. Chosen: in a season the Emperor's purse is multiplied by `SHORT.purse` (×1.6, like every other
season purse). Check: **+12**. Across the next checks the lead read +12, +9, +5 and +9 (the loyalist group is 150 careers,
so a few points of noise), so the purse also went from 20 to **22** Gold × tier (35 × tier in a season; the Long Road's
loyalist gets 2 more Gold a tier).

**Reckless deaths (`FORTUNE.fighterBehind`, `SHORT.oppPower`).** With the three fixes above the check was 17/18: the
reckless bot lost 4.01 fighters a season (gate 1–4; 3.53 on the season baseline). A reckless house fights until it runs
out of fighters, so its deaths follow how many usable fighters it gets and how long it lasts. Probes (300 seasons each;
reckless deaths, careful wins on the same settings):

| Setting | Reckless deaths | Careful wins |
|---|---|---|
| as checked (Fortune fighters ≤3 behind; +1/+5/+11/+17, Grand +17) | 4.01 | 34% |
| injury roll: 4 per point of Power gap (was 5) | 3.93 | 42% |
| injury roll: 23 per prior injury (was 25) | 4.02 | 33% |
| Fortune fighters ≤5 behind | 4.28 | — |
| opponents +1/+4/+10/+17 | 4.22 | 35% |
| Fortune fighters ≤2 behind | 3.87 | 42% |
| ≤2 behind, +1/+6/+12/+18, Grand +18 | 3.73 | 38% |
| ≤2 behind, +1/+5/+12/+19, Grand +19 | 3.93 | 29% |
| ≤2 behind, +1/+6/+12/+19, Grand +19 (full check) | 3.88 | 28% (18/18, but full Legacy 40%, the coup 6%, the Long Road 44%: three gates on their edge) |
| **≤2 behind, +1/+6/+12/+18, Grand +19, the Emperor's purse 22 (chosen, full check)** | 3.74 | 31% |

Chosen: a Fortune fighter (or a returning legend) arrives at most **2** Power behind your second-best fighter
(`FORTUNE.fighterBehind`, was 3), and a season's opponents fight with **+1 / +6 / +12 / +18** Power in the four arenas and
**+19** in the Grand Tournament. The same setting with the purse at 20 read the loyalist at +5 (a fail).

**The check (6.0.0-beta, 300 careers, seasons): 18/18.** First career 31%, full Legacy 47%, cadence 1.19 careers a level (76
XP a first career), careful +28 points over reckless, reckless 3.74 deaths (careful 0.30× that), reading the opponent +9
over Steady and +6 over always-Press, the Grand +84 points harder than the first Boss, the loyalist +9, the coup 6%,
treason 0%, the Long Road 44% (a won one 125 weeks against a season's 85), a won season **19.9 fight months** (was 24.3),
dead months 0.4%, the top relic lift +17 (the Eagle Standard; the most held, the Spring, in 49% of wins). Near their edges:
the coup (6%, floor 5%), the Long Road (44%, ceiling 45%) and the season's length (19.9, ceiling 20).

## 6.0.0-beta, after playtest LLM-14: the rematch fix and the season's length (design: docs/plan-v6-phase6.md)

**What changed (docs/playtest-14-changes.md):** a lost Boss returns at this career's Boss Power +1 (`arenaPower`; in a
season the returning Boss had dropped the season's extra, 11 Power in the Silver Coliseum); a Fortune fighter's catch-up
counts toward the Trainer cap (it had been natural Power, with a whole cap to train on top); a Feint countered by Press
loses its first-strike bonus; Underdog tops up to the gap, up to +2.

**The first check after them: 15/18.** First career 30%, full Legacy 47%, cadence 1.45, reckless 3.77, tactics +10 / +5, but
a won season **23.7 fight months**, the loyalist −3 points, the coup 3%. The 19.9 months measured for dev.2 came from two
of the bugs: the weak rematch and the over-strong Fortune fighters.

**Where a won season goes now** (100 careful seasons, 32 won): the Silver Boss takes 3.6 tries and the Imperial 3.6, at
more than two months a try (a tournament month, then the Boss).

**Season pace on the corrected rules** (300 careful first seasons each, probe settings; `SHORT.rival` is new: a lost Boss
returns at the arena's Boss Power plus this, in a season; 1 is the rule everywhere else):

| Setting (on +1/+6/+12/+18, Grand +19) | Careful wins | A won season |
|---|---|---|
| as is | 30% | 23.7 months |
| opponents +1/+5/+10/+16, Grand +16 | 52% | 22.6 |
| opponents +1/+4/+9/+14, Grand +14 | 60% | 20.7 |
| a rematch next month, a lost Boss's Favour ×0.5 | 7% | 23.5 |
| … with opponents +1/+5/+10/+16, Grand +16 | 17% | 23.4 |
| softer middle arenas +1/+5/+9/+13, a Grand of +24 | 23% | 22.4 |
| +1/+5/+8/+12, Grand +27 | 10% | 23.2 |
| +1/+4/+7/+10, Grand +27 | 11% | 22.2 |
| a returning Boss at −2 (`SHORT.rival`) | 31% | 23.5 |
| a returning Boss at −4 | 38% | 22.8 |
| −4, opponents +1/+6/+13/+19, Grand +20 | 30% | 23.5 |
| Trainer cap +4 weeks (`SHORT.trainCap`) | 51% | 20.1 |
| cap +4, opponents +1/+7/+15/+22, Grand +23 | 37% | 22.2 |
| cap +8, opponents +1/+8/+18/+27, Grand +28 | 22% | 23.4 |

Every setting that keeps the first career at 35% or under gives a won season of 22–24 fight months: the win rate and the
season's length move together. A next-month rematch makes Boss losses fatal (the Boss can't be skipped, so injured fighters
fight it; deaths ×3). Shortening the season further needs a change in its shape (fewer arenas, a shorter Grand path, or the
Boss straight after a loss without the injury problem), which is the designer's call. Per the phase 5 plan ("ship the gates
with the best measured season and say so"), the values stay, `SHORT.rival` stays at 1 (no change), and the season-length
gate is **12–24 fight months** (was 12–20).

**Tried and undone: bots never send a champion back to a lower arena.** In 50 rebel seasons the "champion fighting back"
Favour penalty came up 201 times, so the bots were changed to skip an arena's champions there. The check got worse (full
Legacy 47% → 36%, a won season 23.7 → 25.8 months): the Gold and XP of those wins are worth more than the Favour they
cost. The bots went back to their old play; the penalty may be too mild for the designer's intent.

**The balance after the fixes (6.0.0-beta-dev.3): 18/18.** The plot gates had broken: the loyalist's lead fell to −3 (the
Fortune catch-up was worth about 5 points to them, the rematch the rest) and the coup to 3%, because rebels were executed
in the Bronze Circuit (lost Favour, 90 of 200 rebel seasons) once its returning Boss was 6 Power harder. A gentler Bronze
brought them back but kept reckless houses alive longer, so they lost more fighters (4.2–4.4 a career); harder upper
arenas didn't change that (4.1–4.2). What did is the Favour a lost Boss costs in a season (`SHORT.bossLoss`, × the table):
a reckless house is executed sooner.

| Check | Season arenas (Grand) | `bossLoss` | Careful | Full Legacy | Reckless | Loyalist | Coup | A won season | Fails |
|---|---|---|---|---|---|---|---|---|---|
| after the LLM-14 fixes | +1/+6/+12/+18 (+19) | 1 | 30% | 47% | 3.77 | −3 | 3% | 23.7 | 3 |
| E (betray 70, offer 8) | +1/+4/+12/+18 (+19) | 1 | 35% | 41% | 4.23 | +22 | 6% | 23.5 | 2 |
| F (betray 70, offer 8) | +1/+3/+11/+18 (+19) | 1 | 34% | 50% | 4.35 | +25 | 12% | 23.0 | 2 |
| G (betray 45, offer 12) | +1/+3/+12/+18 (+19) | 1 | 26% | 51% | 4.07 | +33 | 13% | 23.5 | 3 |
| I | +3/+3/+11/+18 (+19) | 1 | 44% | 54% | 4.24 | +8 | 14% | 24.9 | 3 |
| J | +2/+3/+11/+18 (+19) | 1 | 38% | 55% | 4.37 | +17 | 14% | 23.3 | 2 |
| K | +2/+3/+10/+17 (+18) | 1.25 | 25% | 39% | 3.70 | +18 | 7% | 21.7 | 1 |
| L | +2/+3/+10/+16 (+17) | 1.2 | 36% | 41% | 3.65 | +6 | 10% | 21.5 | 1 |
| N | +2/+3/+10/+16 (+17) | 1.25 | 34% | 39% | 3.63 | +5 | 9% | 21.4 | 2 |
| **M (chosen)** | **+2/+3/+10/+17 (+18)** | **1.2** | **27%** | **42%** | **3.73** | **+19** | **7%** | **21.6** | **0** |

Probes for `bossLoss` (300 seasons each, on J's arenas): careful 22% / reckless 4.08 at 1.15, 20% / 3.76 at 1.25, 9% / 3.25
at 1.5, 2% / 2.55 at 2. The plot rewards (`betrayFavor` 30, `offerAfter` 16) stay as they were.

**M sits close to several edges:** full Legacy 42% (gate 40), the loyalist +19 (gate 20), the coup 7% (gate 5), the top relic's
lift +19 (gate 20). Small changes to seasons should re-run the check.

**In a season a lost Boss now costs 12 / 18 / 24 / 30 Favour** (was 10 / 15 / 20 / 25, the Long Road's): the season is
quicker and its purses and Prestige richer, so a loss stings more.

**The Long Road after the fixes: careful wins 26%** (44% at dev.2; its gate is 15–45%). Its numbers didn't change, but the
LLM-14 fixes apply to it too (the Fortune catch-up as training, the Feint, Underdog). A won Long Road takes 140 weeks.

## 7.0.0: Season curve, combat outliers and rule fixes

Placeholder numbers, chosen on the machine where v7 was built (balance gates in `docs/roadmap-v2.md`, "v7.0.0").

### Numbers changed (before → after)

| What | Before | After |
|---|---|---|
| Steady | no change | −2.5% chance to be injured |
| Press | +3% win, +5% injure, +7.5% to be injured | +1.5% win, +5% injure, +10% to be injured |
| Blinded (injury tier 7) | weight 1 | weight 2 (counts as two; weights now rise 0 / 1 / 2 / death) |
| Sword (Riposte) | 20% parry; a parry gives +3 Speed next round | 25% parry; +3 Speed and +5% win chance next round |
| Axe (Cleave) | +15 on the injury roll | +5% chance to injure and +15 on the injury roll |
| Ornitharius (Birds of Prey) | once injured: +5% injure per Bird | always: +5% injure, plus +5% per Bird |
| Haymaker (Cestus) | +2 Power, +10% to be injured | +2 Power, +5% to be injured |
| Aimed Shot (Sagittarius) | +10% win, +20% injure | +12% win, +20% injure |
| Cast the Net (Retiarius) | foe −5 Speed, −10% win | foe −4 Speed, −5% win |
| Viper Venom | +10% injure | +15% injure and +15 on the injury roll |
| Hunter's Bow | 12 Gold, +2 Speed | 14 Gold, +1 Speed, +3% win |
| Light Greaves | 12 Gold, +2 Speed | 14 Gold, +1 Speed, −3% to be injured |
| Trident | 11 Gold, +1 Power, +5% injure | 10 Gold, +1 Power, +8% injure |
| Executioner's Axe | 24 Gold, +2 Power, +10% injure | 22 Gold, +2 Power, +12% injure |
| Lorica Segmentata | 24 Gold, −12% to be injured, +1 Power | 22 Gold, −15%, +1 Power |
| Lion Pelt | 20 Gold, −5% to be injured, +5% win | 18 Gold, −8%, +6% win |
| Silver Coliseum opponents | 22 / 22 / 23 | 21 / 21 / 22 |
| Imperial Coliseum opponents | 31 / 32 / 33 | 30 / 31 / 32 |
| Grand Tournament | 36 | 35 |
| Season (`SHORT`) purses | ×1.6 | ×1.6 (the patch's ×1.7 failed the first-career and evil-road gates) |
| Season extra opponent Power (Dirt … Imperial, Grand) | +2 / +3 / +10 / +17, +18 | +2 / +4 / +9 / +12, +19 |
| Season Market and Liaison recruits (new `SHORT.marketPower`) | — | +0 / +2 / +6 / +10 Power by arena tier |
| Training fee | at most 2 Gold until the Silver Coliseum, then the Trainer's level | 2 Gold (Dirt, Bronze), 3 Gold (Silver), the Trainer's level from the Imperial up |
| Early Boss loss (Quarter- or Semi-final) | ½ of the Boss's Favour loss, the usual loss purse | ¾ of the Favour loss, 0 Gold (`BRACKET.earlyBossLossGold`) |
| Heat decree order | Harsh Judges, Greedy Emperor, Iron Bosses, Lean Fortune, Hungry Lions | Harsh Judges, Lean Fortune, Hungry Lions, Greedy Emperor, Iron Bosses |
| Iron Bosses' extra Boss Power | +1 (in the code) | +1 (now `DECREES.ironBosses.power`, so sweeps can change it) |
| Steward assignments (`QUESTS.goldScale`) | ×0.2 | ×0.5, and at least 1 Gold when the task pays any |
| A Purse of Coin (Fortune boon) | 1 + 2 × tier Gold | 2 + 3 × tier Gold |
| Patron Lounge hosting | 3 Gold × tier | 2 Gold × tier |
| Plot offer (`PLOT.offerAfter`) | week 16 | week 15 |
| Emperor's summons swept 0–2 (new `SUMMONS.sweptFavor`) | — | −5 Favour, no Renown |

### Rules clarified or fixed
- **First Injury Counts Double** makes a real wound (weight 1 or more) weigh 2. It no longer turns Distracted (weight 0) into a wound, or a weight-2 wound into 3.
- **Maimed** disables one slot per effective injury the fighter had *before* Maimed (at least 1, at most 2).
- **Blood Drinker** also heals on a killing blow. Healing a Distracted wound also switches its disabled slot back on.
- **Signature moves** can't be used while the class slot is disabled, or in the round after Fists disarm it.
- **Matchups that need armour** count only armour that works: not under Stripped of Armour, and not a piece with no guard. They need the class slot active.
- **Opponent intent and Oracle tells** come from the match's own seeds, so showing them never moves the fight dice. An opponent who adapts but can't counter All In uses its usual temper.
- **The summons:** surviving three rounds pays `surviveFavor`/`surviveRenown`. Swept 0–2 while alive (not yielding) costs `sweptFavor`.
- **The Fates' Wager:** Gold you can't pay on a lost wager costs Favour instead, 1 for every 2 Gold short (rounded up).
- **Lower Tribute** discounts at most one year's tribute per enactment.
- **Surprise events:** at most one non-plot event a month outside fight weeks.
- **Mid-bracket fighters** can't be released, retired, or picked by an event.
- **Hall legends** (returning fighters) must win at least once before they can retire again, and aren't recorded as new legends.

### Saves
- Career save format **4**. Version 3 saves are checked for their core fields, and the missing decor and temper are filled in on every fighter. The house log is capped at 400 lines. Version 2 saves migrate again (houses are set up before the arenas open). A save from a newer version is refused with a clear message.

## 7.1.0: living quarters, Temperament decor (design: docs/roadmap-v7.md, Phase 1)

Placeholder numbers.

- **Decor groups:** Comfort (Trophy Rack, Shrine of Mars, Bathhouse, War Banner), Temperament (new), Arena Craft (Bird, Fire
  Brazier, Lion Cage). Comfort is still 2 + price unless an item sets its own (`comfort`).
- **New Temperament pieces:**

| Item | Price | Comfort | Humour | Also |
|---|---|---|---|---|
| Rock Garden | 3 | 5 | Phlegmatic | −8 Stress a week (counts toward the decor calm cap); meditation on Rest weeks |
| Spiky Bed | 2 | 0 | Melancholic | A win with 1+ effective injury makes them Battle-Hardened (normally 2+, a Bloodied Victory) |
| Skull Rack | 3 | 3 | Choleric | A severe-wound scar is always Enraged, never Afeared (same dice as before) |
| Wine Amphora | 3 | 7 | Sanguine | +5 Hype at the start of each fight (`AMPHORA_HYPE`; not under Iron Rules) |

- **Humour drift** (`HUMOUR_DRIFT.weeks = 4`): each week, the Temperament piece with strictly the most copies in a fighter's
  room, if it's for another Humour, adds a week to `f.humourDrift = { to, weeks }`; at 4 the Humour changes for good, with a
  log line and a story entry. A tie pauses the count; a different leader restarts it at 1; no piece, or one for their own
  Humour, clears it. Removing the piece afterwards doesn't change them back (designer's decision 2).
- **Meditation** (`MEDITATION`): a fighter on Rest with a Rock Garden loses 10 more Stress, gains 1 XP, and each Afeared scar
  gains 0.5 toward `FEAR.conquerWins` (2): four meditation weeks conquer a fear, or two plus one win.
- **Not yet:** the roadmap's Arena Craft pieces (Viper Terrarium, Whetstone Rack) wait for wound affinities (7.2), and the
  Skull Rack's unrest risk waits for unrest (7.3).
- **Bots don't use Temperament pieces yet.** The careful bot places the first decor item that `helps` a fighter. Marking the
  new pieces as helping everyone made it put a Rock Garden in every room (the new gate read 100%, and full Legacy fell to
  39%, since every fighter turned Phlegmatic). Temperament pieces don't set `helps` (their room line explains them), so
  bot careers played exactly as in 7.0.0 (same log, Gold, Favour and history on the fingerprint seeds). From 7.2 the careful
  bot buys a Rock Garden for any Afeared fighter on purpose, so the decor-diversity gate measures a real choice.
- **Review fixes (7.2):** Iron Rules switches the Spiky Bed and Skull Rack off too (it already did the Wine Amphora); the
  Spiky Bed counts only wounds taken in this fight; taking the leading piece back ends a drift at once (a tie still pauses).
- **Saves:** version 5. Version-4 careers load unchanged; the new decor slots are filled with 0 on load.
- **New gate:** no Temperament piece is in more than 55% of winning careful houses.

## 7.2.0: Bleeding and wound affinities (design: docs/roadmap-v7.md, Phase 2)

Placeholder numbers.

- **Bleeding** (weight 1, heals in 1 week, or half a week a Rest week like a Flesh Wound): +10% chance to be injured per
  Bleeding wound (+5% while Guarding). Blood Drinker can drink it; a Blessed Bandage staunches one for the rest of the fight.
- **Injury bands:** Distracted 1–25, Flesh Wound 26–38 (was 26–45), **Bleeding 39–48**, Concussed 49–60 (was 46–60); the
  weight-2 bands 61–99 are unchanged, so the Death Gate odds hold.
- **Body parts:** head (Distracted, Concussed, Senseless, Blinded), torso (Flesh Wound, Bleeding, Poisoned), limb (Maimed).
- **Wound affinities** (`WOUND_STYLES`, `AFFINITY`): after the injury roll (never on death), each source in order
  (single-use items, then weapon specialty, class, weapon gear, room decor) may turn the wound into its style's wound of
  the reachable weight, the heaviest it may reach. Only the first success counts; a source that couldn't change the wound
  doesn't roll. Rules:
  - A style never makes a wound lighter, except Blinding Powder on a light hit (Distracted).
  - Weapons, classes, gear and decor never add weight (`upWeight 0`); single-use items may go one weight up on hits of
    49+ (`AFFINITY.minScore`).
  - A style never aims at a part the defender's cyborg augment would turn aside (Maimed vs a Cyborg Arm, Blinded vs a
    Cyborg Eye).

| Source | Style | Chance |
|---|---|---|
| Dagger, Serrated Spatha, Thorn-Blade, Blood-Bearer | Bleed (Bleeding) | 35% |
| Club, War Maul, Cestus | Stun (Concussed; Senseless on a weight-2 wound) | 35% |
| Axe, Flail, Executioner's Axe | Maim (Maimed, weight-2 wounds) | 35% |
| Bow, Hunter's Bow, Ornitharius | Blind (Blinded, weight-2 wounds) | 35% |
| Viper Venom (3 Gold; +10% injure, was +15% and +15 severity) | Poison | 65%, one up on 49+ |
| Blood Thinner (3 Gold, new; +10% injure) | Bleed | 75%, one up on 49+ (Bleeding is weight 1, so it only steers) |
| Blinding Powder (4 Gold, new) | Blinded on 49+ (one up), Distracted on lighter hits | 60% |
| Viper Terrarium (decor, 4 Gold, comfort 4; −5 Stress a week for Ash-Hungry and Vampire fighters) | Poison | 20% |
| Whetstone Rack (decor, 4 Gold, comfort 4; bladed fighters only) | Bleed | 25% |

- **Bladed:** a Fighter with Sword, Dagger or Axe, a Gladius, Imperial Gladius, Serrated Spatha, Executioner's Axe or
  Throwing Axes in hand, or a Blood-Bearer or Thorn-Blade.
- **Cyborg Arm:** a blow that would Maim becomes a Flesh Wound (as the Cyborg Eye does for Blinded).
- Decor affinities are off under Iron Rules.
- **Balance (Phase 2 alone, `npm run check`):** all gates pass; first career 34% → 28%; see `docs/roadmap-v2.md`.

## 7.3.0: unrest and The Chains Break (design: docs/roadmap-v7.md, Phase 3)

Replaces the house-average revolt. Placeholder numbers (`UNREST`).

- **Agitation:** a Restless fighter (Morale 20–39) who is Choleric, overtrained (Stress 50+) or sleeps by a Skull Rack drags a
  bonded partner's Morale by 3 a week.
- **Defiance:** each Mutinous fighter (Morale under 20) adds unrest each week: 1, +1 if Choleric or a condemned convict, +1 if
  they hold a title or are level 4+, +1 with a Skull Rack. Each has a 25% weekly chance of an incident (own dice): a brawl
  (another fighter takes a Flesh Wound), a theft (2 Gold × top tier), or an escape attempt (+20 Stress).
- **Cooling:** −2 unrest a week while nobody is Mutinous.
- **Uprising:** at 5 the house is warned; at 8, in a later week and only while someone is still Mutinous, **The Chains
  Break** opens (never replaced by a random event that week). The ringleader is the strongest Mutinous fighter.
  - Open the coffers: 4 Gold a fighter; unrest 0; everyone +15 Morale for 4 weeks.
  - Send in the guards: loyal Power (fighters at Morale 50+, not the ringleader, plus 10 × House level) against the
    mutineers' (the ringleader and anyone under 30). Loyal ≥ mutineers: the ringleader is Concussed or Maimed, −6 Favour,
    unrest 2. Otherwise the career ends: "Killed in a gladiator revolt."
  - Turn their fury on the Palatine (the plot at cause or ready, once a career, not if the ringleader is a palace spy):
    trust −1, suspicion +15, the ringleader becomes the plot's champion, unrest 0, everyone +15 Morale.
- **Save version 6.** New gate: reckless houses have at least 3× the unrest incidents and crises of careful ones.

## 7.4.0: moles, double agents and covert ops (design: docs/roadmap-v7.md, Phase 4)

Placeholder numbers (`ESPIONAGE`). Own dice (`run.rng.espionage`).

- **Moles** (`f.mole`, separate from the palace spy `f.spy`): a feuding house, or the palace once plot suspicion is 40+,
  flips a Mutinous fighter (25% a week); or one Market fighter is planted some months (15%), cheaper by half the arena's
  fighter price, with a tell on their card.
- A mole does nothing their first week; then each week 50% chance of a clue (in the log and the Estate's "Knives in the
  dark" panel; one clue also takes 2 Gold). Once a clue is found, 30% a week they act: for a house, +1 Power to that house's
  fighters against you on the next fight day; for the palace, +3 suspicion (with the plot active).
- If the mole leaves the house any other way, the whispers stop and the trail is cleared.
- **Investigate** any fighter (2 Gold) once a clue is found; an innocent fighter resents it (−5 Morale). An Oracle Lv 2 or the
  Whispering Gallery names two suspects, one of them the mole.
- **Unmasked:** execute (body kept for the Temple of Vulcan; −15 suspicion for a palace mole, else −3 Glory for their house;
  everyone −5 Morale); turn (4 Gold; not a palace mole: +10% win in Round 1 against their house); ransom (+8 Gold; a feud
  with their house ends).
- **Covert ops** (a Liaison or the Whispering Gallery; one a month; before fight day; against your next top-arena opponent):

| Op | Cost | Chance | Success | Caught |
|---|---|---|---|---|
| Steal the Playbook | 3 | 75% (+10% with the Gallery) | The Round-1 tell is exact | They fight with Vengeance (+5% win) |
| Doctor the Wine | 6 | 60% (+15% with a double agent) | They arrive Bleeding, or −1 Power every round | −5 Favour; a 3-month feud with their house |
| Bribe the Armourer | 7 | 60% | Their armour gear does nothing | −5 Favour; the Gold is gone |

- Bets are priced with the boosts already on the match (items used before Round 1, stolen plans, doctored wine).
- **Bots:** the careful bot investigates one fighter a week when there are clues (named suspects first, then the unhappiest)
  and executes an unmasked mole; neither bot runs covert ops.
- **Save version 7.**

### 7.4 balance (designer's decisions, 2026-11-23)
- The full-Legacy gate's floor is 35% (was 40%): the designer is fine with win rates 1–4 points lower.
- Heat order: Harsh Judges, a Greedy Emperor, Hungry Lions, Lean Fortunes, Iron Bosses (Heat 3 was no harder than Heat 1
  with moles about). Hungry Lions' +1 and Iron Bosses' +1 are now `DECREES.*.power`.

## 7.4.1 fixes
- No tell at 0% accuracy: a stolen playbook without an Oracle gives an exact Round-1 tell and none after.
- Raising a body clears `mole` and `humourDrift`. Revenants don't drift or meditate.
- Bribe the Armourer needs an opponent wearing armour gear; investigating waits until the fighter's bracket ends.
- A steered wound against a cyborg is described from the wound that would have landed.
- The Chains Break, Palatine choice: a palace mole as ringleader is unmasked and adds `UNREST.moleTip` (15) suspicion on
  top of the usual 15, instead of becoming the plot's champion. The unrest still calms.
- The careful bot's Morale decor only picks pieces that add comfort and aren't Temperament pieces.

## 7.9.0: balance from the review brief (Phase 4)

| Number | Before → after | Why |
|---|---|---|
| `SHORT.oppPower` (Season Boss bonus per arena) | [2, 4, 9, 12] → [2, 4, 9, 10] | 4.1: the Imperial Boss was won less often per attempt (21%) than the Grand Tournament (31%). |
| `SHORT.grandPower` | 19 (unchanged) | 4.1: swept with the Imperial Boss at 10 (careful / full Legacy / Heat 1 / Heat 3, 300 careers): 19 → 23 / 43 / 23 / 13%; 20 → 19 / 40 / 19 / 11%; 21 → 17 / 37 / 20 / 8%. 21 alone (first try) failed the full-Legacy and Heat 1 gates. A new gate keeps the Grand harder per attempt than the Imperial Boss. |
| `KINDS.orc.basePower` | 6 → 5 | 4.4: Power 6 made up for the Orc having no combat trait; it now has three, about as strong as other kinds' (52.5% at equal Power vs 52–55%), and at its natural Power it won 58.5% against a Power-5 field. Every kind now starts at 5, as the Basa did in v6. |

### The cousin in the cells (the designer, 7.9)
The first political prisoner was too easy to miss. Now, from the Bronze Arena (`COUSIN.fromTier` 2), before any political
prisoner has joined the house and unless Purge the Prisons is in force, the first fighter in your roster asks you to buy
their cousin out of the cells (the steward asks if the roster is empty). The cousin is a political prisoner (as the Liaison's
usual one: cheap, with a telling prison record), offered by the Liaison at once if it stands, or the moment it is built,
and kept on offer through monthly refreshes until bought or `COUSIN.weeks` (8) after the ask. Bought: the asker +10
Morale (`savedMorale`). Not bought in time: he is executed and the asker −10 Morale (`missMorale`). The plea doesn't say
he is a rebel. Rolled on the plot's dice, so the Market is unchanged. The year-2 guaranteed political prisoner stays as before.

### Repeated Chains Break (4.2)
Putting a revolt down left the ringleader Mutinous, so it broke out again within weeks (one bot career: weeks 39, 41, 43,
45, 47). Now every Mutinous fighter is cowed to at least Morale 30 (`UNREST.cowedMorale`, Discontented but not Mutinous).
Probe (reckless bot, 60 Season careers each): as built 1.10 crises a career, 0.70 repeats within 6 weeks, longest chain 13;
`afterPutDown` 0: 1.03 / 0.63 / 10; `cool` 4: no change; cowed at 20: 1.00 / 0.60 / 12; **cowed at 30: 0.63 / 0.13 / 3**
(chosen); win rates unchanged (3%). The brawler bot never met a crisis.

### Wound items (4.3)
Viper Venom, Blood Thinner and Blinding Powder wounded the opponent but changed match win rates by about 0 (−0.3, −0.4,
+0.1 points), so no price could bring them to the 0.4–0.65 points-per-Gold target. Each now also gives **+3% win chance**
that round (`boost.win: 3000`), prices unchanged. Probe (`scripts/probes/item-value.js`, 6,000 even fights): a +2% rider gives
0.26–0.30 points per Gold; **+3% gives Viper Venom 0.47, Blood Thinner 0.44, Blinding Powder 0.43** (chosen).

### Covert ops (review finding)
Covert ops cost a careful player wins. Probe (`scripts/probes/bot-options.js`, careful bot with ops on, 300 Season careers,
seeds from 1000): no ops 18%; as built 14%; caught −2 Favour 15%; −2 Favour with Doctor the Wine 4 and Bribe the Armourer 5
Gold 17%; **−2 Favour with costs 2 / 4 / 5 Gold 19%** (chosen: ops now break even for a sound player, and pay for a
player who picks their moments). `ESPIONAGE.caughtFavor` −5 → −2; Steal the Playbook 3 → 2, Doctor the Wine 6 → 4,
Bribe the Armourer 7 → 5 Gold. Chances unchanged.

## 7.10.0: a bolder rebellion (the designer)
- Suspicion: `PLOT.suspicion.perPrisoner` 1 → 2 and `decay` 2 → 1 a month (a single political prisoner now raises it by 1 a
  month instead of lowering it by 1).
- New plot cards (help raises trust and suspicion; refusing counts toward the plot going cold, as for every request):
  A meeting in the cellar (trust +2, suspicion +10, 50% a new contact); A letter in the lining (needs a fighter with gear;
  trust +1, suspicion +8, +4 Gold); A press behind the grain (after the pamphlets; trust +2, suspicion +12, the crowd's
  favour for 8 weeks); The broken-chain salute (fight weeks, the most famous fighter; trust +2, suspicion +15, their
  Renown +3, the crowd for 4 weeks); The guard rota (fight weeks; 60%: trust +2, suspicion +5; else suspicion +20 and the
  fighter −10 Morale).
- A search of the barracks (danger card, Cause or Ready, with the barracks armed by your steel and suspicion 40+): let
  them search (40%: suspicion −10; else the steel is lost and +10); grease the sergeant (`PLOT.searchBribe` 6 Gold,
  suspicion −5); stall them (70%: trust +1; else the steel is lost and +15). Losing the steel unarms the barracks (an
  officer contact still counts as armed); "Steel for the cause" can come again.

## 7.11.0: word in the city, fighters' voices, and fixes (from an independent review; no rule or number changes)
- **Fight-day reminder (`freeFightDay`):** leaves out injured fighters (a wound of weight 1+) and Champions of a lower arena (who would be booed).
- **The cousin in the cells:** the asker is never a Revenant or a mole; the coup and betrayal epilogues name a living asker, mention the woman at the gate when the steward asked, and handle a cousin who died or was the champion.
- **Spared opponents (`run.spared`):** sparing records the last 6 for Word in the city and the coup's epilogue.
- **Voices (`src/voices.js`) and Word in the city (`src/gazette.js`):** last words on an arena death; up to two level-3 backstories a career (no Revenants, one per kind, the fighter must have fought or trained); the prefect's posture in the Whispering Gallery; two or three street headlines in the Ludus and the text port. No dice are rolled: bot careers play exactly as in 7.10.0.

## 7.13.0: class balance and identity (from bloodsport-v7.13.0-classes.patch, the designer's email of 2026-11-25)
- **Class tactic resonances (`CLASS_RESONANCE`):** each class gains a bonus for its own tactic (off while the class slot is
  disabled): Cestus Press +5 Hype; Sagittarius Steady +3% win, +5% injure; Ornitharius Feint +4% win; Retiarius Feint +4% win
  (+8% against an entangled foe); Ash-Hungry Press +8% injure; Blood-Bearer Press: off-hand strike 15% → 20%; Thorn-Blade Feint
  +5% injure; Samnite Guard +5% win.
- **Classes:** Ornitharius +1 Speed with a Bird in quarters (cap +1); Samnite: a successful shield parry gives +8% win next
  round, Shield Bash +10% → +15% win (−20% self-injury); Thorn Storm −2 Power/−2 Speed → −1 Power/−3 Speed.
- **Fighter signatures by weapon group:** Bladed (Sword, Dagger, Axe) Crimson Flourish +12% win, +10% injure; Heavy (Club,
  Flail, Fists) Crushing Blow +1 Power, opponent −2 Speed; Ranged (Bow, Spear, Gun) Deadeye Volley +10% win, +3 Speed.
- **Weapons:** Axe Press +6% win; Sword Guard +5% win; Fists Press +3% win; Flail Press +4% win and +5% win vs Samnite/Sword;
  Dagger +5% win when striking first, Feint +4% win; Gun +4% win in Rounds 1 and 3 (unless Blinded).
- **New matchups:** Ornitharius vs Bow/Gun +5% win; Samnite vs Blood-Bearer/Dagger +5% win; Ash-Hungry vs Samnite +5% injure;
  Thorn-Blade vs Fists +4% win.
- **Odds:** the odds simulation seeds each trial on its own (`deriveSeed(seed, i)`), so pricing an item or a bet compares like
  with like; auto-play uses Feed the Ash in Round 1.

## 7.14.0: balance after the class patch, and the villa
With the 7.13 class patch as sent, 22/24 gates passed: the Grand was won more often per attempt than the Imperial Boss
(32% vs 24%) and the loyalist's edge fell to +5 (rounded; below the 5-point floor). Swept (300 careers each):

| Imperial / Grand Season bonus, betrayal Gold | Imperial vs Grand per attempt | First career | Full Legacy (Heat 1 / 3) | Gates failing |
|---|---|---|---|---|
| 10 / 19, 22 (as patched) | 24 / 32% | 32% | 42% (16 / 14) | climax, loyalist |
| 10 / 21, 22 | 24 / 22% | 25% | 25% (11 / 9) | Full Legacy, Heat 1, decor |
| 10 / 23, 22 | 24 / 13% | 16% | 18% (7 / 2) | five |
| 8 / 20, 22 | 36 / 19% | 28% | 37% (18 / 11) | loyalist (+3) |
| 8 / 21, 22 | 36 / 15% | 24% | 38% (15 / 5) | Heat 3 |
| 8 / 20, Favour 30 → 40 | 36 / 19% | 28% | 37% | loyalist (+4) |
| **8 / 20, betrayal Gold 30** | **36 / 19%** | **28%** | **37% (18 / 11)** | **none (24/24)** |

Chosen: `SHORT.oppPower` [2, 4, 9, 10] → [2, 4, 9, 8], `SHORT.grandPower` 19 → 20, `PLOT.betrayGold` 22 → 30 (the
Emperor's purse for the names, × tier). The villa (bloodsport-v7.14.0-estate.patch) changes no rules: bot careers play the
same with and without it.

## v8.0: Palatina, Core Companions, Fortuna re-tuning, Hades and debt

All numbers live in `src/data.js` (`COMPANIONS`, `FORTUNE_RETUNE`, `HADES`, `FAVOR_DEBT`, `HOUSE_DEBT`) and `src/dialogueTrees.js` (`CORE_COMPANIONS`, `PERSONAL_TRAITS`, `LORE_KEEPSAKES`). Save format version **8** (`migrateV7ToV8`). Existing v7.14 seeds replay identically without using the new actions.

- **Core Companions (`COMPANIONS`):** five signature gladiators — **Unit-non-machine-91 ("Nona", an affectionate barracks truncation of `non-machine`, not Latin *ninth*)** (Human), **Tarek of the Salt-Reach** (Basa), **Varok of Clan Varg** (Orc), **Solace-4** (Android), and **Vaelen of Fallen House Aethelgard** (Elf; starts political, `officer` cell). Up to **2** may be drafted free in **Week 0** before the first week ends (within `allowedClasses` and `allowedWeapons`); remaining companions can be recruited later for Gold (`4 / 6 / 8` Gold, Vaelen `5` Gold via Liaison). Careers with a fighter patron (`veteran`, `defector`, `liberator`) receive one permanent extra bed (`patronBunk: 1`, within the House Prestige fighter limit) so both Week-0 drafts fit alongside the patron's fighter. Core Companions cannot be renamed, retired, poached, mole-flipped, or removed via `freeMe` (`raid` also targets non-companion political prisoners first).
- **Personal Traits (`PERSONAL_TRAITS`):**
  - *Machine-Raised* (Unit-91): +5% win chance in Rounds 2 and 3; +10 Morale while an Android is on the roster; −5 Morale in crowded quarters without a Rock Garden.
  - *Elven-Cursed Mind* (Tarek): +5% win chance in Round 1 (+10% with an Oracle); winning a crushing mismatch gives −5 Morale instead of a lift.
  - *Fourth-Son's Stripes* (Varok): +1 base Power; winning under an Imperial Demand or in the Imperial Coliseum grants +1 extra Favour and +5 Morale; joining the rebellion costs −15 Morale unless reconciled.
  - *Cracked Pacifist Core* (Solace-4): −5% chance to be injured; sparing restores +10 Morale and −15 Stress; executing triggers +1 Power next bout, +20 Stress, −15 Morale.
  - *Traitor's Daughter* (Vaelen): +2 base Speed; +5% win chance and +5% injure chance vs Bosses or during an Imperial Summons; from Tier 3 up without a Whispering Gallery, +1 monthly plot Suspicion while the plot is active.
- **Lore Keepsakes (`LORE_KEEPSAKES`):** furnishing a Core Companion's room with their preferred decor (and without blocking/disliked items) awakens a passive Keepsake (`evaluateKeepsake` single source of truth; `blockingItems` reported accurately per item in the Room Decorator banner; cleared on death/revival and re-checked against the room):
  - *Enclave Stillness* (Unit-91 — Rock Garden, no Fire Brazier or Skull Rack): +8 comfort, −5 Stress/week, +2 XP on Rest meditation, +5% Round-1 win.
  - *Sound of the Tide* (Tarek — Bathhouse + Rock Garden, no Lion Cage; Tarek gets 0 Power and a comfort penalty from Lion Cage): +1 Power, +6 comfort, −10 Stress/week, immune to turning Afeared.
  - *Clan Standard of the Fourth Son* (Varok — Shrine of Mars + War Banner): +6 comfort, +10 starting Crowd Hype, +1 Renown on wins, +1 Influence when hosting the Senate.
  - *Compassion Sub-Routine* (Solace-4 — Bird + Rock Garden or Shrine): +6 comfort, −6 Stress/week, −10 Stress after fights, −5% chance to be injured.
  - *General's Whetstone* (Vaelen — Whetstone Rack + Fire Brazier, no Wine Amphora): +6 comfort, +5% Round-1 win, +5% injure with bladed styles, +1 Rebel Plot Trust once only on first unlock.
- **Interactive Staff & Single-Spy Rule:** speak with **Drillmaster Kaeso** (`staff:trainer`), **Physician Lyra** (`staff:doctor`), and **Galen-VII** (`staff:steward`). Bidirectional single-spy rule: `emperorsSpy` is suppressed whenever a Core Companion is on the roster or a spy/Kaeso is resolved, and Kaeso's `staff_trainer_informer` checks `!run.spyFound && !run.plot.spyFound`. Dismissing Kaeso leaves the Trainer Room without a drillmaster for **4 weeks** (`dismissedUntilWeek`): `trainBlocker` blocks new training assignments, `stewardPlan` assigns Rest, and any pre-assigned trainee falls through to Rest healing and stress relief.
- **Shrine & Temple of Fortuna Re-Tuning (`FORTUNE_RETUNE`):** re-tune a living fighter's class (within unlocked and companion-allowed classes), weapon specialty, Kind trait, Humour, or perk focus (`any`, `brute`, `swift`, `guarded`, `showman`). Cost: **4 Gold** at the starter rooftop Shrine (Lv 0), **2 Gold** at Temple Lv 1, and **1 free re-tune per month** at Temple Lv 2 (**2 Gold** thereafter). Unbinding/respeccing a perk requires a built **Temple of Fortuna** (4 Gold at Lv 1, 2 Gold at Lv 2; available in Ludus drawer, Estate Fortuna inspector, and `play-text.js` `respec`).
- **Temple of Hades & Rite of the Whole Soul (`BUILDINGS.hades`, `HADES`):** unique subterranean building available from House level 1 (12 / 18 Gold at Prestige level 1 / 3). Revives a fallen fighter whole within **4 / 6 weeks** of death for base `(14 + 6 × tier)` Gold (−4 Gold at Lv 2), escalating by **`+50%` Gold per prior Hades revival on the same soul** (`Math.round(base × (1 + 0.5 × hadesReturned))`: `1.0×`, `1.5×`, `2.0×`, …, no hard cap); Lv 1 returns them with a 2-week Concussion and 20 Stress, Lv 2 uninjured with +15 Morale. Vulcan holds Core Companions for **12 / 24 weeks** (base 4 / 12 + 8 / 12 bonus weeks), raising them as hollowed Revenants. A hollowed Core Companion can undergo the **Rite of the Whole Soul** (`restore-revenant`) at the Temple of Hades for **28 Gold** (−4 Gold at Lv 2) and **4 Favour** (must keep >4 Favour): removes brass stitches, restores living Kind, traits, Humour, `political` status, `wasPlotChampion` → `run.plot.champion`, living unbonded `bond` pair, `record`, pre-Vulcan Power (`max(current, fallen)`), and full `dialogue` memory (trust, seen scenes, want chain, keepsake flags), prunes `vulcan_revenant_shock`, and removes the stale record from `run.fallen`.
- **Additional `v7.14` Parity & Villa Fixes:** `ROOF_ORACLE_SLOT` (plus `CRYPT_HADES_SLOT`, `ROOF_TEMPLE_SLOT`, `ROOF_STEWARD_SLOT`) is excluded from `plotsFree`; `Blinded` now disables Sagittarius `Steady` (`First Volley`) resonance and ranged signatures (`Aimed Shot`, `Deadeye Volley`); `Steal the Playbook` (`playbook: true`) is forwarded into `espionageOdds`, `estimateOdds`, `oddsKey`, `betOdds`, `main.js:oddsFor`, and `play-text.js:oddsFor`; `bracketOdds` evaluates the Finalist leg with `earlyRound: false` and the Finalist's own house feud/debt; cascaded Champions quote their highest-ranked title via `TITLE_RANK`; Gazette headlines exclude executed spies and already-raised Revenants; `answerSummons` deaths record `lastWords`; `rename` syncs `partner.bond.name`; and `deserialize` validates `HUMORS[f.humor]`.
- **Favour Debt (`FAVOR_DEBT`):** brokered by Legate Cassian Vane and audited monthly by Censor Numerius Gallo.
  - *Palatine Writ* (once per month, requires **20+ Favour** and >10 Favour): pays `8 + 2 × tier` Gold for **−10 Favour**.
  - *Palatine Loan* (one active at a time, requires **25+ Favour**): advances `12 + 4 × tier` Gold (`×1.25` owed, rounded) with a **−5 Favour** seal fee and a **2-month** term.
  - *Grace period:* loans are skipped at month boundaries until at least **4 weeks** have elapsed since `sinceWeek` (`run.week - sinceWeek < 4`).
  - *Winter tribute priority & auto-settlement:* on the winter collection week, the year-end purse and winter tribute run **before** `favorDebtMonth`, so auto-settlement never drains Gold needed for tribute. Once `monthsElapsed >= termMonths` (2) and `run.gold >= owed`, Censor Gallo collects `owed` automatically (+3 Favour if settled on time).
  - *Routine audits & cap:* if unpaid, costs **−3 Favour/month** in term or **−6 Favour/month** when overdue, **floored at 1 Favour** on routine audits so monthly interest alone cannot execute the player. Overdue audits also add `+2 × tier` Gold arrears (capped at **2.5×** principal) and **+5 Suspicion** while the hidden plot is active. Failing winter tribute while already overdue incurs an extra **−10 Favour**. Repayments require whole Gold amounts.
- **Rival House Debt (`HOUSE_DEBT`):** borrow `10 + 4 × max(topTier, house.tier)` Gold from up to **2** non-feuding rival houses (at most once per house per month). Standard usury is **+20%** (`×1.2`, waived to `×1.0` if the house owes you a life-debt). Same **4-week** grace period (`run.week - sinceWeek >= 4`) before `rivalsCompete` increments `monthsUnpaid`, adds `+2 × tier` Gold monthly interest (capped at **2.5×** principal), and grants the creditor **+1 Glory/month**. Four escalating arena penalty tiers against the creditor's fighters (mirrored in `estimateOdds` and labelled per-stat as `opponent` in `fighterWarnings`):
  - **0 mo (Creditor's Lien):** opponent +3% win.
  - **1 mo (In Arrears):** opponent +1 Power, opponent +5% win, **25% purse garnish** on wins.
  - **2 mo (Defaulting):** opponent +2 Power, opponent +5% win, opponent +5% injure, **50% purse garnish** on wins.
  - **3+ mo (Blood-Debt Foreclosure):** opponent +3 Power, opponent +10% win, opponent +10% injure, **50% purse garnish** on wins, and **forced-kill crowd** on every mercy offer against that house.
  - *Spare forgiveness:* sparing a creditor house's fighter against a `'kill'` crowd when **`monthsUnpaid >= 1`** forgives `min(owed, 5 + 2 × tier)` Gold of debt (a fresh 0-month lien is not forgiven by an ordinary Death-Gate spare).

## 8.0.1: fixes (two rule changes, no number changes)

Each is a fix to a rule that did not work as written; no balance number moved.

- **Skipping a bracket.** Once a fighter has won a round in the top arena's bracket, the bout can no longer be skipped for Gold: fight on, or withdraw. (Before, skipping was a free way out after a won round.)
- **Morale and a fighter who cannot withdraw.** A fighter who is through to a bracket Final and cannot withdraw from it (the Emperor's Gaze is the Final's arena rule, or the rising is set for the Grand Final and they are its champion) is never pushed below the Mutinous line (Morale 20) by a loss of Morale while they wait for that Final. A Mutinous fighter refuses to fight, and with no withdrawing the week could not end. Before the Final nothing changes, and once the Final is under way the lock is over: its own result (a loss, a capitulation) moves Morale as any bout's does. The floor never raises Morale, with one exception: a save from 8.0.0 that already holds such a fighter below the line has them lifted to it on load, so the Final can be fought. Every Morale change by an amount that can reach a fighter mid-bracket goes through one function (`bumpMorale` in `src/run/helpers.js`), including the effects of dialogue choices; the weekly drift and the few direct writes left (listed in `tests/v801-fixes.test.js`) cannot happen while a bracket is open.

## 8.1.0: conversations (PLACEHOLDER numbers, Claude's proposal)

- Everyday topics (ask about the arena, their quarters, their past) offer three replies: a warm close, a blunt close, or a follow-up question (curious) that leads to a second warm or blunt reply. Paths are written `question>reply`; their effects add up.
- Each voice likes one tone and dislikes another (Unit-91: likes blunt, dislikes warm; Basa: curious / blunt; Varok: blunt / curious; Android: warm / blunt; Vaelen: curious / warm; auxiliaries by kind: human warm / blunt, basa curious / blunt, orc blunt / curious, android warm / blunt, elf curious / warm, vampire blunt / warm).
- A liked tone pays the topic's old reward (arena +2 Morale +2 Trust; quarters and past +2 Morale +3 Trust). A neutral warm or blunt reply pays +1 Morale +1 Trust. A neutral question pays nothing by itself. A disliked reply costs 2 Trust; a disliked question costs 1. Nothing here costs Morale.
- The cooldowns are unchanged: each topic pays (or costs) at most once every 4 weeks, and the past only once. The quarters hint is noted on every path.
- Reply buttons hide Morale, Stress, Trust, XP, Renown and the plot's trust and suspicion until the reply is given. Gold, items and other costs still show.
- Staff routine topics (Kaeso: the yard and the drills; Lyra: the wounded; Galen-VII: the files, the tune and the ledger) each gain a follow-up question. The considerate reply pays about the topic's old reward (+4 or +5 Trust, plus the same roster, trainee or medbay effects). The careless reply costs 2 Trust. Asking Galen-VII about your own file earns +1 Trust by itself. The staff cooldowns are unchanged (4 weeks per topic).
- The bots never talk, so the balance gates are unaffected.

## 8.1.1: fixes from the 8.1 review

- A dialogue reply that leads on to a follow-up cannot be applied as a final choice (refused: finish the exchange). Only complete paths (`question>reply`) are applied.
- On a topic's cooldown, `applyDialogueChoice` reports `feel: {}` and `onCooldown: true`, and the reply says nothing changes this month. The reaction line reads only what was actually applied.
- Reply buttons hide these until the reply is given: Morale, Stress, Trust, XP, Renown, the rebels' trust (`plotTrust`), other fighters' feelings (`byCoreId`), and the staff's effects on the roster, trainees and the medbay. Suspicion is shown (it was hidden in 8.1.0).
- No number changes.

## 8.1.2: fixes from the playtests

- The cousin in the cells (7.9) is created with the asker's kind, which is any kind except Revenant. Only when the steward asks (no asker) is his kind random. This changes how the cousin is rolled, so careers that reach the cousin can differ from 8.1.1 from that week on (re-checked with `npm run check`).
- **A companion's request already met is not asked again.** When a Core Companion's next personal request (`CORE_WANTS`) is already met (Vaelen holding three titles when "Become Champion" is next), the hub labels it "(already done)" and its scene has a single reply that settles it (the usual acceptance, then the request is fulfilled at the weekly check). No rule changed: this is the 8.1.1 behaviour with fitting words, and the career bots never talk.
  - *Considered and held back:* settling such a request automatically at the weekly check, so the chain moves on by itself. It moved the balance bots (careful 27% → 32%, loyalist 47% → 41% on the gates' seeds) and failed "The evil road is easier" at +4 (`docs/roadmap-v2.md`, "v8.1.2"). It is a design decision for the designer.
- **Requests fit the house.** A request's words (`label`, `goal`, `ask`, `thanks`, `sulk`) may depend on the career (`coreWantText`). Vaelen's and Tarek's friendship requests only name the other once they are in the house; Vaelen's thanks names the Fire Brazier or the Whetstone Rack, whichever was placed, and thanks a friendship and a clean win differently. The tests that decide whether a request is met are unchanged.

## 8.1.3: the mutiny spiral (designer's pick from the sweep)

A playtest found a spiral: a Mutinous fighter refuses to fight, so can't win their Morale back, so stays Mutinous. In winter, with no tournaments, fame expectation keeps pulling Morale down and there is no fight to answer it. The designer picked these two changes from the sweep (`docs/roadmap-v2.md`, "v8.1.3").

- **Winter:** fame expectation (`MORALE.expectationPerRenown` × Renown, capped at `maxExpectation`) is multiplied by `MORALE.winterExpects` = **0.5** in winter weeks, rounded. Set it to 1 for 8.1.2's rule, or 0 to pause it.
- **One more fight:** with `MORALE.mutinyVolunteer` = **true**, a Mutinous fighter (Morale under 20) will still take one fight: one tournament, seen through to the end of its bracket, or the Emperor's summons. Entering it marks them (`f.mutinyVolunteered`, the week). After that they refuse to fight until their Morale climbs to 20 or more at a weekly drift, which clears the mark. A fighter who turns Mutinous mid-bracket did not volunteer, so they refuse as before (withdrawing is the way out, 8.0.1). Exhibitions still refuse a Mutinous fighter. Set `mutinyVolunteer` to false for 8.1.2's rule.
- The career bots rarely go Mutinous (careful never; reckless about one fighter-week a career), so the bots barely see this. It is for human players.
- **Boss Favour warning (8.1.4, no rule change).** Before a fight with your top arena's Boss, the arena shows your Favour and what a loss leaves (`bossFavorRisk` in `src/explain.js`), counted at the full Boss loss (`bossLossFavor`; a bracket's early rounds cost less), and how many times this Boss has beaten you (lost Boss fights at this tier in `run.history`). Amber when one more loss after this would reach 0; red when this loss would. When it would, the Send button is red ("career at stake") and the page asks first, as for a High death risk (8.1.2). The text client prints the same line. Chosen instead of softening the Favour loss, which failed the gates in every form swept (`docs/roadmap-v2.md`, "v8.1.3").

## 8.1.5: the line after a reply reads the last reply (no rule change)

- `resolveChoicePath` still adds up the effects along a `question>reply` path, and that sum is what `applyDialogueChoice` applies. It also reports the last reply's own effects (`lastEffects`) and the sum of the steps before it (`earlierEffects`).
- `applyDialogueChoice` reports `feel` as the last reply's own effects and `feelBefore` as what the steps before it carried. Both are `{}` on a topic's cooldown, as in 8.1.1.
- `reactionLine(name, feel, { onCooldown, before })` scores `feel` as before (Trust plus half the Morale). When that score is below 0 and `before` scores above 0, the line reads "{name} was glad to be asked, but doesn't much like that." (or "... but won't forget that in a hurry."). In every other case the wording is 8.1.1's.
- The page and the text client both take these from the engine's result (`talkFeeling` in `src/ui/views.js`; the `talk` command in `scripts/play-text.js`). The numbers shown beside the line are the applied effects, for the whole exchange.
- The lower-arena note (`arenaStakes` in `src/explain.js`) prints what a returning Champion costs as a plain number (`-FAVOR.championReturn`, so "costs 3 Favour"). The rule is unchanged.
- 197 lines of text were reworded in the same version. No number, odds or dice call changed (`docs/roadmap-v2.md`, "v8.1.5").

## Unreleased: a career without the Core Companions (a choice, no number changes)

- `setup.noCompanions` = **true** plays a career without the five Core Companions (`companionsOn(run)` in `src/run/helpers.js`). It is only saved when the player switches them off, so other careers' saves and replays are unchanged, and the save format stays 8.
- With it on: `getCompanionPool` is empty, drafting and recruiting a companion are refused, and there is no free-pick reminder at the end of Week 0. The free picks are not replaced with Gold or anything else.
- The Emperor's Challenge (`dailySetup`) always has the companions. "Replay seed" keeps the career's own choice.
- Default: on, every time the New career screen opens.
