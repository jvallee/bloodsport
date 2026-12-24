# Blood and Circus version notes

What changed from version to version, newest first. Each frozen version can still be played at its own address. Rules and exact numbers are in `docs/fight-rules.md`; the reasons behind playtest changes are in `docs/playtest-N-changes.md`.

## Unreleased

- **Play without the Core Companions.** The New career screen has a new choice, on unless you untick it. With it off, the five Core Companions never appear in the Market, the steward doesn't remind you about free picks, and you build your house from ordinary recruits only. Nothing else changes, and the Emperor's Challenge always has them, so everyone plays the same career.

## 8.1.5 (2026-12-07): a wording pass, and the line after a reply fits what was said

Built on 8.1.4. Saves load as they are (the save format stays **8**). No rules, numbers or dice change: 378 bot careers on 8.1.4's seeds play out the same on 8.1.5, with every dice stream, draw count and number equal week by week; the saves differ only in their text.

- **The line after a reply fits what was said.** After a question and then a reply, the line that says how the reply landed was worked out from the whole exchange. Vaelen could answer "How generous. You would make a fine steward." and then "seem to appreciate that", because she had liked being asked. The line now reads the last reply on its own, so the same spoken line always gets the same verdict. When the question went down well and the reply did not, it says both: "Vaelen was glad to be asked, but doesn't much like that." The Morale and Trust shown beside it are still for the whole exchange, and what is applied is unchanged. The text client prints the same line.
- **A wording pass.** 197 lines flagged in the 8.1.0 review are reworded where they were wrong for the moment or awkward to read: 126 in conversations, 19 in the fighters' voices and backstories, 11 in the dialogue-box scenes, 9 in the steward's tasks and requests, 8 on the rising's cards, 8 in the Codex, 7 in the tutorial, and 9 across the Gazette, events, hints and fight narration. They are first drafts for the designer to keep or replace, like the lines they stand in for.
- **Facts put right along the way.** The Codex had the Blood-Bearer's second blade the wrong way round (it comes when you win an exchange against one), and said only your top arena affects Favour (lower arenas can cost Favour too). The tutorial said Fortune could be spun "up to three times"; there is no limit, and the price rises the first three times (3, 6, then 10 Gold) and stays there. It now also says the lightest wounds mend with rest. The Codex's list of signature moves has no dashes left in it.
- **A returning Champion "costs 3 Favour", not "-3".** The note under a lower arena said a Champion fighting there again "costs -3 Favour". It now says 3, as the fighter's own warning already did. The rule is unchanged.
- **End week asks at once in Week 0.** With free companions still waiting, pressing End week (or Space, its shortcut) did nothing you could see until the next click. The question now appears straight away. The fault came in with 8.0.1.
- **Left alone for the designer.** 60 lines from the same review are not reworded; 2 of them are fixed in the code instead, which leaves 58 still open: those waiting on a ruling (whether fighters say "Boss", whether Galen-VII uses contractions, whether fighters blame Vane for the Emperor's summons), canonical lore in the Codex, lines a test quotes, and lines that need a rule in the code and not new words. The review's 213 smaller polish notes are not applied either.

## 8.1.4 (2026-12-07): a warning before a Boss costs you the career

Built on 8.1.3. Saves load as they are (the save format stays **8**). No numbers or dice change, so the balance run is 8.1.3's (24/24).

- **You see a Boss coming for your Favour.** Before a fight with your top arena's Boss, the arena says how much Favour you have and what a loss would leave, and how many times this Boss has beaten you. It turns amber when one more loss after this one would end the career, and red when this one would. Sending a fighter into a fight that could end the career turns the Send button red and asks first. No numbers change.

## 8.1.3 (2026-12-05): a way out of a mutiny

Built on 8.1.2. Saves load as they are (the save format stays **8**). This is a balance change, chosen by the designer from a sweep; the balance run passes all 24 gates.

- **A way out of a mutiny.** A Mutinous fighter now takes one more fight to earn back their pride (one tournament, or the Emperor's summons), then refuses until their Morale climbs. A win can lift them out. In winter, when there are no tournaments, fame expects half as much, so Morale no longer sinks all winter with nothing you can do about it. This is a balance change; the numbers are in the rules doc.

## 8.1.2 (2026-12-05): fixes and polish from the playtests

Built on 8.1.1. Saves load as they are (the save format stays **8**). No balance numbers change: the balance run passes all 24 gates with the same report as 8.1.1.

- **The cousin in the cells is family now.** He is the same kind as the fighter who asks for him. A human's cousin used to come out of the cells as an Android with an Android's past. Once you've bought him out, the plea "There isn't much time" no longer plays afterwards.
- **A tidier start on a phone.** The steward's tutorial step is two lines on a phone, with "More" to read the rest and the step list. In a fight, the tutorial tip now sits below the tactics, so the story leads straight into your choices.
- **Drafting says what happened.** Drafting or recruiting a fighter shows a short note ("Varok joins the house · 1 free pick left") and brings the companion list back into view. The tutorial step then counts the picks you have left.
- **Fewer surprise deaths.** When the odds give a fighter a High chance of dying, their Send button turns red, says "risky", and asks before sending them. When a new arena opens, the log says how strong its fighters and Boss are next to your best fighter. If the gap is big, the steward tells you to train first.
- **Phone top bar:** Gold, Prestige, Favour and Tribute now have small captions under their numbers.
- **A shorter Week 0 Market.** Each Core Companion's story and keepsake fold away under "Chronicle & Keepsake", and one button drafts them as they are, with the other classes under "Or draft as another class". The Apothecary, Decor merchant and temples start folded until you have a fighter. On a phone the Market is now about half as long.
- **Fight numbers agree with each other.** In a fight, the Speed badge now shows this round's Speed (tactics, items, injuries and the rest), so it matches the round's sums. Before Round 1 the Power Delta gauge shows the real Power gap instead of 0. The round's chance is labelled with its round ("Round 3 chance"), and a close loss is described as close rounds, with the odds, instead of "an even fight".
- **Personal requests fit what happened.** Vaelen thanks you for the Fire Brazier when that's what you placed, not a whetstone. She and Tarek only talk about each other once both are in the house; until then they ask for something they can actually get. A companion is no longer asked to do something they've already done (a three-time Champion asked to become Champion): the request is marked "(already done)", and one reply settles it with the usual thanks and reward.
- **Fight narration fits the fight.** A quiet round no longer calls the fighters "still whole" when one is wounded or Poisoned. A blow is described with the weapon in hand, so a War Maul is a maul and not an arrow's "shaft".
- **The coup's ending** says "whom you once spared" only about a fighter you spared on an earlier day. Someone spared that same day is remembered as spared "only hours before".
- **Text client:** gear can be equipped or sold by its name (`equip f3 warMaul`), which doesn't shift as the storeroom numbers do. Talk topics are listed by name, one a line, with new scenes marked "(new)". A scene title no longer repeats the speaker's name ("Duma: Duma: Their Past"). Help gives the right Codex key (`codex basics:favor`) and names the Whispering Gallery among the rooms you can build.
- **Text client:** the career's ending scene now plays (the coup, the Grand victory, the execution, and the rest), as it does on the page. The header no longer promises tournaments after the career has ended.

## 8.1.1 (2026-12-05): fixes from the 8.1 review and playtest

Built on 8.1.0. Saves load as they are (the save format stays **8**). No dice roll changes: the balance run passes all 24 gates with the same report as 8.1.0.

- **The reaction after a reply is honest.** When a topic has already changed something this month, the reply now says "has heard this from you recently. Nothing changes this month." Before, it described a feeling that hadn't counted, which also let you test every reply for free.
- **Suspicion shows on reply buttons again.** It's a risk to the house, not a feeling, so you see it before you choose, as in 8.0. How people feel (their Morale, Stress and Trust, and a staff member's effect on the roster) stays hidden until you speak.
- **Talk window tidied** (from a playtest): the window stays put near the top instead of jumping as the exchange grows. The greeting's "Ask about…" replies are no longer repeated as topic chips above them. Topics you've already talked over this month say so ("talked this month", or "already told you" for their past). "Continue speaking" is now "Talk about something else".
- **Desktop Ludus:** the roster and bout columns leave room at the end, so the End-week dock no longer covers their last buttons.
- **Fixes:** a question can no longer be taken as your final word in a conversation (only replays could do it, and it could spend the once-only reward for asking about someone's past). Fighting in an arena that isn't open, or capitulating mid-round, is now refused politely instead of opening the bug-report box.

## 8.1.0 (2026-11-28): conversations

Built on 8.0.1. Saves from 8.0.1 load as they are (the save format stays **8**).

- **Nothing in this version changes a dice roll.** The career bots never talk, so they play 8.1.0 exactly as they played 8.0.1, and the balance run passes all 24 gates (`docs/roadmap-v2.md`, "v8.1.0").
- **Talking to people is now a conversation.** On the everyday topics (the arena, their quarters, their past) you can wrap it up warmly, wrap it up bluntly, or ask a follow-up question. They answer, and then you reply again. You can start these from their greeting too.
- **You no longer see how someone will take a reply before you give it.** Reply buttons still show costs such as Gold, but not Morale, Stress or Trust. Each fighter has their own taste: some like plain speaking, some like being asked, some like warmth. Once you've spoken they react in their own words, and a line under their reply says how it landed and what it changed. A reply they dislike costs a little Trust, never Morale. As before, each topic only changes anything once a month (their past only once).
- **The conversation reads like one.** Their lines sit on the left, yours on the right, and the narration in between, so you can scroll back through the exchange.
- **House staff talk back too.** Kaeso, Lyra and Galen-VII each have a follow-up question on their routine topics. A considerate reply earns their Trust; a careless one costs it.
- **Wording pass.** Replies that used to end with someone nodding and walking back to the yard now say something. Lines that called a named fighter "they" have been reworded to need no pronoun. The few silent exits that mean something, like the turn away after you hand names to the palace, are unchanged.
- **Text client:** a reply that asks a question shows their answer and the next replies. You then answer with `question>reply` (for example `talk orc ask_arena ask_draw>beat_them`). The result says how it landed.

## 8.0.1 (2026-11-27): fixes, a guide to your first Boss, and dialogue polish

Built on 8.0.0. Saves from 8.0.0 load as they are (the save format stays **8**).

- **Nothing in this version changes a dice roll.** Bot careers played from the same seeds on 8.0.0 and on 8.0.1 stay in step week by week, and the balance run gives the same numbers as 8.0.0, with all 24 gates passing (`docs/roadmap-v2.md`, "v8.0.1").
- **Fixes:**
  - Market: after Week 0, Core Companions you did not draft switch to paid **Recruit Companion** buttons, even if you drafted fewer than two. (They stayed on greyed-out free-draft buttons.)
  - Recruiting a Core Companion with an option that does not exist no longer takes your Gold.
  - Made-up item, decor, policy, covert-op, building, plot and tactic names are refused cleanly. (One of them turned Gold into "NaN" in the text client.)
  - A bracket can no longer be skipped for Gold once you have won a round in it: fight on, or withdraw.
  - No talking to a fighter in the middle of a match, or after the career has ended.
  - **A fighter who cannot withdraw from a Final can no longer be made Mutinous while they wait for it.** Under the Emperor's Gaze, or with the rising set for the Grand Final, a loss of Morale (an ally's death, an execution, a harsh word) stops at the Mutinous line for that fighter, so the Final can always be fought. Before the Final nothing changes: Morale falls as it did, and you can withdraw. The Final's own result costs what it always did. A save from 8.0.0 that is already stuck this way is put right when it loads.
  - The mole's theft of two Gold no longer depends on the wording of its clue.
  - Fight-day Power counts covert ops (Doctored wine and the rest). (For an Overtrained fighter the Power shown can still differ from the fight's; that is older than this version and still open.)
  - A demand names its sender and keeps it for the month: the Palatine in the first three arenas, the Emperor from the Imperial Coliseum on (the banner, the text client and the house log).
  - Text client: rooms built there stock the Armourer and the Liaison as on the page; Core Companions are listed in the Market and can be recruited (`recruit-companion`); fight-day Power and whole-tournament odds match the page; ending the week warns about overtraining and about fighters who could still fight (`--force` to go on); `help` lists both.
- **Tutorial: guided to your first Boss.**
  - Before Week 0 closes with a free Core Companion draft unused and a bed to spare, the steward asks whether you meant it. The text client notes it.
  - Galen-VII's guide runs on past the first month to the first Boss, with the stakes in numbers: Boss prep, then Boss day. It ends when that Boss is won, lost or forfeited.
  - While the guide runs, an event card, a Fortune hand or a level-up becomes the step on show, because the week waits until it is settled. For a verdict on a beaten opponent the bar says what to settle first.
  - The bar shows a step counter and a checklist.
  - On the Long Road the steward no longer says "Your first fight is done" a second time after Tournament 2.
  - On the page, at most one steward tip a week. The tutorial glow lights one button per card. "Skip tutorial" now also skips steps added in later versions.
- **Dialogue (first drafts, marked PLACEHOLDER; listed in `docs/text-to-rewrite.md`, section 24):**
  - Two lore slips fixed: Varok's brothers (land, legion, priesthood), and Vaelen's line no longer gives the Palatine Engine a part in the Revolution.
  - Androids no longer talk like film robots (four last words, two replies). Two voiced exclamation marks and four em dashes are gone.
  - Auxiliaries speak for their kind: a greeting, a reading of the arena, their past, a first-fight line and a tournament-result line each for humans, Basa, Orcs, androids, Elves and vampires. What they say of their past keeps to each kind's existing backstory.
  - Each Core Companion has two more greetings: one for low spirits, one for earned trust.
  - The stock "nods and returns to the yard" gives way to a direction for each scene.
  - Three lines corrected against the rules: the steward's ledger no longer recites "/100"; Varok no longer warns of a feud after a kill the crowd asked for (the rules start none); and the thumb-up line only says the stands wanted blood when they did.
- **Known, and left for a later version:** scrub the chalk mark off once and it never comes back, so the hidden plot stalls there (as in 8.0.0). The fix changes how careers play out and failed one balance gate, so it waits for a version of its own.

## 8.0.0 (2026-11-25): Palatina, Core Companions, branching dialogue, interactive staff, Hades and debt

Built on top of version 7.14.0:
- **Palatina and the Astral Principate:** replaces the old Battleworld and portal premise across the opening deed, Codex, Word in the City, fighters' voices, and endings. Three centuries ago, the Roman usurper Marcus Silbannacus was brought from Earth by the Palatine Engine buried beneath Palatina; the machine granted him near-immortality alone, and he allied with the world's indentured Humans and indigenous coastal Basa to overthrow the ruling Elven High Houses. **Elves are long-lived** (commonly three centuries or more, so elders still remember the spires before the Revolution), Orcs were subjugated and bio-engineered early in the Principate's starward expansion, and Androids are captured citizens of the Free Android Coalition in a frontier war the Empire is steadily winning.
- **Three-tier Imperial Authority:** **Legate Cassian Vane** (the Emperor's Right Hand) delivers the opening deed, oversees Tiers 1–3 spectacle demands and low-Favour warnings, and brokers emergency Favour Debt advances; **Censor Numerius Gallo** weighs winter tribute and audits loans; **Emperor Silbannacus** presides in person over the Imperial Coliseum and the Grand Tournament.
- **Five Core Companions and Lore Keepsakes:** draft up to two signature gladiators free in Week 0 before your first week ends — **Unit-non-machine-91 ("Nona")**, **Tarek of the Salt-Reach**, **Varok of Clan Varg**, **Solace-4**, and **Vaelen of Fallen House Aethelgard** — and recruit the rest later for Gold. On careers whose patron sends a starting fighter (The Old Veteran, A Defector, or The Liberator), your quarters gain one permanent extra bed (within your House Prestige fighter limit) so both starting companions still fit. Each companion brings a personal trait, a multi-step personal request chain, branching milestone, friendship, and idle conversations (with topic cooldowns and Codex lore-gated replies), and a hidden **Lore Keepsake** awakened by furnishing their room thoughtfully while avoiding pieces they dislike.
- **Interactive Estate Staff and the single-spy informer thread:** speak directly with **Drillmaster Kaeso** in the Trainer Room, **Physician Lyra** in the Medbay, and **Galen-VII** in his **Steward's Quarters** on the villa roof. When the palace looks into your house, Kaeso's informer confrontation lets you turn, silence, or dismiss him (dismissing him leaves the training yard without a drillmaster for four weeks, pausing weekly training until a replacement arrives). Once Kaeso's informer thread is resolved, the separate random roster-spy event will not fire a second time.
- **Shrine and Temple of Fortuna re-tuning:** reshape a living fighter's class, weapon specialty, Kind trait, Humour, or perk focus from the starter rooftop Shrine (4 Gold), Temple level 1 (2 Gold), or Temple level 2 (one free re-tune each month, 2 Gold thereafter). Unbinding and choosing a new perk requires a built Temple of Fortuna.
- **Temple of Hades and the Rite of the Whole Soul:** buildable from House level 1 in the subterranean crypt sanctum to revive fallen fighters whole within 4–6 weeks of death (keeping their voice, friendships, and story); each subsequent Hades revival of the same soul costs **+50% more Gold**, with no hard cap. The Unnatural Temple of Vulcan holds Core Companions for 12 or 24 weeks, raising them as hollowed Revenants; a hollowed Core Companion can later undergo the **Rite of the Whole Soul** at the Temple of Hades (28 Gold, or 24 Gold at level 2, plus 4 Favour) to shed Vulcan's brass stitches and return whole with their pre-Vulcan Power, rebellion allegiance, active bond, fight record, and full conversation memory, trust, and request progress restored.
- **Favour Debt and Rival House Debt:**
  - *Favour Debt:* sell a monthly Writ of Favour to Legate Vane (20+ Favour) or take a two-month Palatine Loan (25+ Favour). Both Palatine and Rival House loans include a four-week grace period before their first monthly audit or arrears step. On the winter collection week, the year-end purse and winter tribute are settled **before** any automatic loan repayment, so Censor Gallo never drains the Gold set aside for tribute. Routine monthly interest audits are floored at 1 Favour so interest alone will not execute your house, and overdue arrears are capped at 2.5× the principal.
  - *Rival House Debt:* borrow from up to two non-feuding rival houses (+20% usury, waived if they owe you a life-debt). Unpaid house loans escalate across four tiers against that house's fighters — from opponent +3% win chance on a fresh lien up to opponent +3 Power, +10% win chance, +10% chance to injure, **25% to 50% purse garnishment** on wins, and a **forced-kill crowd** on every mercy verdict at 3+ months unpaid — all shown in pre-fight odds and warnings. Sparing a creditor house's fighter against a bloodthirsty crowd forgives part of the debt once the loan is at least **one month unpaid**.
- **Villa, combat, and odds polish:** the legacy Roof Observatory no longer consumes one of the 21 floor plots; mobile villa strips keep their horizontal scroll position, switch inspector selection cleanly across floors, and use larger invisible touch pads inside the 3/4 room decorator; duplicate Trainer Rooms and Medbays show per-room occupants (and display the Shrouded Stranger only once); Blinded now disables the Sagittarius Steady bonus and ranged signature moves; pre-fight, bracket Finalist, betting, and text-client odds accurately include Steal the Playbook and per-opponent house feuds/debts; fighter cards show Hunter's Bow and Lion Pelt win-chance bonuses, dim Disarmed class chips, and hide disabled Ornitharius Bird Speed; cascaded Champions quote their highest title in last words; Word in the City skips mourning executed spies and raised Revenants; Imperial summons deaths record last words; renaming a fighter updates their bondmate's card; and the Estate Shrine/Temple inspector and text client both support perk unbinding.
- **Saves and compatibility:** saves advance to format version **8**, upgrading version 7.14 careers automatically on load (including sanitising corrupted Humour keys) while keeping older seeds deterministic (including with an Oracle and Imperial summons).

## 7.14.0 (2026-11-25): every class its own style, and a villa to walk through

Two patches from the designer's email, applied as sent, then rebalanced.
- **Every class has a tactic it's best at:** Cestus fighters whip up the crowd when they Press, Sagittarii aim better holding Steady, Ornitharii, Retiarii and Thorn-Blades are dangerous when they Feint, Ash-Hungry and Blood-Bearers reward Pressing, and Samnites are hard to beat behind the shield when they Guard. The tactic buttons show the bonus.
- **Weapons feel different too:** an Axe hits harder when Pressing, a Sword when Guarding, a Dagger when it strikes first; a Gun is deadly in Rounds 1 and 3. A Fighter's signature move now depends on the weapon: Crimson Flourish for blades, Crushing Blow for heavy weapons, Deadeye Volley for bows, spears and guns.
- **Weaker classes lifted:** an Ornitharius with a Bird in their room gains +1 Speed; a Samnite's shield parry sets up the next round, and Shield Bash hits harder. Thorn-Blade's signature is reined in a little.
- **Your Estate is a villa:** three floors you can see into (the colonnade, the courtyard, the catacombs), with your gladiators resting, sparring and healing inside. Build on any open plot.
- **Decorate a gladiator's room:** a cut-away view of each fighter's quarters where you place, move and stack decor on the walls and floor, with their Morale and temper shown as you go. Open it from a fighter's card.
- **Balance:** with the new bonuses the Grand Tournament had become easier than the Imperial Coliseum's Boss again. The Imperial Boss is now 2 Power weaker and the Grand 1 stronger, and the Emperor pays more Gold for the names if you betray the rising. First careers win a little more often than in 7.12.

## 7.12.1 (2026-11-25): the Codex names each trait's kind

- Every entry under Kind traits in the Codex now starts with the kind it belongs to ("Orc trait.", "Elf trait."), so you can tell whose it is without looking it up under Kinds.

## 7.12.0 (2026-11-25): a new look, and End week always to hand

- **A new look** (from the 7.11 review, tried as a preview first): a darker, torch-lit style; a one-row header with icons on a computer; on a phone, a compact header, the tabs at the bottom of the screen, and the Ludus split into Gladiators, Fight day and House & log; a two-by-two grid of tactics in fights; tidier Market and Estate cards.
- **End week is always to hand:** End week (and To fight day) now sit in the bottom-right corner on a computer, and in a bar just above the tabs on a phone, on every screen. On fight day, while your top arena still needs a fighter, the bar takes you straight to the bouts.
- The fight-day hint no longer says the odds are "on the right" (on a phone they aren't).

## 7.11.0 (2026-11-25): word in the city, fighters' voices, and fixes

From an independent review of 7.10.0. The review's new look for desktop and phone can be tried at `/v7-beta/`.
- **Word in the city:** the Ludus shows what the street is saying about your house: a bloodied win, a new Title, a fallen star, an opponent you spared, a feud, a Senate act, unrest in your barracks, and the prefect's growing interest.
- **Last words:** a gladiator who dies on the sand gets a final line before their epitaph, shaped by who they were (your sworn champion, a political prisoner, a Revenant, someone with a friend in the house, a Title holder, or their kind and Humour). It is kept in their Story.
- **Where the portal took them from:** up to twice a career, a fighter who reaches level 3 tells you, late at night, about the world they came from, and you choose how to answer.
- **Mercy remembered:** opponents you spare turn up in the city's talk and, if the rising succeeds, one of them opens a gate for it. The Whispering Gallery shows what the prefect is up to.
- **Fixes:**
  - The fight-day reminder no longer asks you to send injured fighters, or Champions back into arenas where they would be booed, and lists three or more arenas properly.
  - A Mutinous fighter refuses to fight, so the game no longer suggests calming them with a win.
  - The cousin in the cells: a Revenant or a mole is never the one who asks, and the endings get the cousin right when he died, was your champion, or the steward brought word.
  - The Codex and tutorial: Blinded counts as two on the Death Gate; Melancholic fighters turn Afeared a quarter of the time; all eleven Apothecary items are listed; Fortune's wheel can be spun up to three times; the Emperor's summons says "capitulated".
  - Clicking outside a pop-up closes it; the month's summary can no longer appear over a fight.

## 7.10.0 (2026-11-25): a bolder rebellion, and a better tutorial

- **A better tutorial:** the first month now ends with a word from your steward after your first fight (heal the hurt, end the week, and you're on your own). New tips explain, the first time they matter: random events, Fortune's wheel, the Emperor's tribute, a Mutinous fighter, a mole's clues, and the Liaison's prisoners. The older tips say a little more (signature moves at level 3, the fighter's Story).
- **The palace has a face:** Prefect Aulus Crassinus calls on your house as the palace's suspicion grows: a courtesy call, a dinner with your neighbours, a report he is writing slowly. He leads the raid and makes the offer to name names.
- **The cousin comes back:** if you bought him out of the cells, he is there at the end: first over the rail at the coup, or among the executed if you named the names.
- **Endings set the scene:** every ending now opens with a moment before anyone speaks (on the coup, your champion turning towards the imperial box), and the Emperor's visits begin with a lead-in instead of starting cold. Winning on the loyalist side has its own ending, and your steward's last word fits how the career ended (no more "don't let it go to your head" after the Emperor is dead).
- **The rising talks back:** each of the rebel's scenes ends with three replies of your own, each with its own answer. Before the Grand Tournament the rebel whispers to you if the rising is ready, and a suspicious Emperor mentions your house's late nights. The first time the palace grows watchful, the rebel warns you; when it turns cold, your steward does.
- **The rebellion asks for more, and the palace notices:** five new requests from the rebels: hosting a meeting in your cellar, a letter sewn into a fighter's gear, a printing press behind the grain, a broken-chain salute to the stands on fight day, and copying the arena guards' rota. Each helps the cause and draws the palace's eye. Political prisoners draw more suspicion, and it fades more slowly.
- **A search of the barracks:** once the palace is suspicious and your barracks hide the rebels' steel, the Praetorians may come with a writ. Let them search, grease the sergeant, or stall them while the steel goes over the wall.

## 7.9.2 (2026-11-24): no fights left behind

- **Ending the week on fight day asks first** if a fighter could still fight in an open arena: your steward names who and where. Go back to the fights, or end the week anyway.

## 7.9.1 (2026-11-24): richer words

- **Richer words (a first pass):** the Emperor's visits and the ending scenes say more, and with more bite; the cousin in the cells, the aftermath of a revolt or an unmasked mole, and the clues a mole leaves, The Chains Break and the trouble before it are fuller scenes. The rebel prisoner says more at each stage of the rising, and the steward's first words are warmer. Fight stories have two ways to tell each weapon's blow, and more ways to tell a round won, a quiet round and a death.

## 7.9.0 (2026-11-24): balance, and a cousin in the cells

- **Wound items are worth buying:** Viper Venom, Blood Thinner and Blinding Powder now also give +3% win chance for the round you use them. Before, they wounded the opponent without helping you win the match.
- **A revolt put down stays down:** after the guards break The Chains Break, the mutineers are cowed (Morale at least 30), so the barracks don't rise again a fortnight later.
- **The Grand Tournament is the hardest fight in a Season again:** the Imperial Coliseum's Boss is 2 Power weaker, so the Grand is the real climax.
- **Covert ops are worth the risk:** they cost less (Steal the Playbook 2 Gold, Doctor the Wine 4, Bribe the Armourer 5), and getting caught costs 2 Favour instead of 5.
- **Orcs start at Power 5,** like every other kind. Their extra point was meant to make up for having no fighting trait, and they have three now.
- **A cousin in the cells:** once you reach the Bronze Arena, one of your fighters (or your steward, if the barracks are empty) begs you to buy their cousin out of the city cells before he is executed. The Liaison offers him for 8 weeks; the next-step bar counts down the time. Buy him and your fighter is grateful (+10 Morale); leave him and they grieve (−10).

## 7.8.1 (2026-11-24): fixes

- **Phones:** the fight report no longer ends in half a screen of empty space once the fight is over.
- **Two tabs:** after another tab took over a career, starting or switching to a different career in this tab didn't save it (and kept saying it was played in another tab) until you reloaded the page. It saves again now.
- Opening a damaged save from Careers shows the recovery box only, without an extra browser alert on top.
- **Bets after an item:** using an item (War Paint, a Berserker Mushroom and the like) before Round 1 now updates the bet buttons at once. They used to keep showing the old, bigger payout, and the bet then paid less or was refused. Feed the Ash used before Round 1 is priced in too.
- A vampire's Blood Drinker closing a Bleeding wound now says so (it used to say a Distraction closed).

## 7.8.0 (2026-11-24): fights with more feeling

- **Last words:** when a career ends, the Emperor (or the narrator) has a final word, different for every way it can end. After The Chains Break, the revolt's leader says what they think of your answer, and an unmasked mole's fate gets a line of its own.
- **Livelier fight stories:** a wound is now described by the weapon or style that dealt it (a club crashes through a guard, a net drags a fighter down), first strikes and deaths have several ways of being told, and a round where nobody draws blood gets a line of its own.
- **Fights on a phone:** your choice for the round (the tactics, Capitulate, and any MORTAL DANGER warning) now stays pinned to the bottom of the screen, and the "Fight day" button no longer floats over the fight.
- **The rules in brief:** How to play has a second tab with how you win, how you lose, and how Power, Speed and luck work (the Power-gap odds among them). These pages were written for the intro but could no longer be reached.
- **A fighter's death is remembered:** when a fighter dies, the fight screen now gives their epitaph and the last chapters of their story. The house log no longer says "lost" straight after "died", and the end of a career shows the names of the fallen under their faces.
- **One name per rule:** giving up a match between rounds is always called capitulating now (the Codex called it forfeiting, which is a different thing: giving up a bout before it starts, and the Emperor's summons called it yielding). British spelling throughout: Humours, maths, the Quantum Analyser.

## 7.7.0 (2026-11-24): quicker and clearer fights

- **Fewer clicks:** the result of an ordinary event or a Fortune card now appears as a notice at the top of the page instead of a pop-up you had to close. Gambles, The Chains Break, an unmasked mole and the month's digest still open their own pop-up.
- **Unrest, moles and covert ops are easier to notice:** the hint bar now warns when a fighter is Mutinous (with the house's unrest), when a mole has left clues, and when your agents could still work on your next opponent before fight day. The Estate tab shows a dot when something waits there, and How to play explains all three.
- **See who strikes first:** before each round the fight screen shows each fighter's chance to strike first (it decides close rounds), counting Speed, Concussions and Footwork.
- **Quick pace for fights:** a "Quick pace" switch beside "Show the math" plays each round in about half the time (about 2.5 seconds instead of 5). The round that decides a match still takes its time. Your choice is remembered.

## 7.5.1 (2026-11-24): a fight survives a reload

- **Reloading during a fight no longer counts as capitulating:** the fight is saved with your career and picks up exactly where it was, with the same dice, so nothing can be undone and nothing is lost. A phone discarding the tab, or a reload before Round 1, no longer costs you the buy-in, Favour or a new nemesis.

## 7.5.0 (2026-11-24): safer saves and fights

- **No accidental rounds at the Death Gate:** while a round is still playing out, Space, Enter or a click only finishes showing it, so you always see the next round's choices (and any MORTAL DANGER warning) before acting. While MORTAL DANGER shows, Space and Enter do nothing: fighting on or capitulating takes a deliberate click.
- **Two tabs on one career:** if you play a career in another tab, the older tab says so and stops saving, so it can't overwrite your newer progress.
- **Importing a save keeps your own Codex and Legacy** unless you choose to replace them.
- **Boss bracket notices:** each of a bracket's results can now be dismissed on its own (dismissing one closed them all).
- **A career that won't load is no longer quietly replaced:** the game tells you why and lets you download that save, report a bug, open your careers, or play a new career. The broken save stays in your browser.
- **A save that fails is no longer silent:** if your browser refuses to store the career (its storage full, for example), a warning stays at the top of the page telling you to export your save, and the career list doesn't claim a fresh save.
- **Finished careers no longer fill your career list:** only careers still in play count toward the limit of 8, and starting a new one makes room by dropping the oldest finished career (its result stays in your Legacy record).

## 7.4.1 (2026-11-23): fixes

- **The Chains Break:** if the ringleader is secretly the palace's mole, turning the revolt on the Palatine now backfires: they run to the palace, are unmasked, and the palace grows more suspicious (they used to join the rebels' cause).
- **After a fight:** a fighter who becomes Battle-Hardened and takes a scar in the same fight now shows both (the scar hid Battle-Hardened).
- **Fight report:** against a fighter with a Cyborg Arm or Eye, a weapon's signature wound is described from the Flesh Wound it would have been (it said "turned a Maimed into Bleeding").
- **Temperament:** a tie between two pieces now shows the change of temper as paused (it still said "Turning"); a Revenant's temper never changes and they don't meditate, as the room already said, and the decor now says so too.
- **Bribe the Armourer** can't be bought against an opponent who wears no armour (you paid for nothing).
- **Investigating** waits until a fighter's bracket is over (it could leave a bracket without its fighter).
- **The Temple of Vulcan:** raising an executed mole no longer brings back a spy, and a fighter who died partway through a change of temper rises without it.
- **Steal the Playbook without an Oracle:** you now get the exact Round 1 tactic and no tell after it (it showed a false tell at "about 0%" in later rounds, and the suggested tactic followed it).

## 7.4.0 (2026-11-23): blood, unrest and knives in the dark (7.2–7.4)

- **Bleeding:** a new wound between a Flesh Wound and a Concussion. It counts as one injury and makes a fighter easier to hit (+10%, or +5% while Guarding) until it heals. A Blessed Bandage staunches it for the fight, and Blood Drinkers can drink it.
- **Every weapon has a signature wound:** Daggers and blades make wounds bleed, Clubs and Cestus fighters Concuss, Axes and Flails Maim, Bows Blind. A style only changes *which* wound lands, never makes it heavier on the Death Gate. The fight report says when a style turned a wound.
- **New fight items:** Blood Thinner (light wounds bleed) and Blinding Powder (a hard hit Blinds). Viper Venom now turns wounds to Poison, and a hard hit can make a lighter wound Poisoned.
- **New Arena Craft decor:** the Viper Terrarium (Poison; soothing for Ash-Hungry and Vampire fighters) and the Whetstone Rack (bladed fighters make wounds bleed).
- **The Cyborg Arm** now turns a Maiming blow into a Flesh Wound, like the Cyborg Eye does for blinding.
- **Unrest replaces the old revolt:** each Mutinous fighter stirs up the barracks (Choleric fighters, convicts, champions and Skull Racks make it worse) and may start a brawl, steal from the strongbox or try to escape. The top bar shows Unrest when there is any. You're warned at 5; at 8, **The Chains Break**: pay to calm them, send in the guards (the card shows both sides' Power: lose, and the Ludus falls), or, if you're with the rebels, turn their fury on the Palatine. Calm every Mutinous fighter in time and it never comes to that.
- **Moles:** a feuding house (or a suspicious palace) can buy an unhappy fighter, and sometimes a cheap Market fighter is a rival's plant (their card says something is off). They leave clues; investigate a fighter to unmask them, then execute, turn or ransom them. An Oracle Lv 2 or the Whispering Gallery narrows the suspects to two.
- **Covert ops:** with a Liaison or the Whispering Gallery, once a month before fight day, work against your next opponent: steal their playbook, doctor their wine, or bribe their armourer. Get caught and it costs Favour, or a feud.
- **Fairer bets:** the bookmakers now price items you've already used and any dirty work done to the opponent, and so do the odds when you choose a fighter.
- **Heat climbs differently:** Heat 2 is now a Greedy Emperor and Heat 3 Hungry Lions (Lean Fortunes moves to Heat 4), so each step of Heat stays harder than the last now that moles are about.
- **Fixes to the new decor:** the Iron Rules Boss debuff now switches off the Spiky Bed and Skull Rack too, as it says ("room decor gives no bonus"); the Spiky Bed only counts wounds taken in that fight, not old ones still healing; taking a piece out of a room ends its change of temper straight away; the fear help text mentions the Rock Garden.

## 7.1.0 (2026-11-23): living quarters

- **Temperament decor:** four new pieces for a fighter's room, each shaping their temper. Keep one as the room's main piece for 4 weeks and their Humour changes for good: the **Rock Garden** makes them Phlegmatic, the **Spiky Bed** Melancholic, the **Skull Rack** Choleric and the **Wine Amphora** Sanguine. The fighter card shows a change under way ("→ 2/4"), and each piece says what it would do to that fighter.
- **Rock Garden:** −8 Stress a week, and a fighter resting beside it meditates: −10 more Stress, +1 XP, and half a step toward conquering a fear.
- **Spiky Bed:** no comfort at all, but a win taken with even one wound makes them Battle-Hardened.
- **Skull Rack:** a severe wound scars them Enraged, never Afeared.
- **Wine Amphora:** the most comfortable piece, and the crowd warms to them: every fight starts with a little Hype.
- **Decor is grouped** in the shop and the room: Comfort, Temperament and Arena Craft.

## 7.0.0 (2026-11-23): sharper seasons, a fairer Heat, and a full bug sweep

Version 7 smooths the season from start to Grand Tournament, rebalances the weapons, gear and tactics that were too strong or too weak, and fixes a long list of bugs found in a full review. Version 6.0.5 is frozen and playable at `/v6/`, with its own saves, so a career there and one here never overwrite each other. Your current careers carry over to version 7.

**A smoother season**
- **The Silver and Imperial walls are lower:** their opponents are a little weaker, and the Grand Tournament is now the hardest fight of a season, as it should be. A won season takes about 15 fight months.
- **Recruits keep up:** in a season, the Market's and the Liaison's fighters arrive stronger in the higher arenas, so a new recruit is still worth hiring late on.
- **Training costs rise in steps:** 2 Gold a week in the Dirt Pits and Bronze Circuit, 3 in the Silver Coliseum, and the full price from the Imperial Coliseum on (it used to jump straight to full price at Silver).
- **Small purses are worth taking:** the steward's early tasks now pay at least 1 Gold (some paid nothing), a Purse of Coin from Fortune is richer (5 Gold in the Dirt Pits), and hosting the Patron Lounge costs 2 Gold a tier (was 3).
- **Heat climbs in order:** each step of Heat is now harder than the one before. Heat 1 is still Harsh Judges; Lean Fortunes and Hungry Lions now come second and third, then a Greedy Emperor and Iron Bosses.

**Fights**
- **Tactics:** Steady now lowers the chance to be injured (−2.5%). Press gives less win chance (+1.5%, was +3%) and makes you easier to wound (+10%, was +7.5%).
- **Weapons:** the Sword parries more often (25%, was 20%) and a parry also gives +5% win chance next round. The Axe adds +5% chance to injure on top of its worse wounds.
- **Classes and moves:** Birds of Prey (Ornitharius) works from the first blow, not only once your fighter is hurt. Haymaker is safer (+5% to be injured, was +10%), Aimed Shot is stronger (+12% win, was +10%), and Cast the Net is weaker (−4 Speed and −5% win, was −5 and −10%).
- **Blinded counts as two injuries**, like the other wounds that bad.
- **Viper Venom** is stronger: +15% chance to injure and worse wounds next round.
- **Gear:** the Hunter's Bow and Light Greaves trade a point of Speed for win chance or armour and cost 14 Gold (was 12); the Trident, Executioner's Axe, Lorica Segmentata and Lion Pelt are cheaper and/or stronger.
- **The Oracle's tells stay put:** what the Oracle shows you no longer changes how the fight plays out, so a bug report replays the fight exactly.
- **No spoilers in the fight animation:** the fighters' cards show the state before the round until the blow lands, so you no longer see a death or wound before it happens.

**Rules that now hold**
- **Losing early to a Boss isn't a cheap way out:** losing in a Boss Quarter- or Semi-final pays no Gold and costs three quarters of the Boss's Favour (was half).
- **The Emperor's summons:** surviving pays only if your fighter lasts all three rounds; being swept 0–2 costs 5 Favour.
- **The Fates' Wager:** if you can't pay a lost wager in full, the rest is taken in Favour.
- **Lower Tribute** discounts one year's tribute, not every year.
- **At most one surprise event a month** while you plan, outside fight days.

**Fixes**
- A fighter in the middle of a Boss bracket can no longer be released, retired or sent away by an event (this could lock up the bracket).
- Reloading in the middle of a fight no longer breaks the save (it did for Orcs with Blood Faith).
- Phlegmatic opponents no longer crash the fight after you go All In.
- Skipping a bout in a season no longer creates a phantom second tournament.
- The Liaison's discount now applies to every recruit, and the game no longer ends your career for being "too poor to recruit" when a discounted fighter was affordable.
- Returning legends from the Hall can no longer be retired and returned again and again.
- A healed fighter leaves the Medbay however they were healed.
- The Emperor's summons shows the opponent's real Power (it showed 18 too few).
- Boss brackets show the opponent you face next, with their Power, Speed and purse, and the Final's opponent below.
- Very old saves (version 2) load again; a damaged or newer save gives a clear message instead of failing.
- Sound: a browser blocking sound no longer opens the error box, and sounds stop when you leave a fight or switch career.
- Easier to read: higher-contrast danger colours, a header that no longer covers the Codex, keyboard focus outlines, screen-reader labels on tabs and portraits, and "reduce motion" respected everywhere.
- A renamed fighter keeps their face; Basa have the right ears; the unlockable classes have their own gear in portraits.
- The Surgeon names each injury properly, and locked Codex entries no longer show up in search.

## 6.0.5

- **Your first victory stands out:** the house's first ever win gets a gold banner above the result, saying what it means and what comes next.

## 6.0.4

- **Rename your fighters:** under a fighter's "rename, retire, release" fold-out. It's free, but about two times in three they resent it: −10 Morale for 4 weeks.

## 6.0.3

- **End week:** the button that plays a single week now says "End week" (it said "One week").

## 6.0.2

- **Fortune's cards deal in once:** the cards' entrance animation played again every time the page redrew (each Next in a dialogue, for one). Now only a new hand animates: a new month or a spin.

## 6.0.1

- **Fight day says who's who:** the list of your fighters under each arena is headed "Your fighters vs" and the opponent's name (it was "Your odds", and read like a list of opponents).

## 6.0.0 (2026-11-10): one more career

Version 6 is built to make you start another career. A month is the turn, and a season (about 21 fight months when won) is the default career. Each month Fortune deals cards: fighters, gear, boons and 21 relics that change how fights go. Every career earns Legacy XP toward an unlock tree, and Heat makes later careers harder. The crowd is live, Oracles read the opponent's tells, and All In is a last gamble at the Death Gate. Frozen and playable at `/v6/`; the notes below (the beta and alpha steps) list every change. Some of the new words are still first drafts, waiting for the designer's rewrite.

## 6.0.0-beta: balance, and what three playtesters found

- **The crowd loves a read:** a round where your tactic counters the opponent's now fills the hype meter too (+10), so good play can win the crowd, not only pressing.
- **All In is a true gamble:** +20% to take the round, but lose it and your fighter falls. The button shows that chance.
- **Honest tells:** with an Oracle, the tell comes with one forecast that weighs it against the opponent's temper ("about 66% they Press").
- **Relics never stop coming:** once your house holds six, a relic card can still be taken by laying down one you choose.
- **Fortune's fighters keep up with your house:** a drafted fighter or returning legend arrives no more than 2 Power behind your second-best fighter (closer for rarer cards).
- **Heat 1 bites:** under Harsh Judges, falling before a Boss Final costs the full Favour.
- **Stripped of Armour** now switches your armour piece off entirely, as it says.
- **A quicker season:** in a season, a training week gives double (+2 Power or +6 Speed) and the arenas' opponents grow to match, so a won season is about four to five months shorter. The Long Road keeps its pace.
- **Legacy levels come at a steadier pace:** an arena climbed is worth 5 Legacy XP (was 10) and a Boss beaten 3 (was 5), while the first levels cost a little less (60 XP, then 15 more each level). Up to level 6 every level comes as soon as or sooner than before; later levels need a little more.
- **The Emperor's purse for the names is a little richer** (22 Gold an arena, was 20), and in a season it pays like the season's other purses (×1.6).
- **A Boss who beats you comes back stronger, as promised:** in a season, a lost Boss (and the whole rematch bracket) returned weaker than before. Fixed, along with the Emperor's summons and the Championship wants.
- **Fortune's fighters arrive trained, not gifted:** a drafted fighter's catch-up to your house counts as training they've already done, so they can't train a whole Trainer cap on top and outgrow your own fighters.
- **Reading a Feint pays:** a Feint countered by Press loses its first-strike bonus.
- **Underdog never backfires:** it now closes the gap, up to +2 (+1 when the opponent has 1 more Power), so a +1 from the crowd or a relic can't switch it off.
- **A season's arenas, re-balanced after those fixes:** the Dirt Pits are a touch harder (+2 Power over the Long Road's, was +1), the Bronze Circuit gentler (+3, was +6), the Silver and Imperial arenas a little gentler too (+10 and +17, the Grand +18), and a lost Boss costs a fifth more Favour (12 in the Bronze Circuit, up to 30 at the top). A won season is about 21–22 fight months.
- **Fewer repeated names:** a fighter Fortune deals you and you pass over no longer turns up next month as someone else.
- **"Retire with honour" is a real choice:** only a veteran behind your strongest fighter asks to retire, never your champion mid-climb.
- Fixes: "undefined" when going All In; "87.999%"; "three cards" when four were dealt; "a Imperial"; a legendary label on a Dirt Pits vest; the Augur's relics are "rare or legendary"; the Wolf's Pelt and the Fates' Wager say what they do (its house log line too); the Boss card shows the halved Favour for an early loss.

## 6.0.0-alpha.4: fights with a crowd

- **The crowd is live.** Press and drama fill the hype meter (Press fills it three times faster than before), and now **Guard drains it**. When a round starts with the crowd past the mark on the meter, your fighter fights it with **the crowd behind them: +1 Power**, and the meter glows.
- **Reading the opponent:** with an Oracle, the opponent gives away what they mean to do each round (a tell). It's usually right (7 in 10; 8–9 in 10 with a better Oracle), never always. Auto-play's suggestion weighs it.
- **A warning when a seasoned opponent is about to unleash their signature move** (for everyone).
- **All In** at the Death Gate: a last-ditch round with +15% to win it and +10% to wound, at a much higher risk of being wounded (which, at the gate, can kill). The button shows the chance of death.
- **Fight-day juice:** the round that decides the match plays slower, with a "Decider!" banner; a blow flashes and names the wound on the card it lands on; kills shake the arena harder; Titles get confetti; the crowd cheers louder as hype builds, and roars when it takes your side.

## 6.0.0-alpha.3: every career counts

- **Legacy XP after every career, win or lose.** The end screen shows what you earned and why (a career, each arena climbed, each Boss beaten, kills, Titles, a win, how the plot ended), fills your **Legacy level** bar, and shows what the new level unlocks.
- **The Legacy tree:** each level unlocks something for every career after it. Relics that a first career never sees (the Loaded Dice, the Scrolls, the Gilded Laurel, Proserpina's Coin, the Eagle Standard), **legends who return**, a starting **Oracle**, a new patron (**the Augur**: open the career with a pick of three rare relics), **a fourth Fortune card** each month, and **house colours**. The Codex's Legacy panel shows the whole tree and what's next.
- **Heat** replaces the Emperor's Decrees: choose Heat 1–5 before a career, each adding one rule to the last (Harsh Judges, a Greedy Emperor, Iron Bosses, and two new ones: **Lean Fortunes**, one card fewer; **Hungry Lions**, every opponent +1 Power). Higher Heat: a higher score and +20% Legacy XP a level. **Win at Heat N to unlock Heat N+1.** Your first career win unlocks Heat 1.
- **The Hall remembers:** once unlocked, a legend who retired in an earlier career can be dealt as a Fortune card, once, to fight for your house one last season.
- **The Emperor's Challenge keeps a streak:** days in a row, shown when you start a career and at the end of a daily one. The daily career never uses unlocks or Heat, so it's the same for everyone.
- Your Legacy from earlier versions counts: past careers it recorded are worth XP, and a past win unlocks Heat 1. A career started before this version plays on as a first career (it keeps its relics).
- **The upper arenas are a little harder:** the Silver and Imperial Coliseums and the Grand Tournament fight with 1 more Power, so a first career is a real climb and the Legacy's unlocks matter.

## 6.0.0-alpha.2: Fortune's wheel

- **Every month, Fortune deals three cards: take one.** A **relic** your house keeps for good, a **boon** (Gold, Prestige, Favour, XP, a surgeon's visit, a day at the baths…), a free piece of **gear**, a free **fighter** (sometimes a legend of the arena), or **the Fates' Wager** (win your top bout this month for a purse; lose it and pay). Cards are common, rare or legendary. Don't like them? **Spin again** for a little Gold, or let Fortune pass.
- **21 relics, up to 6 at once**, each bending one rule: Mars's Whetstone (+1 Power in Round 1), the Nets of Nemi (opponents −2 Speed), a Bribed Referee (capitulating costs nothing), the Eagle Standard (stronger in Boss fights), Proserpina's Coin (once, a fighter who dies is carried out alive)… They're on the Ludus page under the calendar.
- **Perk tags:** every perk is Brute, Guarded, Swift or Showman, shown when you choose one. Some relics count them: the Brute's Chain adds injure chance for each Brute perk, Mercury's Sandals Speed for each Swift one. Build around them.
- **The arenas are harder to match:** from the Bronze Arena up, opponents fight with 3 more Power (4 in the Imperial Coliseum and the Grand Tournament), and a Boss win earns 8 Favour (was 15). Fortune's cards are how you keep up.
- **Betraying the plot** now also brings a gift from the palace: the Eagle Standard relic.
- **Fight results** say when Proserpina's Coin saved a life and how the Fates' Wager went.

## 6.0.0-alpha.1: the month is the turn

Version 6's brief: make the game as addictive and fun as possible (the plan: `docs/plan-v6-one-more-career.md`). 5.4.3 stays playable at `/v5/`. This first step is about pace.

- **⚔ To fight day is the main button:** a month is one turn. Set the jobs, shop, decide, then go. "One week" is still there when you want it.
- **The month's digest:** going to fight day shows one short summary of the month (each fighter's Power, Speed, healing, Stress and Morale changes, then the month's news) instead of a scroll of weekly lines.
- **📋 The steward's plan:** one click sets everyone's job: the hurt to the Medbay, the tired to Rest, the rest to training while there are rooms.
- **A new career is a season by default** (each arena: Tournament → Boss, about an hour). The old length is still there as "The Long Road".
- **On a phone:** a floating "⚔ Fight day" button on tournament weeks takes you straight to the bouts, and the top bar's extra buttons fold into a ☰ menu.
- **Fewer repeated lines:** when several resting fighters can't train for the same reason, it's said once above the cards.

## 5.4.3

- **Quarter- and Semi-final wins can take the loser's gear** (35%, like any other win). They never could, so from the Silver Coliseum two of every three wins dropped nothing.
- **The overtraining warning comes every time** End week would leave someone Overtrained, not just the first time.
- **Spare gear stays in sight:** Your gladiators lists what's unworn in the storeroom, and a fighter with an empty weapon or armour slot gets an "Equip from the storeroom" choice right on their card when there's something that fits.
- **"Unequip all gear" asks first** (it takes the gear off every fighter), and the house log lists what came off whom.

- **Fixed (a code review):** winning the Emperor's summons no longer counts as winning an Imperial Coliseum tournament on the steward's list; the summons fight now accounts for an overtrained fighter, the festival and feuds; saves from 5.4.0 follow the steward's list correctly; a fighter missing two room items no longer always asks for the same one; and the summons result no longer reads "killed. .".
- **Fixed: the Ludus no longer jumps when you click.** A new line appearing on a card above the one you clicked (like "Can't train this week") used to push your card away from the pointer; the card you clicked now stays where it is, in the columns and on a phone.

## 5.4.2

- **The steward pays less:** 1–2 Gold for each of his assignments (it was up to 4). The extra assignments in 5.4.1 made short careers too easy.
- **The Emperor's summons:** once a career, before you've reached the Imperial Coliseum, a month may start with the Emperor ordering one of your fighters onto the Imperial sand on that month's fight day. Send someone against one of its regulars (Power 26), telling them either to yield at the Death Gate or to fight to the death, or refuse him and lose 40 Imperial Favour. Stand to the end of Round 3: +5 Favour and +3 Renown. Win: +15 Favour and +8 Renown. Yield: −5 Favour. Die: the Temple of Vulcan gets a body. The fight is played out at once.
- **Afeared is rarer again:** about 1 scar in 10 (a Melancholic fighter a quarter of the time, Sanguine and Phlegmatic ones 1 in 20, Choleric never).
- **Conquer your fear:** two wins against the style a fighter fears lift their Afeared scar. Or pay the Temple of Fortuna's priests to lift it (6 Gold + 2 per arena tier); the button is under "Surgeon, cyborg surgery, fear, retire, release" on their card.
- **The Liaison has a line-up:** 2 prisoners on offer each month (3 once the Liaison is level 2), instead of one. At most one of them is ever a political prisoner. The first prisoner you buy, the steward has a word about it.
- **The steward has found his voice:** drier, and a little resigned to still being here.
- **Fixed:** a long note above an opponent's card (a house that owes you a life) covered their name on a phone.
- **Fixed:** clicking anything in the Your gladiators or Fight day column (a job, a fold-out) no longer jumps that column back to the top.
- **Fixed:** a signature move that can't be used this match (Haymaker for an overtrained Cestus, who has lost the class ability it needs) is now a greyed-out button that says why, instead of a button that pops up an error.

## 5.4.1

From two playtests of the quests and the rival house (`docs/playtest-11-changes.md`).

- **The rival champion shows up:** from the Silver Coliseum it can be drawn into any round of a tournament, not only the Final you rarely reach. Beating them in a Quarter- or Semi-final pays like any other win over them.
- **Your archrival is special, not everywhere:** only about 1 opponent in 5 now fights for the archrival (it was nearly 3 in 4, so their name was on almost every card).
- **Wants you can meet:** a fighter only asks to become Champion of an arena they could realistically win (within 3 Power of its Boss). Room wants vary (Bathhouse, Shrine of Mars or Trophy Rack) instead of always asking for a Bathhouse. A fighter no longer asks to learn from a veteran they are about to befriend anyway, or for revenge on a nemesis in an arena where they are Champion (a win there costs Favour). The mentor want now says how to meet it.
- **The steward keeps up:** tasks you'd already done are no longer skipped in silence. The steward says so and pays their Gold. Five new assignments fill the long middle of each arena: upgrade the Trainer Room (twice), and win a tournament in the Bronze Arena, the Silver Coliseum and the Imperial Coliseum.
- **Fewer scenes at once:** at most two quest, rival or friendship scenes play in a week; the rest wait for the weeks after, in order.
- **Friendships vary:** new friends say one of several pairs of lines, and the steward explains friendship in full only the first time.
- **The Emperor's spy:** the card now says what keeping them costs (the palace hears whatever your house hides, every month they stay). A spy you keep is marked 👁 on their card and in their story. The spy is never your most famous fighter.
- **Fixed:** the rival champion's name could be reused for another fighter; an opponent's card listed "owes you a life" while a feud overrode it; the Ludi Apollinares' text promised +1 to anyone with a bow (it's Sagittarii, and Fighters armed with a Bow, Gun or Spear); a one-level building's Codex entry repeated itself.

## 5.4.0

- **The steward's assignments:** the house was great once. From your second month, the steward hands you one task at a time to restore it (a second gladiator, a first win, decor, new buildings, each arena conquered, House levels...), with a little Gold for each (1 to 5).
- **Fighters want things:** some months a gladiator asks for something: revenge on the nemesis who beat them, a Championship, a Bathhouse or Shrine in their room, a veteran to learn from, or to retire with honour. Give it to them and their spirits lift (+2 Renown, +2 XP); leave it too long and they sulk. A 💬 chip on the card shows what they want.
- **Your rival house:** one house is your archrival. It climbs the arenas with you, so the year-end purse is a race. From the Bronze Arena it names a champion who turns up on your card (stronger for every win over you); beat them for Gold, Renown and their house's Glory. Some months it eyes the Market's best fighter and buys them at the end of the first week, unless you do.
- **The 📜 Quests panel** in the Ludus lists the steward's assignment, what your fighters want, and anything else asked of you.
- **Fewer words on the fighter cards** (a phone playtester): the long descriptions of each trait, class and humour are folded under "ⓘ What they do". Chips marked ⓘ show their description when you tap or click them.
- **Compare your gladiators:** a small table at the top of Your gladiators lists everyone's Power, Speed, Stress, Morale, injuries, training and job side by side. Tap a name to jump to their card.
- **The game is now called Blood and Circus.** Your saves, Codex and Legacy carry over unchanged.
- **Auto-play covers one match:** the next match of a tournament always starts paused (it used to stay on when you went on to the next match).
- **Skip to the result:** a new button on the fight screen plays the rest of the match at once with the suggested tactic. Like auto-play, it stops at the Death Gate while you can still capitulate.
- **The Emperor's spy:** once a career, when you have a rebel in your house, you may find one of your fighters has been reporting to the palace. Let them be (the Emperor is pleased), or execute them, and the priests of Vulcan can have the body.
- **A rebel asks to be freed only while you hold two:** the last political prisoner in your house never asks to leave.
- **The Ludus scrolls in columns:** on a wide screen, Your gladiators and Fight day each scroll on their own.
- **A Boss Final lost keeps your Prestige:** from the Silver Coliseum up, losing (or capitulating in) the Final of a Boss tournament returns its buy-in. Reaching the Boss was worth something. (Not the Grand Tournament.) To keep the finish hard, the Imperial Coliseum's fighters are 1 Power stronger (26 / 27 / 28), and so is the Grand Tournament's champion (31).
- **The steward warns you before overtraining:** the first time in a career that End week would leave someone Overtrained, the steward asks first: rest them this week, or train anyway.
- **The Emperor reacts to his demands:** he speaks up the moment you meet one, and again when its fight day ends and you haven't.
- **The rebel takes their time:** a political prisoner no longer tells you everything the week you buy them. After you copy the chalk sign they say a guarded word; the full confession comes only once they trust you, a few favours in.
- **Afeared is rarer:** most scars now leave a fighter Enraged. A Melancholic fighter turns Afeared half the time, Sanguine and Phlegmatic ones only now and then, and a Choleric one never (about 1 scar in 5, down from 1 in 2).
- **Friendships are announced:** when two fighters become friends (sparring in the Exhibition Ring, or both winning on one fight day), they say so, and the steward explains what it means.
- **The Emperor's "Bloodied Victory" demand** is also met by any win where your opponent dies, in the fight or by your thumbs down. Because demands are now met more often, each one met pays +2 Favour and 2 Gold per arena tier (was +3 and 3), and short careers' purses are ×1.6 (was ×1.75).
- **Scrolling the Ludus columns:** when a column reaches its end, the page scrolls on, so the bottom of the column always comes into view.
- **Fixed:** a fighter going back to training after a forced rest could take a Trainer Room another fighter was already using, so two trained in one room. They now wait for a free room. (Bug reports were also still labelled 5.3.0; they now say 5.4.0.)
- **Calming decor has a limit:** a room's Birds, Braziers, Shrines and Bathhouses lower Stress by at most 30 a week together. (A fully furnished room used to take 80 a week, so training never built up any Stress.)
- **Several careers at once:** the new **Careers** button lists every career saved in this browser (up to 8). Play any of them, or delete one. Starting a new career no longer abandons the one you were playing, and importing a save adds it as another career. Your old save carries over as the first one.
- **The Bronze wall is lower:**
  - The Bronze Arena's Boss fights at Power 13 (was 14).
  - Until you reach the Silver Coliseum, training costs at most 2 Gold a week per fighter, however good your Trainer Room. From Silver on, the fee is the Trainer Room's level again.
- **Training picks up again:** a fighter switched to Rest because they were close to overtraining, or the Gold ran short, goes back to the same training once they can. A Rest you choose yourself stays.
- **Fixes from playtest #10:**
  - A Quarter- or Semi-final won with 2+ injuries is a **Bloodied Victory**, with its Favour, Renown, XP and Morale (it can meet the Emperor's demand, too).
  - Withdrawing from a tournament no longer makes a nemesis of an opponent you never fought, and losing a Boss tournament early no longer says the Boss beat you.
  - The thumbs-up choice gives the right reason when a spare earns no Favour, and says when it still meets the Emperor's demand.
  - Event choices name your fighters ("Pertinax: joins the cause", not "the other").
  - A fight's result shows the purse and a won bet separately ("+8 Gold · Bet won: 5 Gold back (+1 profit)").
  - The Ludus says when the cheap training fee will rise ("2 Gold per training week (3 from the Silver Coliseum)").

## 5.3.0

- **The rebel speaks again:** after the first confession, the same prisoner takes you aside at each stage of the rising: when the favours begin, when they need a champion, and when it's ready. They warn you when the Praetorians are watching.
- **The crowd remembers its dead:** a Revenant's first fight back starts with the crowd chanting their name, worth +20 on the hype meter (Renown, and Gold on a win).
- **Fixes from playtest #9:**
  - A **Flesh Wound heals on Rest** too, at half the Medbay's speed, so a light wound no longer waits months for a bed.
  - When an old arena **moves on without you**, the house log says so, and who you'll meet next.
  - The thumbs-up choice says when their house **already owes you a life** (a debt isn't renewed while it runs).
  - **Revenants** keep their record: the Ludus marks them "risen" among the fallen, and their wins from before death still count.
  - **Grave Chill** names whose trait it is in the round-by-round math.
  - A Boss's stakes say its Title goes to a fighter who isn't the arena's Champion yet.
  - Event results start with a capital letter, and a wound reads "is wounded: Flesh Wound".
- **Betting, honestly priced:** odds read as a multiplier ("×1.25: a win returns your stake × 1.25"), and every bet line says what it returns and the profit. A bet too small to win anything at its odds isn't taken (small bets on a clear favourite used to return only the stake).
- **The Emperor's demands work:** a demand now lasts until that month's fight day. (It was judged the moment it was issued, so every demand failed and the Emperor never spoke.) Meeting one now pays +3 Favour and 3 Gold per arena tier; missing one costs 4 Favour, so they're worth chasing.
- **Short careers** start at House level 2, as their head start of Prestige promised. To keep them a challenge, their purses are ×1.75 (was ×2).
- **Fixed:** an Exhibition Ring bout (and hosting the Senate) crashed the page into the bug report box.
- **The rebel speaks:** the first political prisoner in your house takes you aside and tells you, plainly, that there is a rising against the Emperor. What they've heard of you colours it: mercy shown when the crowd wanted blood, fighters you bought and set free, how often your thumb has gone down, and how well your fighters live.
- **Mercy the Emperor wanted:** sparing a beaten opponent earns Favour only when mercy is what's wanted. If the crowd roars for blood, or the Emperor has demanded a death this month, he gives nothing for clemency (the verdict panel says so). Sparing against the crowd still makes their house owe you a life.
- **Feuds say how long they last:** each opponent's card and the house standings show how many months a feud, a debt of mercy or your vengeance has left (3 months, cooling by one at every fight day).
- **The top bar** shows how much Prestige you still need for the next House level ("5 to Lv 2"), not the total.
- **The tutorial month** starts with one gladiator instead of two, and the steward makes plain that someone must be training before you end the week.
- **The Unnatural Temple of Vulcan** takes the Stables' place in the Estate (Prestige level 2, 10 Gold; a career that had the Stables gets the Temple at the same level). Its priests can raise a fighter who was killed in the arena as a **Revenant**, up to 4 weeks after their death (12 weeks at level 2), for 10 Gold (+4 for each arena above the Dirt Pits).
  - A Revenant keeps their name, class, weapon, level, perks, titles and kills. At level 1 the Temple brings them back with 1 less Power; at level 2, at full strength.
  - Revenants feel nothing: their Morale settles at 50 whatever the room. They're never Inspired, and never Discontented.
  - Each Revenant has one of three new traits: **Deathless** (the Death Gate opens one injury later), **Grave Chill** (the opponent has −5% win chance every round) or **Cinder Heart** (+1 Power in Rounds 2 and 3).
  - The same body can't be raised twice, and the Praetorians burn the bodies of anyone executed.
  - Bodies waiting to be raised are in the Market tab, and your steward tells you when one arrives.
- **Basa are in the Market** like every other kind, and you'll meet them in the arena too. The Stables are gone. To keep them fair at Market prices, a Basa's natural Power is 5 (was 6); a Lion Cage in their room still adds +1.
- **Lower arenas move on without you.** If nobody from your house fights in one of your old arenas on fight day, its tournament goes ahead anyway: the circuit moves to its next stage with a new opponent. (They used to wait for you, on the same opponent, for months.)

## 5.2.0 (more fun)

- **Nemeses:** an opponent who beats one of your fighters is remembered with a name for it ("Gorrak the Butcher"). Every few months they come back to your arenas, stronger for every win over your house. Beat them for Renown, Gold and Favour.
- **Short careers and the daily Emperor's Challenge:**
  - A short career goes straight from each arena's tournament to its Boss, with richer purses.
  - The Emperor's Challenge is a short career on the day's seed: the same for everyone that day. Your best score for the day is kept.
- **Betting:** before Round 1, bet Gold on your own fighter at their real odds. Underdogs pay more.
- **The Emperor's demands:** some months the Emperor tells you, in person, what he wants on fight day. Do it for Favour and Gold; miss it and he remembers.
- **Bonds:** fighters who spar in the Exhibition Ring, or both win on the same fight day, become friends. They're happier together, a veteran teaches a rookie, and a death brings grief.
- **The crowd's hype:** a meter on the fight screen fills with upsets, wounds, kills and comebacks. It pays out in Renown, and in Gold on a win.
- **The Patron Lounge:** host the Senate each month for Influence, and pass policies: bigger purses, mercy that pays everywhere, lower tribute, lions for the Bosses, and more. Some please the Emperor; some don't.
- **The Liaison's prisoners** (convicts too) arrive seasoned, above level 1, in later arenas.

## 5.1.1 (interface polish)

- **The Codex, redesigned:** search, jump links, and sections that fold away. Basics and anything new start open. Locked entries are counted ("3 still to discover") instead of shown as rows of "???".
- **Thumbs up or down:** the crowd's wish is shown first, then Spare and Finish side by side, each with exactly what it does and whether it goes with or against the crowd.
- **Gamble results lead with the outcome** ("✔ It went well" / "✘ It went badly") in the result popup.
- **The Cyborg Eye says what it does:** +1 Power in every fight, and a blinding blow becomes a Flesh Wound (the fight story now says so when it happens).
- **The top bar** reads "Lv 1 · next at 12" (it looked like Prestige jumping from 1 to 12).
- **Fight day:** the opponent's card has room below the Withdraw button.

## 5.1.0 (from the designer's playthrough notes)

**Learning the game**
- **A tutorial month:** the steward walks you through your first month one step at a time (recruit two fighters, set a training job, end the week, reach fight day, send a fighter). The button to press glows, and each step is done by doing it.
- **The steward's news:** a short note when your house unlocks new buildings, or when the Market, Liaison or Armourer has new stock.
- **Phones and touch screens:** tap a stat, chip or badge to read its help text (there's no hover on a phone).
- **Event results** now appear in a popup, not just in the house log.

**Rules**
- **Prestige for every tournament win** (+1 for each Quarter- and Semi-final), so losing a Final isn't a total loss. A win in a lower arena always earns at least 1 Prestige.
- **Morale sinks slowly,** a few points a week, instead of dropping all at once. It still climbs at the old speed.
- **Injuries reworked:** Distracted is a passing daze that doesn't count toward the Death Gate; Maimed and Senseless now count as two injuries, like Poisoned.
- **Seasoned recruits:** in later arenas, Market fighters and prisoners of war arrive above level 1 with perks, and cost 2 Gold more per level.
- **Masochist** can't be switched off by an injury. **Blood Faith** Orcs who die also earn the house 5 Gold per arena tier. A new perk, **Merciful**: sparing always wins the crowd over.

**New buildings**
- **Temple of Fortuna:** pay Gold to swap a fighter's level-up perk choices for three new ones.
- **Exhibition Ring:** on tournament day, two fighters who aren't competing can spar for XP, Renown and Gold. Nobody dies in the ring.

**Interface**
- **The fight-day preview** shows the Power each side really fights with (scouting, feuds, festivals and the Challenger bonus included).
- **Answer the Emperor:** at the end of the opening you choose your reply, and he responds.
- **Gear** has its own fold-out on each fighter. Event choices line up in even columns. "Thrown to the beasts" makes clear the prisoner isn't one of your house.

## Unreleased (live game, after the v5 refreshes)

**v6 in progress: the hidden plot** (design: `docs/roadmap-v6.md`)
- **Characters talk to you.**
  - The Emperor pulls you through the portal and tells you the stakes himself. This opening plays at the start of every career, before anything else (Skip is one click).
  - Your steward, a plain and neutral helper, guides you through the game in place of the old tutorial cards.
  - The Emperor drops in at a few turning points: your first Boss win, the first winter's tribute, low Favor, and the Grand Tournament.
- There is a revolt brewing in the empire. Some of the Liaison's prisoners are not what their records say. *(Deliberately vague: the plot is meant to be found.)*
- **The Liaison** is rebalanced: convicts are Market-strength and cost 2 Gold; prisoners of war are near the arena's Power and cost more in higher arenas.
- **Fixes from playtests:**
  - The caravan's War Paint really is half price.
  - Feuds and "owes you a life" last their full months.
  - The crowd calls for blood when a beaten fighter's Death Gate is really open.
  - Capitulation advice no longer says "lost anyway".
  - A festival no longer leaks into a newly opened arena's preview.
  - A Codex entry for Challengers.
- **British spelling throughout:** armour, Imperial Favour, colour, favourite.
- **Long names no longer hide behind the Power and Speed badges** on fighter cards: when a name needs the room, the badges move to their own line.

**From the designer's playtest (#7)**
- **Prisoners of war** still arrive at their arena's Power, but anything above a Market fighter's natural Power counts as training they've already done. They can no longer train a full Trainer cap on top and end up far stronger than everyone else.
- **Championships cascade:** becoming Champion of an arena also crowns the fighter in every arena below it, +1 Power for each Title they didn't hold. A Silver champion no longer has to go back to the Dirt Pits for the bonus.
- **Tougher later arenas** to balance the extra Title Power: the first Silver tournament, the whole Imperial Coliseum and the Grand Tournament are each +1 Power.
- **Tournament bracket on the fight screen:** shows each round's opponent and Power, the current match, and who's up next.
- **Auto-play** starts promptly when you switch it on after playing a round yourself, and stays on into the next match of a tournament.
- **Market:** every section folds away. The Stables have their own section, so the Basa are easy to find, and upgrading the Stables brings the second Basa straight away. Decor shows its comfort (+5 Morale target) and Stress relief.
- **Unequip all gear:** a button in the Storeroom and on the roster returns every fighter's gear at once, so it can be handed out afresh.
- **Tribute:** after paying early, the top bar reads "Tribute paid" and the week panel says the tribute is already paid for this year.
- **Prestige hover** in the top bar: your House level, what the next level unlocks and how far away it is, and how Prestige is won and lost.

## v5 updates (2026-10-28, refreshed into /v5/ with no new tag)

**Fights**
- **Signature moves:** each class has one, unlocked at level 3 and usable once per fight. Bosses use theirs from the Bronze Arena on, and regular opponents only in tournament Finals.
- **Thumbs up or down:** after beating a wounded opponent, the crowd votes and you choose to spare or kill.
  - Sparing against the crowd's wishes means the other house owes you a life.
  - Killing against the crowd's wishes brings infamy.
- **The round winner is revealed with suspense:** a short pause, then a banner. The winner's card glows and the loser's dims. Rolls, stats and wounds stay hidden until the reveal.
- **Live Power on the cards:** cards show ▲/▼ changes each round. Hovering the Power, Speed or Morale badge shows where each point comes from.

**House and Market**
- The Armourer stocks 5, 6 or 8 items, depending on its level.
- Fighter Quarters house 2, 4 or 5 fighters, and House level 1 allows 4 fighters.
- Training switches a fighter to Rest when one more week would overtrain them.
- Morale shows the fighter's target and warns before they become Discontented.

**Tournaments and difficulty**
- No jeers for crushing mismatches in tournament Quarter- and Semi-finals.
- The Bronze Arena is gentler (opponent Power 11/12/14). The Silver Coliseum, Imperial Coliseum and Grand Tournament are tougher.
- Underdog now needs a gap of 2 or more Power. Dreaded comes after 2 kills.

**Economy**
- Item and gear prices were set by measured value per Gold, and most items cost half what they did.
- Lower-arena purses are halved for each tier below your top arena, with a floor on the win purse. Early tournament rounds pay more.

**Fixes from playtest #6:** gaps in the Power and Speed breakdowns, gear text, healing log names, verdict text, and duplicate names.

## v5.0 (2026-10-28): new content
- New kinds: Vampires, and Basa from the new Stables.
- New classes: Retiarius, Ash-Hungry and Blood-Bearer. New weapons: the Axe and Dagger. Weapons now have matchups.
- Five new Apothecary items, Imperial-tier gear (Armourer level 3), new decor and perks, and Boss arena rules such as Lions in the Arena and the Emperor's Gaze.
- Six more weekly events.
- Deaths are more likely. The risk is shown under Mortal Danger, with a warning before Round 1.
- Names are never reused while their fighter lives.

## v4.0 (2026-10-27): tournaments
- Three-match tournaments (Quarter-final, Semi-final, Final) from the Silver Coliseum up. You can withdraw between matches.
- A year-end purse goes to the top two houses.
- Fight items combine, one of each kind per fight.
- You choose which injury the Medbay treats first.
- Fighter panels have Room, Decor and Gear tabs.
- Whole-tournament odds. Poisoned counts as 2 injuries.

## v3.0 (2026-10-27): a living world
- **Tactics:** Steady, Press, Guard or Feint each round. Fighters have one of the Four Humors.
- **Weekly events** with choices, and Gods' Days festivals.
- **Rival houses:** standings by Glory, feuds and vengeance after kills, and a Grand final against the leading rival.
- **Legacy:** achievements across careers, patrons, Emperor's Decrees, an end-of-career score, and the Thorn-Blade and Samnite classes.
- **Fighter stories:** scars, cyborg surgery, chronicles and eulogies, and retirement to the Hall of Champions.
- **Presentation:** generated portraits, sound effects, a phone layout, and save export and import.
- Later refresh: gear dropdown, upcoming schedule, wins chip, and the Liaison under the Market.

## v2.2 (2026-10-27): fixes
- No Prestige soft-lock: the Dirt Pits take whatever Prestige you have.
- Disabled buttons show why. Items can be used before Round 1.
- Bug reports and crash reports.

## v2.0 (2026-10-27): growth and clarity
- Intro story, guided tutorial and the Codex.
- Speed gives evasion. Fighters gain levels and perks, gear, Morale and Renown.
- New buildings: the storeroom and the Armourer.
- Multi-arena weeks and Imperial Favor.
- Fight items: War Paint, Adrenaline Draught, Blessed Bandage and Crowd Bribe.
- Dice for initiative, an after-fight report, Championships and rookie protection.
- New traits (Underdog, Unbreakable, Bloodlust), kill marks and gear selling.
- Next-step bar, keyboard shortcuts and a tribute countdown.

## v1.0 (2026-10-26): first playable career
- Three-round fights decided by the Power difference, with a towel to throw in.
- Weekly calendar, house buildings, four arenas and the Grand Tournament.
- Market, training, tribute and saves.
- Pre-fight odds, fight narration and advice after a loss.
