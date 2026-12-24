# Roadmap v2 — Fighters You Care About, A World That Pushes Back

**Status (2026-10-27): Phases A, B and C are built, tuned and live. All balance gates pass (`npm run check`).** Rules: `docs/fight-rules.md` ("v2 rules").

v1 (tag `v1.0`, playable at `/v1/`) proved the career loop: weekly jobs, the estate, four tiers and the Grand Tournament. v2 acts on the first full playthrough's feedback (2026-10-26). Each phase ships on its own and is re-tuned with `npm run career` before it goes live.

---

## Playtest feedback → plan

| Feedback | Plan | Phase |
| :--- | :--- | :---: |
| "Slave market" wording; awkward "Orcs are sturdy" tip | Renamed to Market; tip simplified | ✅ done |
| More tutorial and exposition: how you win and fail, what Power is | Intro story, then a guided first month that explains each step as it happens | ✅ A |
| Glossary that unlocks as you encounter things; define Orc, Sagittarius, etc. | **Codex** tab: rules entries unlock on first encounter (free); deeper lore unlocks by defeating that kind/class. Persists across careers. | ✅ A |
| Unclear what decor does | Every decor button says what it does for *this* fighter, or that it does nothing; in B, all decor also feeds Morale | ✅ A → B |
| Wins should give fighters bonuses | **XP and levels:** each level-up offers a choice of 3 perks | ✅ B |
| Fighter Morale and Renown; better rooms → better Morale; fame raises expectations | **Renown** grows with wins; **Morale** = comfort (decor, Quarters, Entertainment) vs expectations (Renown) | ✅ B |
| Pass decor/items between fighters (especially from the dead); own inventory; Armourer | **House inventory:** decor and gear belong to the house and are assigned to fighters; returned on death. **Armourer** building sells/crafts gear; beaten opponents sometimes drop theirs. | ✅ B |
| Fight in lower divisions, several fights at once | **Multi-arena tournament weeks:** one fighter per unlocked arena each tournament week; easy wins in lower arenas earn less and anger the crowd | ✅ C |
| Harder game, enemies too | Opponents gain levels, perks, gear and Titles by tier; named rival champions recur | ✅ C |
| A failure metric other than three losses | **Imperial Favor** meter (0 = executed) plus a **yearly tribute** due each winter | ✅ C |
| Is a balanced fighter ever right? | Today: barely (see below). Give Speed its own job: **evasion** | ✅ B |

---

## Is a balanced fighter ever better? (analysis, 2026-10-26)

Measured with the real engine (`estimateOdds`, 6,000 fights per row) against each Boss, splitting the Trainer's points between Power (+1 each) and Speed (+2 each):

| Split | Tier 2 Boss (5 pts) win / injured | Tier 3 Boss (8 pts) | Tier 4 Boss (13 pts) |
| :--- | :--- | :--- | :--- |
| All Power | 49% / 41% | 56% / 46% | **87%** / 33% |
| 1–2 points Speed | 50% / **36%** | 54% / **35%** | 66–74% / 41% |
| Half and half | 47% / 48% | 48% / 47% | 48% / 47% |
| All Speed | 14% / 77% | 4% / 94% | 3% / 99% |

**What it shows:**
- A little Speed (enough to match the opponent) costs nothing in wins and slightly lowers injuries at Tiers 2–3. That's the only case for a mix.
- Beyond that, **Speed is dead weight.** It only decides who strikes first, and once you reliably do, more adds nothing.
- By Tier 4, all-Power wins outright. Power and Speed do the same job (win rounds); Speed is just the weaker version.

**Fix (Phase B): give each stat its own role.**
- **Power wins rounds.** No change.
- **Speed keeps you alive (new):** *Evasion*. Each point of Speed above the opponent's lowers your chance to be injured by 3% (up to −15%). Being slower gives no penalty beyond striking second.
- Result:
  - all-Power fighters win but bleed injuries, which means Medbay weeks, Death Gate risk and Morale loss
  - all-Speed fighters survive but lose
  - a **balanced fighter wins and stays healthy**
- Perks (Phase B) reinforce this with a few that need both stats ("Duelist: needs Power 10 and Speed 10").

**Success test (simulator):** against at least two of the four Bosses, the best split puts 25–60% of points into Speed. All-Power wins the most rounds but loses noticeably more fighters per career.

---

## Phase A — Clarity: tutorial, Codex, decor ✅ shipped 2026-10-26

