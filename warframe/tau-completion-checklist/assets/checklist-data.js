/* Warframe Update 45: Tau — collection data
   Verified December 25, 2026 against the official WARFRAME Wiki and DE drop tables.
   Current through Hotfix 45.0.5.1. */
window.TAU_DATA = {
  verified: "December 25, 2026",
  sets: [
    {
      id: "sensate",
      index: "01",
      title: "Sensate Mods",
      kicker: "Fornax · Drowner drops",
      noun: "mods",
      accent: "#f1c56f",
      intro: "Seven mods that add Tau Damage to weapons and Beast Claws. Five grant +90%; the Archgun and Archmelee versions grant +120%. Pair Tau with Impact, Puncture, or Slash to create Bind, Marrow, or Rend. Weapons need base physical damage, and Beast Companions pair Sensate Claws with a Conditioning mod.",
      items: [
        {
          id: "sensate-rounds", name: "Sensate Rounds", image: "assets/images/sensate-rounds.png",
          kind: "mod", type: "Rifle", rank: "Max rank 5",
          effect: "<b>+90%</b> Tau Damage",
          source: "Drowner Clotholyst · Alliance Clotholyst",
          rate: "0.157% per kill",
          rateDetail: "3% mod drop × 5.24% item roll · ~636 kills on average",
          note: "Most common in the tile immediately outside Lastbloom Lounge.",
          wiki: "Sensate Rounds", dropTable: true
        },
        {
          id: "sensate-shell", name: "Sensate Shell", image: "assets/images/sensate-shell.png",
          kind: "mod", type: "Shotgun", rank: "Max rank 5",
          effect: "<b>+90%</b> Tau Damage",
          source: "Drowner Aerofolis · Aeroglabe · Aerospira · Stevidact",
          rate: "0.157% per kill",
          rateDetail: "3% mod drop × 5.24% item roll · ~636 kills on average",
          note: "Shares its drop pool with Sensate Edge, Overkill, and Point Attraction.",
          wiki: "Sensate Shell", dropTable: true
        },
        {
          id: "sensate-shot", name: "Sensate Shot", image: "assets/images/sensate-shot.png",
          kind: "mod", type: "Pistol", rank: "Max rank 5",
          effect: "<b>+90%</b> Tau Damage",
          source: "Drowner Raknolyst",
          rate: "0.160% per kill",
          rateDetail: "3% mod drop × 5.33% item roll · ~625 kills on average",
          note: "Shares its drop pool with Sensate Barrel, Crack Shot, and Death Sender.",
          wiki: "Sensate Shot", dropTable: true
        },
        {
          id: "sensate-strike", name: "Sensate Strike", image: "assets/images/sensate-strike.png",
          kind: "mod", type: "Melee", rank: "Max rank 5",
          effect: "<b>+90%</b> Tau Damage",
          source: "Drowner Clotholyst · Alliance Clotholyst",
          rate: "0.157% per kill",
          rateDetail: "3% mod drop × 5.24% item roll · ~636 kills on average",
          note: "Shares its drop pool with Sensate Rounds, Focus Fire, Exploitation, and Final Mercy.",
          wiki: "Sensate Strike", dropTable: true
        },
        {
          id: "sensate-claws", name: "Sensate Claws", image: "assets/images/sensate-claws.png",
          kind: "mod", type: "Beast Claws", rank: "Max rank 5",
          effect: "<b>+90%</b> Tau Damage",
          source: "All 7 Drowner drop tables",
          rate: "0.047–0.048% per kill",
          rateDetail: "3% mod drop × 1.57–1.61% item roll · ~2,070–2,123 kills on average",
          note: "Clotholyst (Drowner + Alliance), Raknolyst, Stevidact, Aerofolis, Aeroglabe, and Aerospira. Can drop from Drowners anywhere in Fornax.",
          wiki: "Sensate Claws", dropTable: true
        },
        {
          id: "sensate-edge", name: "Sensate Edge", image: "assets/images/sensate-edge.png",
          kind: "mod", type: "Archmelee", rank: "Max rank 5",
          effect: "<b>+120%</b> Tau Damage",
          source: "Drowner Aerofolis · Aeroglabe · Aerospira · Stevidact",
          rate: "0.157% per kill",
          rateDetail: "3% mod drop × 5.24% item roll · ~636 kills on average",
          note: "The Archmelee Tau mod; shares its drop pool with Sensate Shell.",
          wiki: "Sensate Edge", dropTable: true
        },
        {
          id: "sensate-barrel", name: "Sensate Barrel", image: "assets/images/sensate-barrel.png",
          kind: "mod", type: "Archgun", rank: "Max rank 5",
          effect: "<b>+120%</b> Tau Damage",
          source: "Drowner Raknolyst",
          rate: "0.160% per kill",
          rateDetail: "3% mod drop × 5.33% item roll · ~625 kills on average",
          note: "The Archgun Tau mod; shares its drop pool with Sensate Shot.",
          wiki: "Sensate Barrel", dropTable: true
        }
      ]
    },
    {
      id: "weak-point",
      index: "02",
      title: "Weak Point Mods",
      kicker: "Fornax · Targeted Drowner drops",
      noun: "mods",
      accent: "#76dfec",
      intro: "Seven mods built around Weak Point hits. Focus Fire, Overkill, and Crack Shot add +180% Weak Point Damage plus an elemental stat. Exploitation, Death Sender, and Final Mercy pay off against enemies open to Mercy Kills. Point Attraction applies Void Status for 2s on Weak Point hits. Rates below reflect Hotfix 45.0.4.",
      items: [
        {
          id: "focus-fire", name: "Focus Fire", image: "assets/images/focus-fire.png",
          kind: "mod", type: "Rifle", rank: "Max rank 5",
          effect: "<b>+180%</b> Weak Point Damage and <b>+60%</b> Electricity",
          source: "Drowner Clotholyst · Alliance Clotholyst",
          rate: "0.047% per kill",
          rateDetail: "3% mod drop × 1.57% item roll · ~2,123 kills on average",
          note: "Weak Point Damage is its own multiplier for weak-point hits; it does not replace ordinary base damage.",
          wiki: "Focus Fire", dropTable: true
        },
        {
          id: "overkill", name: "Overkill", image: "assets/images/overkill.png",
          kind: "mod", type: "Shotgun", rank: "Max rank 5",
          effect: "<b>+180%</b> Weak Point Damage and <b>+60%</b> Toxin",
          source: "Drowner Aerofolis · Aeroglabe · Aerospira · Stevidact",
          rate: "0.048% per kill",
          rateDetail: "3% mod drop × 1.61% item roll · ~2,070 kills on average",
          note: "Shotgun equivalent of Focus Fire and Crack Shot.",
          wiki: "Overkill", dropTable: true
        },
        {
          id: "crack-shot", name: "Crack Shot", image: "assets/images/crack-shot.png",
          kind: "mod", type: "Pistol", rank: "Max rank 5",
          effect: "<b>+180%</b> Weak Point Damage and <b>+60%</b> Cold",
          source: "Drowner Raknolyst",
          rate: "0.048% per kill",
          rateDetail: "3% mod drop × 1.60% item roll · ~2,083 kills on average",
          note: "Pistol equivalent of Focus Fire and Overkill.",
          wiki: "Crack Shot", dropTable: true
        },
        {
          id: "exploitation", name: "Exploitation", image: "assets/images/exploitation.png",
          kind: "mod", type: "Rifle", rank: "Max rank 3",
          effect: "<b>+300%</b> Weak Point Damage against enemies open to Mercy Kills",
          source: "Drowner Clotholyst · Alliance Clotholyst",
          rate: "0.047% per kill",
          rateDetail: "3% mod drop × 1.57% item roll · ~2,123 kills on average",
          note: "Only applies while the target is eligible for a Mercy Kill.",
          wiki: "Exploitation", dropTable: true
        },
        {
          id: "point-attraction", name: "Point Attraction", image: "assets/images/point-attraction.png",
          kind: "mod", type: "Shotgun", rank: "Max rank 3",
          effect: "Weak Point hits apply Void Status for <b>2s</b>",
          source: "Drowner Aerofolis · Aeroglabe · Aerospira · Stevidact",
          rate: "0.048% per kill",
          rateDetail: "3% mod drop × 1.61% item roll · ~2,070 kills on average",
          note: "Official wiki classifies this as a Shotgun mod, not a generic Utility mod. Void Status creates a Bullet Attractor bubble on the weak point; it does not strip Sentient resistances.",
          wiki: "Point Attraction", dropTable: true
        },
        {
          id: "death-sender", name: "Death Sender", image: "assets/images/death-sender.png",
          kind: "mod", type: "Shotgun", rank: "Max rank 3",
          effect: "<b>+300%</b> Weak Point Damage against enemies open to Mercy Kills",
          source: "Drowner Raknolyst",
          rate: "0.048% per kill",
          rateDetail: "3% mod drop × 1.60% item roll · ~2,083 kills on average",
          note: "Shotgun Mercy-Kill payoff; shares its drop pool with Sensate Shot and Sensate Barrel.",
          wiki: "Death Sender", dropTable: true
        },
        {
          id: "final-mercy", name: "Final Mercy", image: "assets/images/final-mercy.png",
          kind: "mod", type: "Pistol", rank: "Max rank 3",
          effect: "<b>+300%</b> Weak Point Damage against enemies open to Mercy Kills",
          source: "Drowner Clotholyst · Alliance Clotholyst",
          rate: "0.047% per kill",
          rateDetail: "3% mod drop × 1.57% item roll · ~2,123 kills on average",
          note: "Pistol Mercy-Kill payoff; shares its drop pool with Focus Fire and Exploitation.",
          wiki: "Final Mercy", dropTable: true
        }
      ]
    },
    {
      id: "caustic",
      index: "03",
      title: "Caustic Mods",
      kicker: "Perita · Sump elites",
      noun: "mods",
      accent: "#8fe4ae",
      intro: "Seven Corrosive dual-stat mods, all sharing the same three Sump enemies in Perita. Hotfix 45.0.2 renamed every mod, and Hotfix 45.0.4 doubled the drop chance from 3% to 6% — so each specific Caustic mod is now a 0.857% roll per eligible kill. With Steel Path and a Mod Drop Chance Booster both active, the additive bonus turns 6% into 18%, or about 2.57% per eligible kill.",
      items: [
        {
          id: "caustic-induction", name: "Caustic Induction", image: "assets/images/caustic-induction.png",
          kind: "mod", type: "Rifle", rank: "Max rank 3",
          effect: "<b>+60%</b> Corrosive Damage and <b>+40%</b> Fire Rate",
          source: "Sump Captor · Sump Grenadier · Sump Cataphract",
          rate: "0.857% per kill",
          rateDetail: "6% mod drop × 14.29% item roll · ~117 kills on average",
          note: "Renamed from Caustic Trigger in Hotfix 45.0.2.",
          wiki: "Caustic Induction", dropTable: true
        },
        {
          id: "caustic-ruinate", name: "Caustic Ruinate", image: "assets/images/caustic-ruinate.png",
          kind: "mod", type: "Shotgun", rank: "Max rank 3",
          effect: "<b>+60%</b> Corrosive Damage and <b>+40%</b> Critical Damage",
          source: "Sump Captor · Sump Grenadier · Sump Cataphract",
          rate: "0.857% per kill",
          rateDetail: "6% mod drop × 14.29% item roll · ~117 kills on average",
          note: "Renamed from Caustic Ravage in Hotfix 45.0.2.",
          wiki: "Caustic Ruinate", dropTable: true
        },
        {
          id: "caustic-fortuity", name: "Caustic Fortuity", image: "assets/images/caustic-fortuity.png",
          kind: "mod", type: "Pistol", rank: "Max rank 3",
          effect: "<b>+60%</b> Corrosive Damage and <b>+40%</b> Critical Chance",
          source: "Sump Captor · Sump Grenadier · Sump Cataphract",
          rate: "0.857% per kill",
          rateDetail: "6% mod drop × 14.29% item roll · ~117 kills on average",
          note: "Renamed from Caustic Scope in Hotfix 45.0.2.",
          wiki: "Caustic Fortuity", dropTable: true
        },
        {
          id: "caustic-span", name: "Caustic Span", image: "assets/images/caustic-span.png",
          kind: "mod", type: "Melee", rank: "Max rank 3",
          effect: "<b>+60%</b> Corrosive Damage and <b>+1m</b> Range",
          source: "Sump Captor · Sump Grenadier · Sump Cataphract",
          rate: "0.857% per kill",
          rateDetail: "6% mod drop × 14.29% item roll · ~117 kills on average",
          note: "Renamed from Caustic Reach in Hotfix 45.0.2.",
          wiki: "Caustic Span", dropTable: true
        },
        {
          id: "caustic-bloodlust", name: "Caustic Bloodlust", image: "assets/images/caustic-bloodlust.png",
          kind: "mod", type: "Beast Claws", rank: "Max rank 3",
          effect: "<b>+60%</b> Corrosive Damage and <b>+10%</b> Attack Speed",
          source: "Sump Captor · Sump Grenadier · Sump Cataphract",
          rate: "0.857% per kill",
          rateDetail: "6% mod drop × 14.29% item roll · ~117 kills on average",
          note: "Renamed from Caustic Furor in Hotfix 45.0.2.",
          wiki: "Caustic Bloodlust", dropTable: true
        },
        {
          id: "caustic-severity", name: "Caustic Severity", image: "assets/images/caustic-severity.png",
          kind: "mod", type: "Archmelee", rank: "Max rank 3",
          effect: "<b>+60%</b> Corrosive Damage and <b>+40%</b> Melee Damage",
          source: "Sump Captor · Sump Grenadier · Sump Cataphract",
          rate: "0.857% per kill",
          rateDetail: "6% mod drop × 14.29% item roll · ~117 kills on average",
          note: "Renamed from Caustic Edge in Hotfix 45.0.2.",
          wiki: "Caustic Severity", dropTable: true
        },
        {
          id: "caustic-barillet", name: "Caustic Barillet", image: "assets/images/caustic-barillet.png",
          kind: "mod", type: "Archgun", rank: "Max rank 3",
          effect: "<b>+60%</b> Corrosive Damage and <b>+40%</b> Ammo Maximum",
          source: "Sump Captor · Sump Grenadier · Sump Cataphract",
          rate: "0.857% per kill",
          rateDetail: "6% mod drop × 14.29% item roll · ~117 kills on average",
          note: "Renamed from Caustic Ammo Chain in Hotfix 45.0.2.",
          wiki: "Caustic Barillet", dropTable: true
        }
      ]
    },
    {
      id: "warframe-mods",
      index: "04",
      title: "Warframe Mods",
      kicker: "Fornax · Drowner drops",
      noun: "mods",
      accent: "#8fb9ff",
      intro: "Two survivability mods for Warframes, both dropped by Drowner Alkonost, Brachiolyst, and Soldato in Fornax. Evasive Recovery has a much faster alternative source on Kuva Bailiff.",
      items: [
        {
          id: "regenerating-vitality", name: "Regenerating Vitality", image: "assets/images/regenerating-vitality.png",
          kind: "mod", type: "Warframe", rank: "Max rank 10",
          effect: "<b>+75%</b> Health and <b>+25</b> Health/s",
          source: "Drowner Alkonost · Drowner Brachiolyst · Drowner Soldato",
          rate: "0.157% per kill",
          rateDetail: "3% mod drop × 5.23% item roll · ~637 kills on average",
          note: "Cannot be equipped alongside Vitality-family mods (Vitality, Archon Vitality, Umbral Vitality, and similar).",
          wiki: "Regenerating Vitality", dropTable: true
        },
        {
          id: "evasive-recovery", name: "Evasive Recovery", image: "assets/images/evasive-recovery.png",
          kind: "mod", type: "Warframe", rank: "Max rank 5",
          effect: "<b>+450</b> Armor and <b>+30</b> Health/s for 5s after a parkour move",
          source: "Drowner Alkonost · Brachiolyst · Soldato · Kuva Bailiff",
          rate: "0.92% from Kuva Bailiff · 0.16% from Drowners",
          rateDetail: "Kuva Bailiff: 3% × 30.56% (~110 kills). Drowners: 3% × 5.23% (~637 kills).",
          note: "Best farm: Kuva Bailiff. Official drop tables list him, although the wiki page's enemy table currently omits him. Triggered by Bullet Jump, Double Jump, Roll, or releasing a Wall Latch; Hotfix 45.0.5 fixed the buff triple-stacking.",
          wiki: "Evasive Recovery", dropTable: true
        }
      ]
    },
    {
      id: "parazon",
      index: "05",
      title: "Parazon Mods",
      kicker: "Fornax · Drowner drops",
      noun: "mods",
      accent: "#b9a2ff",
      intro: "Two Parazon mods that reward Mercy Kills. Both are rank-0 drops from Drowner Alkonost, Brachiolyst, and Soldato at about 0.66% per kill.",
      items: [
        {
          id: "essence-siphon", name: "Essence Siphon", image: "assets/images/essence-siphon.png",
          kind: "mod", type: "Parazon", rank: "Max rank 0",
          effect: "Eximus Mercy Kills refill Primary and Secondary magazines with randomly selected Elemental Ammo for <b>10s</b>",
          source: "Drowner Alkonost · Drowner Brachiolyst · Drowner Soldato",
          rate: "0.659% per kill",
          rateDetail: "3% mod drop × 21.98% item roll · ~152 kills on average",
          note: "Rank-0 mod. Only triggers on Eximus Mercy Kills.",
          wiki: "Essence Siphon", dropTable: true
        },
        {
          id: "detonation-injector", name: "Detonation Injector", image: "assets/images/detonation-injector.png",
          kind: "mod", type: "Parazon", rank: "Max rank 0",
          effect: "Mercy Kills detonate in a <b>9m</b> radius, dealing Blast damage equal to <b>45%</b> of the victim's remaining Health",
          source: "Drowner Alkonost · Drowner Brachiolyst · Drowner Soldato",
          rate: "0.659% per kill",
          rateDetail: "3% mod drop × 21.98% item roll · ~152 kills on average",
          note: "Rank-0 mod. Turns a single Mercy Kill into area damage; the blast scales with the victim's remaining Health.",
          wiki: "Detonation Injector", dropTable: true
        }
      ]
    },
    {
      id: "aura",
      index: "06",
      title: "Aura Mods",
      kicker: "Fornax · Drowner drops",
      noun: "mods",
      accent: "#ffc878",
      intro: "Two squad-wide Aura mods from the same Drowner trio. Both are about 0.16% drops per kill; the official wiki lists no other sources.",
      items: [
        {
          id: "elemental-focus", name: "Elemental Focus", image: "assets/images/elemental-focus.png",
          kind: "mod", type: "Aura", rank: "Max rank 5",
          effect: "Squad gains <b>+12%</b> Status Chance",
          source: "Drowner Alkonost · Drowner Brachiolyst · Drowner Soldato",
          rate: "0.157% per kill",
          rateDetail: "3% mod drop × 5.23% item roll · ~637 kills on average",
          note: "Additive with other Status Chance mods. Counts as a Universal Weapon Bonus for qualifying weapon-damage abilities.",
          wiki: "Elemental Focus", dropTable: true
        },
        {
          id: "sentient-training", name: "Sentient Training", image: "assets/images/sentient-training.png",
          kind: "mod", type: "Aura", rank: "Max rank 5",
          effect: "Squad gains <b>+60%</b> Overshield Capacity",
          source: "Drowner Alkonost · Drowner Brachiolyst · Drowner Soldato",
          rate: "0.157% per kill",
          rateDetail: "3% mod drop × 5.23% item roll · ~637 kills on average",
          note: "Only useful on builds and squads that reliably generate Overshields.",
          wiki: "Sentient Training", dropTable: true
        }
      ]
    },
    {
      id: "kinbound",
      index: "07",
      title: "Kinbound Pistol Mods",
      kicker: "Quest reward · Umbra polarity",
      noun: "mods",
      accent: "#f1c56f",
      intro: "Two free Umbra-polarity pistol mods awarded for completing Jade Shadows: Constellations. Equip both to raise each mod from its solo values to its Set Level 2 values. Umbra Forma can now be used on Secondary weapons.",
      items: [
        {
          id: "kinbound-hornet-strike", name: "Kinbound Hornet Strike", image: "assets/images/kinbound-hornet-strike.png",
          kind: "mod", type: "Pistol · Umbra", rank: "Max rank 10",
          effect: "Alone: <b>+220%</b> Damage and <b>1.33×</b> damage to Sentients. With both Kinbound mods: <b>+275%</b> Damage and <b>1.70×</b> to Sentients.",
          source: "Jade Shadows: Constellations quest reward",
          rate: "Guaranteed · free",
          rateDetail: "Awarded on quest completion; accounts that finished earlier received it automatically.",
          note: "Part of the 2-mod Kinbound Set with Kinbound Gunslinger. No enemy drop or Syndicate purchase.",
          wiki: "Kinbound Hornet Strike", dropTable: false
        },
        {
          id: "kinbound-gunslinger", name: "Kinbound Gunslinger", image: "assets/images/kinbound-gunslinger.png",
          kind: "mod", type: "Pistol · Umbra", rank: "Max rank 10",
          effect: "Alone: <b>+132%</b> Fire Rate and <b>1.33×</b> damage to Sentients. With both Kinbound mods: <b>+165%</b> Fire Rate and <b>1.70×</b> to Sentients.",
          source: "Jade Shadows: Constellations quest reward",
          rate: "Guaranteed · free",
          rateDetail: "Awarded on quest completion; accounts that finished earlier received it automatically.",
          note: "Pairs with Kinbound Hornet Strike. The Faction Damage bonus applies to Sentient enemies.",
          wiki: "Kinbound Gunslinger", dropTable: false
        }
      ]
    },
    {
      id: "augments",
      index: "08",
      title: "Warframe Augments",
      kicker: "Syndicate offerings",
      noun: "augments",
      accent: "#ff9f8a",
      intro: "Four Warframe Augments sold by Syndicates for 25,000 Standing each. None drop from enemies. Hotfixes since launch fixed issues with Rakhali's Charge, Undying Rampage, and several related effects.",
      items: [
        {
          id: "rakhalis-charge", name: "Rakhali's Charge", image: "assets/images/rakhali-s-charge.png",
          kind: "augment", type: "Dagath augment", rank: "Max rank 3",
          effect: "Rakhali's Cavalry: mount Rakhali. Trampling foes or Secondary kills while mounted grant <b>+15% Max Health</b> and <b>+0.5% Life Steal</b> per stack to Dagath and allies for 30s (max 15 stacks).",
          source: "The Perrin Sequence · Red Veil",
          rate: "25,000 Standing",
          rateDetail: "Perrin Sequence Rank 5 (Partner) or Red Veil Rank 5 (Exalted).",
          note: "At 15 stacks: +225% Max Health and +7.5% Life Steal for allies in Affinity Range. Summon costs 25 Energy, then drains 3 Energy/s; Dagath is immune to stagger and knockdown while mounted.",
          wiki: "Rakhali's Charge", dropTable: false
        },
        {
          id: "redline-barrage", name: "Redline Barrage", image: "assets/images/redline-barrage.png",
          kind: "augment", type: "Gauss augment", rank: "Max rank 3",
          effect: "Accumulate up to <b>35</b> energy bolts: 1/s and 2 per enemy run over. TAP launches <b>25%</b> of stored bolts; HOLD launches all and ends Redline.",
          source: "Arbiters of Hexis · The Perrin Sequence",
          rate: "25,000 Standing",
          rateDetail: "Arbiters of Hexis Rank 5 (Maxim) or Perrin Sequence Rank 5 (Partner).",
          note: "Wiki lists a bug as of Dec 25: running over enemies currently grants only 1 bolt instead of the card's 2.",
          wiki: "Redline Barrage", dropTable: false
        },
        {
          id: "undying-rampage", name: "Undying Rampage", image: "assets/images/undying-rampage.png",
          kind: "augment", type: "Inaros augment", rank: "Max rank 3",
          effect: "On Melee Kill, sacrifice <b>2% Max Health</b> to gain <b>+20% Melee Damage</b>. On Bleedout, the revive meter is refilled by the Health sacrificed.",
          source: "Arbiters of Hexis · The Perrin Sequence",
          rate: "25,000 Standing",
          rateDetail: "Arbiters of Hexis Rank 5 (Maxim) or Perrin Sequence Rank 5 (Partner).",
          note: "Stacks up to 40 times: +800% Melee Damage and -80% Max Health. Hotfix 45.0.3 fixed a stacking issue with the buff.",
          wiki: "Undying Rampage", dropTable: false
        },
        {
          id: "blazing-glory", name: "Blazing Glory", image: "assets/images/blazing-glory.png",
          kind: "augment", type: "Jade augment", rank: "Max rank 3",
          effect: "Glory on High kills grant <b>+10% Melee Heat Damage</b> per kill for 25s after Glory ends. While the buff is active, Melee kills grant <b>+10% Glory Fire Rate</b> per kill; using Melee ends Glory on High.",
          source: "Arbiters of Hexis · Red Veil",
          rate: "25,000 Standing",
          rateDetail: "Arbiters of Hexis Rank 5 (Maxim) or Red Veil Rank 5 (Exalted).",
          note: "Both bonuses stack up to +250%. The wiki notes the Melee Heat buff also grants a guaranteed Status Effect on hit.",
          wiki: "Blazing Glory", dropTable: false
        }
      ]
    },
    {
      id: "fornax-arcanes",
      index: "09",
      title: "Fornax Arcanes",
      kicker: "Steel Path Fornax · Helamek",
      noun: "arcanes",
      accent: "#76dfec",
      intro: "Four Arcanes from Steel Path Fornax Bounties; each has a 25% share of the Arcane reward. All four can also be bought from Helamek in the Elder Rustgarden for 5,000 Fornax Alliance Standing.",
      items: [
        {
          id: "arcane-transposition", name: "Arcane Transposition", image: "assets/images/arcane-transposition.png",
          kind: "arcane", type: "Warframe arcane", rank: "Max rank 5",
          effect: "While Health is above 1,000, convert 9 Health/s into <b>+6 Energy/s</b>.",
          source: "Steel Path Fornax Bounties · Helamek (Elder Rustgarden)",
          rate: "25% per Arcane roll · 5,000 Standing",
          rateDetail: "One of the four Fornax Arcanes from a Steel Path Fornax Bounty; or buy from Helamek for 5,000 Fornax Alliance Standing.",
          note: "Does not count as damage. Disabled at 1,000 or less Health, at full Energy, or during channeled abilities that block Energy regen.",
          wiki: "Arcane Transposition", dropTable: true
        },
        {
          id: "melee-scourge", name: "Melee Scourge", image: "assets/images/melee-scourge.png",
          kind: "arcane", type: "Melee arcane", rank: "Max rank 5",
          effect: "On Melee Hit: <b>15%</b> chance to apply <b>7</b> random Status Effects while Combo Count is below 5×.",
          source: "Steel Path Fornax Bounties · Helamek (Elder Rustgarden)",
          rate: "25% per Arcane roll · 5,000 Standing",
          rateDetail: "One of the four Fornax Arcanes from a Steel Path Fornax Bounty; or buy from Helamek for 5,000 Fornax Alliance Standing.",
          note: "Does not apply Tau, Bind, Marrow, or Rend. Can trigger on each hit and on some extra-hit effects.",
          wiki: "Melee Scourge", dropTable: true
        },
        {
          id: "secondary-dauntless", name: "Secondary Dauntless", image: "assets/images/secondary-dauntless.png",
          kind: "arcane", type: "Secondary arcane", rank: "Max rank 5",
          effect: "Consume <b>18 Overguard</b> per hit to increase the weapon's base damage by <b>200%</b> of the consumed Overguard (+36 base damage).",
          source: "Steel Path Fornax Bounties · Helamek (Elder Rustgarden)",
          rate: "25% per Arcane roll · 5,000 Standing",
          rateDetail: "One of the four Fornax Arcanes from a Steel Path Fornax Bounty; or buy from Helamek for 5,000 Fornax Alliance Standing.",
          note: "Requires a reliable Overguard source. The bonus is flat base damage per hit, not a percentage of the weapon's damage.",
          wiki: "Secondary Dauntless", dropTable: true
        },
        {
          id: "shotgun-chipflip", name: "Shotgun Chipflip", image: "assets/images/shotgun-chipflip.png",
          kind: "arcane", type: "Shotgun arcane", rank: "Max rank 5",
          effect: "Weak Point hits with 3 pellets: <b>+150% Critical Chance</b> for 5s. Non-Weak Point hits with 3 pellets: <b>+150% Critical Hit Damage</b> for 5s.",
          source: "Steel Path Fornax Bounties · Helamek (Elder Rustgarden)",
          rate: "25% per Arcane roll · 5,000 Standing",
          rateDetail: "One of the four Fornax Arcanes from a Steel Path Fornax Bounty; or buy from Helamek for 5,000 Fornax Alliance Standing.",
          note: "Completely reworked in Hotfix 45.0.4. The launch version (+200% Non-Weak Point Status Chance / +200% Weak Point Damage) and its recursive Gas interaction are gone. Lower ranks need more pellets, up to 8 at rank 0.",
          wiki: "Shotgun Chipflip", dropTable: true
        }
      ]
    },
    {
      id: "perita-arcanes",
      index: "10",
      title: "Perita Arcanes",
      kicker: "Perita missions · Catulast",
      noun: "arcanes",
      accent: "#8fe4ae",
      intro: "Four Arcanes from Perita mission rewards and Catulast's shop at the World-Seeder Oasis. Ooid (Sandstorm Survival), Coral (Harvest), and Basalt (Convoy) roll one Arcane at 2.22% / 7.55% / 13.33% on rotations A / B / C; Garnet (Ancient Thumper Assassination) rolls one at 12.50%.",
      items: [
        {
          id: "arcane-excision", name: "Arcane Excision", image: "assets/images/arcane-excision.png",
          kind: "arcane", type: "Warframe arcane", rank: "Max rank 5",
          effect: "On Ability Slash Damage: <b>+12% Health Regeneration/s</b> for 6s.",
          source: "Perita missions · Catulast (World-Seeder Oasis)",
          rate: "Up to 13.33% rotation C · 12.5% Garnet · 7,500 Standing",
          rateDetail: "Ooid / Coral / Basalt: 2.22% A, 7.55% B, 13.33% C. Garnet: 12.50%. Catulast: Rank 5 (Glaive-Friend), 7,500 Cleaving Glaive Standing.",
          note: "Heals a percentage of max Health per second. Only Warframe ability Slash damage triggers it (including Exalted Weapons), not regular weapon Slash. Hotfix 45.0.3 corrected a decimal bug that produced 200–1,200%/s; 12%/s is intended.",
          wiki: "Arcane Excision", dropTable: true
        },
        {
          id: "arcane-glacier", name: "Arcane Glacier", image: "assets/images/arcane-glacier.png",
          kind: "arcane", type: "Warframe arcane", rank: "Max rank 5",
          effect: "On Ability Cold Status: <b>+60% Ability Damage</b> to targets affected by Cold for 7s.",
          source: "Perita missions · Catulast (World-Seeder Oasis)",
          rate: "Up to 13.33% rotation C · 12.5% Garnet · 7,500 Standing",
          rateDetail: "Ooid / Coral / Basalt: 2.22% A, 7.55% B, 13.33% C. Garnet: 12.50%. Catulast: Rank 5 (Glaive-Friend), 7,500 Cleaving Glaive Standing.",
          note: "Only applies when an ability applies Cold. The bonus does not apply to Exalted Weapons.",
          wiki: "Arcane Glacier", dropTable: true
        },
        {
          id: "arcane-rapport", name: "Arcane Rapport", image: "assets/images/arcane-rapport.png",
          kind: "arcane", type: "Warframe arcane", rank: "Max rank 5",
          effect: "On Ability Blast Damage: <b>+300% Companion Weapon Damage</b> for 5s.",
          source: "Perita missions · Catulast (World-Seeder Oasis)",
          rate: "Up to 13.33% rotation C · 12.5% Garnet · 5,500 Standing",
          rateDetail: "Ooid / Coral / Basalt: 2.22% A, 7.55% B, 13.33% C. Garnet: 12.50%. Catulast: Rank 4 (Sump-Killer), 5,500 Cleaving Glaive Standing.",
          note: "Additive with Companion weapon base-damage mods; does not buff Duplex Bond clones.",
          wiki: "Arcane Rapport", dropTable: true
        },
        {
          id: "primary-darkshot", name: "Primary Darkshot", image: "assets/images/primary-darkshot.png",
          kind: "arcane", type: "Primary arcane", rank: "Max rank 5",
          effect: "While Invisible, damaging Overguard grants <b>+300% Critical Chance</b> for 24s.",
          source: "Perita missions · Catulast (World-Seeder Oasis)",
          rate: "Up to 13.33% rotation C · 12.5% Garnet · 5,500 Standing",
          rateDetail: "Ooid / Coral / Basalt: 2.22% A, 7.55% B, 13.33% C. Garnet: 12.50%. Catulast: Rank 4 (Sump-Killer), 5,500 Cleaving Glaive Standing.",
          note: "Primary weapons only; cannot be equipped on Archguns. Works best on frames that can stay invisible while shooting.",
          wiki: "Primary Darkshot", dropTable: true
        }
      ]
    },
    {
      id: "steel-arcanes",
      index: "11",
      title: "Tau Steel Path Arcanes",
      kicker: "Hokra Brothers · Tau Steel Path",
      noun: "arcanes",
      accent: "#ff9bb2",
      intro: "Five Arcanes dropped only by the Hokra Brothers in Tau Steel Path. Defeat one before it kills you to receive one Arcane (20% each) plus two Steel Essence.",
      items: [
        {
          id: "arcane-barricade", name: "Arcane Barricade", image: "assets/images/arcane-barricade.png",
          kind: "arcane", type: "Warframe arcane", rank: "Max rank 5",
          effect: "While an Exalted Weapon is equipped, set Damage Reduction to <b>70%</b>. Ignores other sources of Damage Reduction.",
          source: "Hokra Brothers · Tau Steel Path",
          rate: "20% from any Hokra Brother",
          rateDetail: "One of five Arcane drops (20% each) when you defeat Hokra-Zef, Hokra-Sten, Hokra-Vekk, Hokra-Skoth, or Hokra-Ruuv.",
          note: "Sets DR to 70% rather than adding to it: other DR sources such as Adaptation, Shatter Shield, or Null Star are ignored. Does not activate for pseudo-exalted weapons.",
          wiki: "Arcane Barricade", dropTable: true
        },
        {
          id: "arcane-investment", name: "Arcane Investment", image: "assets/images/arcane-investment.png",
          kind: "arcane", type: "Warframe arcane", rank: "Max rank 5",
          effect: "On Energy Pickup: <b>+12 max Energy</b> per orb, up to <b>+600</b>.",
          source: "Hokra Brothers · Tau Steel Path",
          rate: "20% from any Hokra Brother",
          rateDetail: "One of five Arcane drops (20% each) when you defeat Hokra-Zef, Hokra-Sten, Hokra-Vekk, Hokra-Skoth, or Hokra-Ruuv.",
          note: "Requires 50 Energy Orbs to reach +600. Does not benefit Hildryn or Lavos; Universal Orbs count as Energy Orbs.",
          wiki: "Arcane Investment", dropTable: true
        },
        {
          id: "arcane-thermodynamic", name: "Arcane Thermodynamic", image: "assets/images/arcane-thermodynamic.png",
          kind: "arcane", type: "Warframe arcane", rank: "Max rank 5",
          effect: "On Energy Pickup: <b>+24% Weapon Cold Damage</b>. On Health Pickup: <b>+24% Weapon Heat Damage</b>. Each stacks up to 10× for 20s (240% max each).",
          source: "Hokra Brothers · Tau Steel Path",
          rate: "20% from any Hokra Brother",
          rateDetail: "One of five Arcane drops (20% each) when you defeat Hokra-Zef, Hokra-Sten, Hokra-Vekk, Hokra-Skoth, or Hokra-Ruuv.",
          note: "Heat and Cold bonuses do not combine with each other or with existing weapon elements. Universal Orbs grant a stack of both; also applies to qualifying weapon-damage abilities.",
          wiki: "Arcane Thermodynamic", dropTable: true
        },
        {
          id: "magus-phase", name: "Magus Phase", image: "assets/images/magus-phase.png",
          kind: "arcane", type: "Operator arcane", rank: "Max rank 5",
          effect: "On Void Sling: each enemy passed through deals damage equal to <b>6% of max Health</b> per Impact stack on that enemy to other enemies within 15m.",
          source: "Hokra Brothers · Tau Steel Path",
          rate: "20% from any Hokra Brother",
          rateDetail: "One of five Arcane drops (20% each) when you defeat Hokra-Zef, Hokra-Sten, Hokra-Vekk, Hokra-Skoth, or Hokra-Ruuv.",
          note: "Apply Impact stacks before Void Slinging through the target; damage scales with the victim's max Health.",
          wiki: "Magus Phase", dropTable: true
        },
        {
          id: "secondary-targe", name: "Secondary Targe", image: "assets/images/secondary-targe.png",
          kind: "arcane", type: "Secondary arcane", rank: "Max rank 5",
          effect: "On Shield Break: for 3s, Weak Point kills restore <b>+48%</b> of max Shields.",
          source: "Hokra Brothers · Tau Steel Path",
          rate: "20% from any Hokra Brother",
          rateDetail: "One of five Arcane drops (20% each) when you defeat Hokra-Zef, Hokra-Sten, Hokra-Vekk, Hokra-Skoth, or Hokra-Ruuv.",
          note: "Wiki notes it counts Weak Point kills from any weapon while active, not only Secondaries. Cannot create Overshields and can refill Shields during shield gating.",
          wiki: "Secondary Targe", dropTable: true
        }
      ]
    }
  ]
};
