/* The players' quick reference. Short reminders in our own words; page numbers are for the core rulebook, second edition.
   The Loremaster chooses which of these show on phones: Guide tab, "Players' quick reference". */
var QUICK_REF = (function () {
  function li(a) { return "<ul>" + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; }
  return [
    { id: "dice", t: "Rolling dice", b: li([
      "Roll the <b>Feat die</b> (12 sides) and as many <b>Success dice</b> (6 sides) as your rank. Add them up.",
      "Match or beat your <b>Target Number</b>, which is 20 minus the Attribute.",
      "<b>\u16a0</b> always succeeds. The <b>Eye</b> counts as 0.",
      "Each <b>6</b> is a Tengwar. If you succeed, each one makes it better.",
      "<b>Favoured:</b> roll two Feat dice, keep the better. <b>Ill-favoured:</b> keep the worse."]) },
    { id: "hope", t: "Hope and helping", b: li([
      "Spend <b>1 Hope</b> before you roll to gain <b>1d</b>.",
      "If one of your Distinctive Features fits, you are <b>Inspired</b>: that Hope gives <b>2d</b>.",
      "Help a friend's roll by spending 1 of your own Hope: they gain 1d, or 2d if they are your Fellowship Focus.",
      "When the Company rests, agree together to spend <b>Fellowship points</b> to win back Hope."]) },
    { id: "extra", t: "Spending Tengwar on skills", b: "<p>When you succeed, each 6 can buy one of these:</p>" + li([
      "<b>Help out:</b> cancel a friend's failure at the same task",
      "<b>More success:</b> count as an extra success", "<b>Insight:</b> learn something more",
      "<b>Quietly:</b> without drawing attention", "<b>Faster:</b> in about half the time", "<b>Wider:</b> affect more people"]) },
    { id: "state", t: "Weary, Miserable, Wounded", b: li([
      "<b>Weary</b> when your Endurance is no more than your Load and Fatigue. Success dice showing 1, 2 or 3 count as 0.",
      "<b>Miserable</b> when your Shadow is at least your Hope. An Eye always fails.",
      "<b>Wounded</b> once: you recover slowly. A second Wound leaves you dying."]) },
    { id: "fight", t: "How a fight goes", b: "<ol><li><b>Opening volleys:</b> before anyone closes in, most fighters get a shot with a bow or a thrown spear. Heroes go first. A shield's Parry counts double.</li><li><b>Stances:</b> everyone picks one at the start of each round.</li><li><b>Engagement:</b> fighters up close are paired off. Three foes at most on one hero, or two large ones.</li><li><b>Heroes act,</b> Forward first and Rearward last. Then the foes.</li></ol><p>On your turn: one main action, such as an attack or a combat task, and one quick one, such as drawing a weapon.</p>" },
    { id: "stance", t: "Stances and combat tasks", b: li([
      "<b>Forward:</b> your attacks gain 1d, and so do close attacks on you. Task: <b>Intimidate Foe</b> (Awe).",
      "<b>Open:</b> no change. Task: <b>Rally Comrades</b> (Enhearten).",
      "<b>Defensive:</b> close attacks on you lose 1d. Yours lose 1d for each foe on you. Task: <b>Protect Companion</b> (Athletics).",
      "<b>Rearward:</b> bows and thrown spears only. Two friends must be fighting up close for each hero back here. Task: <b>Prepare Shot</b> (Scan)."]) },
    { id: "blow", t: "Hitting a foe", b: "<p>Target Number: your Strength TN plus the foe's Parry. A hit takes off your weapon's Damage. A <b>10</b> or <b>\u16a0</b> on the Feat die is a <b>Piercing Blow</b>.</p><p>Each Tengwar buys one of these:</p>" + li([
      "<b>Heavy Blow:</b> extra damage equal to your Strength (1 more if two-handed)",
      "<b>Fend Off:</b> Parry this round, +1 axe or brawling, +2 sword, +3 spear",
      "<b>Pierce:</b> raise the Feat die, +1 sword, +2 bow, +3 spear, up to 10",
      "<b>Shield Thrust:</b> if your Strength beats its Level, it loses 1d this round"]) },
    { id: "hurt", t: "When you are hit", b: li([
      "Once a round you can be <b>knocked back</b>: lose half, rounded up, and spend your next main action recovering.",
      "<b>Piercing Blow:</b> roll the Feat die and your armour dice against the Injury number. Fail and you are Wounded.",
      "<b>How bad?</b> Roll a Feat die. \u16a0: gone soon after the fight. A number: that many days. Eye: you are dying.",
      "<b>At 0 Endurance</b> you pass out, and wake after about an hour with 1.",
      "<b>Dying:</b> someone must pass a Healing roll within about an hour."]) },
    { id: "rest", t: "Resting and healing", b: li([
      "<b>Short rest,</b> once a day, an hour or so: regain Endurance equal to Strength. Nothing if Wounded.",
      "<b>A night's sleep:</b> all your Endurance, or your Strength if Wounded.",
      "<b>Somewhere safe:</b> also lose 1 Fatigue.",
      "<b>Healing</b> roll on a Wound: 1 day sooner, and 1 more for each Tengwar. One success per Wound."]) },
    { id: "shadow", t: "Shadow", b: li([
      "<b>Dread:</b> resist with Valour. <b>Greed</b> and <b>Sorcery:</b> resist with Wisdom. A success cancels 1, and 1 more for each Tengwar.",
      "<b>Misdeeds</b> can't be resisted. Your Loremaster should warn you first.",
      "<b>Shadow equal to your maximum Hope:</b> every roll is Ill-favoured until you have a bout of madness.",
      "<b>Harden your will</b> before it gets that far: swap all your Shadow for 1 permanent Scar."]) },
    { id: "council", t: "Councils", b: "<ol><li>Agree what you are asking for. It needs <b>3</b>, <b>6</b> or <b>9</b> successes.</li><li>One person <b>introduces</b> you with Awe, Courtesy or Riddle. That sets how many attempts you get.</li><li>Everyone talks. Enhearten, Insight, Persuade, Riddle and Song all help. Each Tengwar is an extra success.</li></ol>" },
    { id: "journey", t: "Journeys", b: li([
      "<b>Guide</b> rolls Travel to see how far you get. <b>Scout</b> uses Explore, <b>Look-out</b> Awareness, <b>Hunter</b> Hunting.",
      "Events give everyone Fatigue. Whoever is the target makes the roll.",
      "<b>When you arrive:</b> your mount takes some Fatigue off, then a Travel roll removes 1, and 1 more for each Tengwar."]) },
    { id: "song", t: "Songs", b: "<p>If the Company has a fitting song, one hero or more can sing it with a <b>Song</b> roll. If you succeed, you ignore being Weary for the whole journey, council or fight. In a fight it is a quick action. Each song works once per adventure (p. 123).</p>" },
    { id: "fellow", t: "Fellowship Phase", b: li([
      "Regain Hope equal to your Heart (Rangers: half), or all of it at Yule.",
      "Spend <b>Skill points</b> on skills and <b>Adventure points</b> on weapons, Valour or Wisdom: one rank in each at most, and Valour or Wisdom, not both.",
      "Pick an undertaking. Your Callings may give the Company a free one."]) }
  ];
})();