### A1. Intro and guided first month
- **New career intro**, 4 short pages, skippable:
  1. You've been pulled into Battleworld and handed a failing Ludus.
  2. **How you win:** climb four arenas and win the Grand Tournament.
  3. **How you lose:** three Imperial Strikes (Boss losses), or no fighters and no Gold. *(Changes to Imperial Favor in Phase C.)*
  4. Power, Speed and the Death Gate in one picture.
- **Guided tutorial:** a step card that explains *what is happening right now*:
  - recruit → set jobs → end the week → fight day and odds → Round 1 (Delta and First Strike)
  - between rounds (the towel) → after the match (rewards and injuries) → Medbay → first level-up of the house → first Boss
- Each step has Next / Skip tutorial, and "Replay tutorial" lives in How to play.
- The fight screen gets its own tutorial callouts, since that's where the most new ideas land.

### A2. Codex (unlockable glossary)
- New **Codex** tab with sections:
  - Basics (always open)
  - Kinds, Kind traits, Classes, Weapons, Injuries
  - Arena rules (Boss debuffs), Buildings
- **Rules entry:** unlocks the first time you see the thing (market, roster, opponent, injury, debuff, building). Free, because players need rules to make decisions.
- **Lore entry:** unlocks when you *defeat* a fighter of that Kind or Class.
- Locked entries show "???" with a hint ("Meet one in the arena").
- Progress shown as "23/41 discovered". New entries are flagged in the tab.
- Persists across careers (`localStorage`), so knowledge carries over.
- Pure module `src/codex.js` + tests.

### A3. Decor clarity
- Each decor button states its effect for *this* fighter ("+Bird: Birds of Prey gets +5% injure chance"), or shows "No decor helps this fighter yet."
- Opponent decor shows the same explanation on hover.

---

## Phase B — Fighters you care about

### B1. XP, levels and perks
- XP per match: win 3, loss 1, Boss ×2; more for beating a stronger opponent.
- Levels at 3 / 8 / 15 / 25 / 40 XP. On level-up, **pick 1 of 3 perks**:
  - stat perks (+1 Power, +2 Speed)
  - survival perks (Thick Skin: −5% injury chance)
  - morale perks
  - combo perks needing both stats (Duelist, Brute, Showman)
- Fighters stay distinct and growing even after the Trainer cap.

### B2. Speed as evasion
- As above, gated by the simulator test.

### B3. Renown and Morale
- **Renown** (fame), per fighter: + per win, more for upsets and Bosses; − for towels and losses to weaker opponents. Renown raises Prestige and Gold earned (Star Power, from the design doc).
- **Morale** (0–100), per fighter, drifts weekly toward **Comfort − Expectations**:
  - Comfort = Quarters level + decor items + Entertainment Room.
  - Expectations grow with Renown: a famous fighter wants a better room.
- Effects:
  - Inspired (80+): +5% win chance.
  - Restless (<40): no training gains.
  - Mutinous (<20): may refuse to fight and could desert.
- Shown as one readable status with the reason ("Restless: wants a better room").

### B4. House inventory, gear and the Armourer
- Decor and gear move to a **house inventory**; assign or unassign freely between weeks. A dead fighter's items return to the inventory.
- **Gear:** 2 slots (weapon, armor). Small, readable effects (+1 Power, −5% injury chance, +1 Speed, a tag such as Spiked: +5% injure).
- **Armourer building** (Prestige level 2):
  - sells a rotating stock monthly
  - level 2 lets you upgrade gear
- Beaten opponents sometimes drop an item ("claim equipment from the defeated foe", design doc Tab 4).

---

## Phase C — A bigger world that pushes back

### C1. Multi-arena tournament weeks
- On tournament week, **every arena you've unlocked** holds a bout at its current stage. Send **at most one fighter per arena**, so several fight the same week, each match played in turn.
- **Fighting below your top tier:**
  - lower Prestige (−50% per tier below)
  - no Renown if your fighter is far stronger
  - Morale −10 ("the crowd jeers")
- Imperial Strikes and Favor losses come only from your **top** tier.
- This gives the whole roster jobs, and it directly counters the one-star strategy the v1 simulator found dominant.

### C2. Tougher opponents
- Opponents by tier get levels, perks, gear and Titles.
- **Named rival champions** recur across the career and remember you.
- Boss rules that punish a lone star (e.g. "Crowd wants blood: −10 Morale if you towel").

### C3. Imperial Favor and tribute (replaces three Strikes)
- **Imperial Favor (0–100, start 50).**
  - Down: Boss losses −20, forfeits −25, easy wins in low arenas −2, towels in the top tier −5.
  - Up: Boss wins +15, upsets +5, spectacle (a win at the Death Gate) +5.
  - **0 = execution.** A warning shows at 25.
- **Yearly tribute** due at the start of winter, rising each year. Unpaid tribute costs Favor.
- House-wide revolt (average Morale < 20 for a month) is a third failure path, introduced last.

### C4. Re-tune
- New bot behaviors (multi-arena, perks, gear).
- Targets:
  - careful bot ≥ reckless bot in career wins, and clearly fewer deaths
  - careful career win rate 20–45% (was 30–45%; lowered after playtest 3, when the new traits took careful play to 23% and the user accepted the harder game)
  - 1–3 fighter deaths per career for reckless play

---

## Order of work
A1 → A2 → A3 (ship) → B2 + B1 (ship, re-tune) → B3 → B4 (ship) → C1 → C3 → C2 (ship, full re-tune).

---

## Design critique of C1 and C3 (before tuning, 2026-10-27)

Arguing against the multi-arena and Favor design to find dominant strategies and degenerate cases:

1. **Rival death spiral (found and fixed).** The first draft brought a victorious Boss back at *its* Power +1, so repeated losses compounded while Favor drained. **Fix:** the rival comes back at the arena's Boss Power +1, never more. Test-first: `a returning rival is the arena's Boss Power +1, never compounding`.
2. **Gear farming (found and fixed).** Conquered arenas keep cycling, and Bosses always dropped gear, so the Dirt Pits Boss was a free armoury. **Fix:** only your top arena's Boss always drops gear; other wins use the normal 35% chance.
3. **Farming lower arenas for XP: kept on purpose.** It's how you raise rookies. It costs buy-ins and injury risk, and crushing mismatches are penalized.
4. **Fame making stars mutiny: kept, with warnings.** The card shows where Morale is heading and why; the tutorial warns at Renown 4; the careful bot copes by placing decor.
5. **Unwinnable early runs: measured, not assumed.** The careful bot reaches Tier 2 74% of the time. Losses are almost all Favor executions in mid tiers, not early wipes.

## Balance snapshot v2 (2026-10-27, `npm run check`, 300 careers)

| Gate | Target | Result |
| :--- | :--- | :--- |
| Careful career win rate | 30–45% | **36%** ✅ |
| Careful ≥ reckless | yes | **36% vs 0%** ✅ |
| Careful deaths ≤ ½ reckless | yes | **0.05 vs 1.64** ✅ |
| Reckless deaths per career | 1–3 | **1.64** ✅ |
| Balanced build best vs ≥ 2 Bosses | yes | **2/4** ✅ (mix best vs all 4; 23–67% Speed) |

How it was tuned (tables from `npm run sweep`):
- **Evasion alone didn't make balanced builds best.** Sweeping 3–6% per point and caps of 15–25% moved one Boss at most, because Power's Delta curve is so steep. **Speed at +3 per training point** (instead of +2), with 4%/point evasion up to 20%, makes a mix best against every Boss.
- **v2 systems made careful play too strong** (67% wins). Raising opponent Power a little (+1/+1/+2/+2 by tier) and Boss losses to −30 Favor brought it down.
- **Further Power increases broke the Speed gate**, since they change the matchups it measures. So the last step used levers that don't touch fights: tribute 15 → 20 Gold per year.

Known gaps:
- **Reckless play never wins** (0%). That fits the design goal (careful beats reckless), but it may feel harsh to a new player who plays aggressively. Watch for this in human playtests.
- **Favor is the only way careers end** for careful players (193 of 193 losses), mostly in Tiers 2–3. Tribute and Boss losses could use clearer warnings in the UI; see next steps.

## Next steps (from the 2026-10-27 workflow notes)

- **Keep `npm run check` green.** Every balance change is swept with `npm run sweep` (`--evasion`, `--favor`, `--fine`) and must pass the gates before it ships.
- **LLM playtester:** a text interface (`scripts/play-text.js`) so a subagent can play a whole career and write human-style feedback on the tutorial, Codex and pacing. Run after each phase.
- **"More fun" passes, after the numbers pass:** e.g. "make tournament weeks more dramatic; don't change the balance numbers."
- **Keep it static:** plain HTML/JS on GitHub Pages, `localStorage` only, versioned saves (career v3; Codex stored separately).
- **Optional flavor:** procedurally generated music that intensifies during fights; art for Codex lore entries.

## Difficulty-curve gates (added 2026-10-27, after LLM playtest #2)

Both LLM playtests found Year 1 the hardest part and the finale easy. Two gates now encode the intended curve (`npm run check`):
- **Gentle start:** the careful bot wins the first Boss at least 55% of the time (now **59%**).
- **Tough finish:** the Grand Tournament is at least 10 points harder than the first Boss (now **+22**).

Values chosen with `npm run sweep -- --curve`: first-Boss Power 7 with no arena rule, and Challengers at +1 opponent Power per 30 Renown from Tier 3 (max +2). Steeper Challenger settings (+1 per 5–20 Renown) cut careful wins to 7–23%. The bot doesn't snowball as hard as a thoughtful player, so the Challenger threshold is aimed at genuinely famous stars.

## Playtest 3 (2026-10-27)
New traits (Underdog, Unbreakable, Bloodlust), a stronger Survivor, Bloodied Victories, kill marks, new decor, gear selling and early tribute.
Opponents get the new traits and perks too, so careful careers dropped from 32% to 23%.
Variant runs: without Underdog 27%, without Bloodlust 21%, Underdog at +1 26%, Underdog only at a 2+ Power gap 27%. So no single change caused the drop.
The user accepted the harder game, and the careful win gate is now 20–45%.
Results: careful 23%, first Boss 55%, Grand +23 points harder, reckless deaths 2.18, and all gates pass.

## Balance snapshot v7.0.0 (2026-11-23)

The v7 numbers were tuned against `career-sim.js 100 --quick --check`, which passes 20/20. The official gate,
`npm run check` (300 careers, full bot odds samples), **fails 3 of 20**. `--quick` changes the result, not only the
speed: its bots estimate odds from fewer samples (50, not 150) and play worse.

| Measure | `100 --quick` | `npm run check` (300) | Gate |
|---|---|---|---|
| First career, careful | 27% | **37%** ❌ | 15–35% |
| Reckless | 6% | 5% | — |
| Full Legacy, Heat 0 / 1 / 3 | 54% / 38% / 34% | 52% / 51% / 35% | 40–60% |
| Heat 1 bites (Heat 0 − Heat 1) | +16 pts | **+1 pt** ❌ | 5+ pts |
| The evil road (loyalist − careful) | +10 pts | **+21 pts** ❌ | 5–20 pts |
| Boss win per attempt T1–T5 | 93 · 69 · 39 · 19 · 33% | 91 · 70 · 39 · 22 · 48% | — |
| Won season | 14.8 fight months | 14.9 | 12–20 |
| Long Road, careful | 28% | 36% | 15–45% |
| Coup (rebel careers) | 10% | 12% | 5–25% |

Every other gate passes in both runs. To do before v7.0.0 ships: sweep the levers behind the three failing gates at
full samples (first-career difficulty, the Heat 1 decree now that Iron Bosses comes first, and the loyalist's edge).

### v7.0.0 after the fix (`npm run check`, 300 careers): 20/20

Swept at full bot strength on the gate seeds (`DECREES.ironBosses.power` is now a tunable):

| Setting | First career | Evil road | Heat 0 / 1 / 3 |
|---|---|---|---|
| patch as sent (purses ×1.7, Iron Bosses first) | 37% | +21 | 52 / 51 / 35% |
| purses ×1.6 | 34% | +14 | — |
| purses ×1.5 | 26% | +11 | — |
| ×1.6, Iron Bosses first (+1 / +2 / +3 Boss Power) | | | 42 / 48, 41, 50 / 24, 19, 21% |
| ×1.6, Harsh Judges first, then Greedy, Iron | | | 42 / 21 / 24% |
| ×1.6, Harsh Judges, Greedy, Hungry Lions | | | — / 21 / 20% |
| ×1.6, Harsh Judges, Lean Fortunes, Greedy | | | — / 21 / 19% |
| **×1.6, Harsh Judges, Lean Fortunes, Hungry Lions** | | | **42 / 21 / 11%** |

Boss Power barely bites: the careful bot trains longer before a Boss, so Iron Bosses at +3 didn't lower its win rate. Favour
(Harsh Judges) and fewer resources (Lean Fortunes) and every opponent stronger (Hungry Lions) do.

Chosen: purses ×1.6 (the v6 value) and Heat order Harsh Judges → Lean Fortunes → Hungry Lions → Greedy Emperor → Iron Bosses.
Full check: first career 34%, reckless 5%, full Legacy 42% (Heat 1 21%, Heat 3 11%), evil road +14, coup 15%, Long Road
36%, a won season 15.5 fight months, Boss win per attempt 91 · 69 · 37 · 22 · 40%. All 20 gates pass.

### v7.1.0 (`npm run check`, 300 careers): 21/21

Temperament decor (Phase 1 of `docs/roadmap-v7.md`). The bots don't place the new pieces, so careers play exactly as in
7.0.0 and every number is unchanged: first career 34%, full Legacy 42% (Heat 1 21%, Heat 3 11%), Boss win per attempt
91 · 69 · 37 · 22 · 40%. New gate: no Temperament piece in more than 55% of winning careful houses (Rock Garden 2%, from
Fortune's cards). A first try that marked the pieces as helping everyone put a Rock Garden in every bot's rooms: that gate
read 100% and full Legacy fell to 39% (every fighter turned Phlegmatic).

### v7.4.0 (`npm run check`, 300 careers): 22/22

7.2 wound affinities, 7.3 unrest, 7.4 moles and covert ops, after two review rounds. First career 24% (was 34%), reckless 3%,
full Legacy 37% (Heat 1 18%, Heat 3 14%), evil road +16, coup 8%, Long Road 32%, a won season 15.3 fight months, Boss win per
attempt 91 · 67 · 38 · 19 · 26%, careful deaths 1.06 a career. Unrest: reckless 1.81 incidents and crises a career, careful 0.
Temperament decor in 14% of winning houses (the careful bot's Rock Gardens for Afeared fighters).

Phase 2 alone passed every gate (first career 28%, full Legacy 43%). Moles cost most of the rest; swept (full Legacy /
Heat 1 / Heat 3, 150 careers): as built 37 / 18 / 19; no moles 44 / 21 / 17; no planted moles 44 / 21 / 17; no flipped
mutineers 37 / 18 / 19; plant 8% 39 / 17 / 19; act 15% 35 / 17 / 17; purses ×1.7 38 / 23 / 18. The designer accepted the
lower win rate (floor 35%). Heat 3 sets: Lean + Lions 19%, Lean + Greedy 23%, Lean + Iron 17%, Lean + Lions at +2 8%,
**Greedy + Lions 14%** (chosen).

### v7.4.1 (`npm run check`, 300 careers): 22/22

Review fixes only. First career 24%, reckless 3%, full Legacy 37% (Heat 1 18%, Heat 3 14%), loyalist 39%, a won season
15.3 fight months, Boss win per attempt 91 · 67 · 38 · 19 · 26%: the same as 7.4.0 within a point.

### v7.6 tooling (review brief Phase 3): the bots use 7.1–7.4 (`npm run check`, 300 careers): 23/23

Bots now build a Liaison, stock and use wound items before Bosses they're favoured in, choose a Temperament piece by need,
hunt moles; a third 'brawler' bot (fights well, no Morale decor, no mole hunting) runs covert ops. A new gate requires
every 7.1–7.4 system to be used by some bot career; the report prints usage by group and win rates with 95% intervals.
No game numbers changed.

| | 7.5.1 bots | taught bots |
|---|---|---|
| First career, careful | 24% | 29% ±5 |
| Full Legacy (Heat 1 / Heat 3) | 37% (18 / 14) | 38% (16 / 8) |
| Evil road | +16 | +9 |
| Coup | 8% | 7% |
| Long Road | 32% | 28% |
| Boss win per attempt | 91 · 67 · 38 · 19 · 26 | 91 · 66 · 36 · 21 · 31 |
| Temperament in winning houses | 14% (Rock Garden) | 45% (Skull Rack) |
| Brawler win rate | — | 25% ±7 |

Usage (share of careers): careful: wound items 20%, Temperament 42%, moles met 27%, investigations 18%; brawler: covert
ops 59%, wound items 30%; reckless: The Chains Break 31%.

**Findings for Phase 4:**
- **Covert ops cost a sound player wins** as priced (full Legacy, same seeds): no ops 38%, Steal the Playbook only 35%, Bribe
  the Armourer only 33%, both 32%. So the careful bot doesn't run them; the brawler does.
- Wound items, Temperament decor and the Liaison make no measurable difference to win rates (within ±8).
- Heat 3 sits on its 8% floor; the next balance change should watch it.
- A first try that gave every star a Wine Amphora put it in 96% of winning houses: the decor gate measures the bot's policy.

### v7.9.0 (review brief Phase 4 and the cousin quest; `npm run check`, 300 careers): 24/24

New gate: the Grand Tournament is won less often per attempt than the Imperial Boss. Changes: the Imperial Boss's Season
bonus 12 → 10 (the Grand stays at 19, chosen from a sweep), the Orc at Power 5, a put-down revolt leaves its fighters
cowed (Morale 30), wound items +3% win, covert ops cheaper with −2 Favour when caught, and the cousin quest.

| | 7.6 taught bots | 7.9.0 |
|---|---|---|
| First career, careful | 29% ±5 | 23% ±5 |
| Full Legacy (Heat 1 / Heat 3) | 38% (16 / 8) | 43% (23 / 13) |
| Evil road | +9 | +19 |
| Coup | 7% | 7% |
| Long Road | 28% | 27% |
| Boss win per attempt | 91 · 66 · 36 · 21 · 31 | 90 · 57 · 37 · 24 · 21 |
| Brawler win rate | 25% ±7 | 21% ±6 |
| Reckless careers with The Chains Break | 31% | 44% (repeats within weeks now rare) |

Notes: first careers are 6 points below the 7.6 measurement (the designer's comfort range was 1–4); the full Legacy and
Heat groups gained. The climax gate passes by 3 points (Imperial 24%, Grand 21%). A first try with the Grand at 21 failed
the full-Legacy (34%) and Heat 1 (14%) gates.

### v7.10.0 (a bolder rebellion; `npm run check`, 300 careers): 24/24

Five new rebel requests that draw suspicion, a barracks search, suspicion that builds (`perPrisoner` 2, `decay` 1). The
rest of 7.10 (endings, the prefect, replies, the tutorial) is words only.

| | 7.9.0 | 7.10.0 |
|---|---|---|
| First career, careful | 23% | 23% |
| Full Legacy (Heat 1 / Heat 3) | 43% (23 / 13) | 42% (23 / 13) |
| Rebel careers: coup / martyr / treason | 7% / 3% / 0% | 10% / 1% / 1% |
| Evil road (loyalist over careful) | +19 | +9 |
| Loyalist careers ending in treason | — | 3% |
| Boss win per attempt | 90 · 57 · 37 · 24 · 21 | 90 · 57 · 37 · 25 · 21 |

### v7.14.0 (the class patch, the villa, and a retune; `npm run check`, 300 careers): 24/24

First career 28% ±5, reckless 4%, brawler 25%, full Legacy 37% (Heat 1 18%, Heat 3 11%), Long Road 25%, rebel careers: coup
8%, treason 2%; loyalist +6 over careful. Boss win per attempt 89 · 59 · 35 · 36 · 19. The sweep that chose the numbers is in
`docs/fight-rules.md` "7.14.0".

### v8.0.0 (Palatina, Core Companions, dialogue trees, staff, Hades and debt)

Built by the designer (bloodsport-v8.0.0-narrative.patch) with its design spec in `docs/design-v8.md`. The designer ran the
balance gates (`npm run check`) on their own machine and reported that they pass; the patch's handoff quoted a `--quick` run
of 23/24 with careful at 23% (300 careers). Tests: 851 pass. The 24 gates themselves are unchanged; `checks.js` adds a v8
system-usage report.

Confirmed in the cloud session too (`npm run check`, 300 careers, on the released 8.0.0): **24/24**. First career 27%, full
Legacy 44% (Heat 1 29%, Heat 3 13%), Long Road 25%, loyalist +19 over careful, rebel careers: coup 13%, martyr 7%, treason
2%. Boss win per attempt 89 · 62 · 33 · 40 · 15.


### v8.0.1 (fixes, the guide to the first Boss, dialogue polish)

No change in 8.0.1 moves a dice roll. Lockstep against 8.0.0: 42 seeds in each of eight groups (careful, reckless, rebel, loyalist, brawler, long, legacy, heat3; heat1 was not traced), 336 careers, every RNG stream's state and the numeric game state compared week by week: none diverged.

`npm run check` (300 careers), same machine, Node 24:
- 8.0.0: 24/24. First career 27%, Full Legacy 44%, Long Road 25%, loyalist margin +19, brawler 27%.
- 8.0.1: 24/24. The whole report is identical to 8.0.0's, line for line.

No balance number was changed. The two 8.0.1 rule changes (no skipping a bracket after a won round; the Morale floor
for a fighter who cannot withdraw from a Final) are in `docs/fight-rules.md`, "8.0.1"; neither changed a bot career in
these runs.

**Held back: the chalk mark.** In 8.0.0, after "Scrub it off" the chalk-mark card is never dealt again, so the plot
stays in its first stage for the whole career and the second refusal that should end it ("cold") cannot happen. The
one-line fix (deal the card again while the plot is in `mark` and refusals are under `PLOT.refusalsToCold`) was built
and measured for 8.0.1, then left out because it fails one gate. Every bot that scrubs the mark is affected: careful
and the bots built on it (long, legacy, the Heat runs, brawler).
- `npm run check` with the fix: 23/24. Fails "The evil road is easier" at +21 (the limit is 20; 8.0.0 gives +19): the loyalist is unchanged at 47%, so the careful bot wins about 2 points less on those 150 seeds. First career 27%, Full Legacy 39%, Long Road 26%, brawler 30%.
- Quick run with the fix: `career-sim 200 --quick --check` gives 24/24 (8.0.0 gives 23/24 there, failing "No dominant relic" at +20). First career 26% against 21%, Long Road 26% against 20%, loyalist margin +16 against +20.
- Lockstep with the fix: all 210 careers of the careful-based groups (careful, brawler, long, legacy, heat3) first diverge in the week the card returns; the 126 reckless, rebel and loyalist careers do not diverge.

It needs a version of its own, with a decision on the gate.
Confirmed in the cloud session (`npm run check`, 300 careers, on the released 8.0.1): **24/24**, and the gate report is
identical to 8.0.0's line for line. Bot careers are identical to 8.0.0's too.


### v8.1.0 (conversations)

Dialogue only: everyday and staff topics become short exchanges, feelings are hidden until a reply is given, and the
wording is reworked. The career bots never talk, so no dice roll moves. The bot fingerprint (12 Season careers, the
loyalist, the speed split and tactics sims) hashes identically on 8.0.1 and 8.1.0.

`npm run check` (300 careers), in the cloud session: **24/24**. Apart from the progress lines, the report is identical
to 8.0.1's line for line: first career 27%, Full Legacy 44%, Long Road 25%, Boss win per attempt 89 · 62 · 33 · 40 · 15.
The new dialogue numbers (tone tastes, rewards and costs) are in `docs/fight-rules.md`, "8.1.0".


### v8.1.1 (fixes from the 8.1 review and playtest)

No number changes. The bot fingerprint hashes identically to 8.1.0. `npm run check` (300 careers, cloud session): **24/24**,
and the report is identical to 8.1.0's line for line.


### v8.1.3 (the mutiny spiral)

**Rule change (designer's pick):** fame expects half as much in winter (`MORALE.winterExpects` 0.5) and a Mutinous
fighter takes one more fight before refusing (`MORALE.mutinyVolunteer`). Sweep on the gates' own seeds (`levsweep`,
300 careers a Season group, 150 Long Road), win rates careful / loyalist / reckless / brawler / Long Road: 8.1.2
27 / 47 / 5 / 27 / 25; winter half 31 / 49 / 5 / 30 / 25; winter paused 31 / 45 / 6 / 28 / 27; volunteer only
27 / 47 / 5 / 27 / 25; **winter half + volunteer 31 / 49 / 5 / 30 / 25**; paused + volunteer 31 / 45 / 7 / 28 / 27. The
bots rarely go Mutinous (careful never, reckless about 0.9 fighter-weeks a career), so the win rates move mostly through
winter Morale; the volunteered fight is for human players.

`npm run check` (300 careers, cloud session): **24/24**. Changes from 8.1.2: First career 27% → **31%**, Full Legacy
44% → 43%, careful over reckless +22 → +26, Grand vs first Boss +74 → +71, climax +25 → +23, **evil road +19 → +20 (at
the limit)**, coup 13% → 17%, season 15.53 → 15.38 fight months, unrest separation 63× → 50×, Heat 1 +15 → +17. The
rest are unchanged. The evil-road gate now has no headroom: a later change that helps the loyalist more than careful
needs a sweep first.

**Favour for repeat Boss losses (sweep, not shipped):** scaling the Favour lost on the 2nd and later loss to the same
Boss (`FAVOR.bossRepeat`, on 8.1.2): 0.9 → careful 33%, loyalist 53% (gap +20), Long Road 31%; 0.85 → 35% / 58% (+23,
fails); 0.75 → 41% / 63% (fails First career and the evil road); 0.5 → 66% / 73%; 0.25 → 82% / 85%. A flat discount is
too strong. Gentler variants, on 8.1.3's rules (careful / loyalist / gap / Long Road; 8.1.3 itself 31 / 49 / +20 / 25):
¾ from the 3rd loss 35 / 56 / +21 / 33 (fails the evil road); ½ from the 3rd loss 42 / 63 / +21 / 40 (fails First
career and the evil road); a Favour floor for repeat Boss losses: floor 10
68 / 79 / +11 / 39, floor 15 75 / 85 / +10 / 47, floor 20 82 / 88 / +6 / 49 (all fail First career badly: a floor makes
retrying a Boss nearly free, and the bots retry 9–10 times a career instead of 6). No Favour number changed. Instead,
8.1.4 shows the risk: the Boss arena says what a loss does to Favour, and a fight that could end the career asks first.
Display only: the bot fingerprint hashes identically with and without it (`aaf24542c28dfbd8`), so the gates are 8.1.3's.

### v8.1.2 (fixes and polish from the playtests)

No number changes. The bot fingerprint hashes identically to 8.1.1 (`18388cd4949e45fa`). `npm run check` (300 careers,
cloud session): **24/24**, and the report is identical to 8.1.1's line for line.

**Held back: settling a companion's met request automatically.** When a companion's next request was already met, the
first 8.1.2 build settled it at the weekly check (thanks, the usual reward, and the chain moving on). Bots draft
companions, so it moved them: `npm run check` gave **23/24**, failing "The evil road is easier" at **+4** (limit 5–20;
8.1.1 gives +19). First career 32%, Full Legacy 38%, Long Road 27%. Measured on the gates' own seeds (`sweep --groups
careful,loyalist`, 300 careers): with it, careful 32% ±5 and loyalist 41% ±8; without it, careful 27% ±5 and loyalist
47% ±8. 8.1.2 ships without it: the hub marks such a request "(already done)" and one reply settles it, which the
bots never use. Whether the chain should move on by itself is the designer's call.

### v8.1.5 (a wording pass and the line after a reply)

No rule or number changed. On applying the patch, `npm run check` (300 careers, cloud session) gave **24/24**, the report
identical to 8.1.3's line for line. Before that, the patch's author traced the bots
against 8.1.4 on the same seeds, comparing every dice stream and the numeric state week by week (42 seeds in each of
careful, reckless, rebel, loyalist, brawler, the Long Road, full Legacy, Heat 1 and Heat 3): 378 bot careers on 8.1.4's seeds play out the same on 8.1.5, with every dice stream, draw count and number equal week by week; the saves differ only in their text.
The bots never talk, so the conversation change is covered by `tests/v815-reaction.test.js`, not by the gates.

**Not reworded** (60 of the 8.1.0 review's 257 "wrong" and "awkward" lines; the other 197 are reworded):
- 2 are fixed in code in this version and not by new words: the line after a reply, and the returning Champion's
  "costs -3 Favour".
- 10 have no rewrite, because they need a decision or a rule in the code. One is the ruling on whether fighters say
  "Boss".
- 3 wait on the ruling about whether fighters blame Vane for the Emperor's summons. (A third ruling, whether Galen-VII
  uses contractions, is not tied to single lines.)
- 10 are in the requests that 8.1.2 reworked, and 4 more were already fixed or rewritten in 8.1.2.
- 9 are canonical lore in the Codex (mirrored in `docs/design-v8.md`) or rest on a reading of the lore.
- 4 are quoted by a test (`tests/v53.test.js`, `tests/v710-rising.test.js`, `tests/v800-narrative.test.js`), so the
  test would have to change with them.
- 3 were held back by a second read before release: the rewrite did not fit every place the line is used.
- 13 need a condition in the code, a check against the card or scene that leads to them, or the designer's judgement.
- 1 was dropped in review and 1 is no longer in the file.
The review's 213 polish notes are not applied.

### Unreleased: a career without the Core Companions

A choice on the New career screen (`setup.noCompanions`); no number changed. `npm run check` (300 careers, cloud
session): **24/24**, with the headline rates the same as 8.1.3's (first career 31%, full Legacy 43%, Long Road 25%, evil road +20).
The gates play with companions. Without them, on the gates' own seeds (300 careful Seasons): careful wins **23% ±5**
(68 of 300) against 31% ±5 with them. That is harder, but inside the 15–35% range the first-career gate allows.
Reckless wins 3.5% (7 of 200) against 5%. Nothing replaces the two free fighters; the designer asked for a
Gold gift to be tested. Extra starting Gold on the same 300 seeds (a Season starts with 32): +0 **23%** (68 wins), +6
**20%** (61), +12 **24%** (73), +20 **25%** (76), each ±5. Gold is not the lever: even +20 is within the noise of none.
For comparison, 7.14.0 (before companions) gave 28% ±5 on its own rules.
