import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Warlock". Warlock chooses its subclass
// (Otherworldly Patron) at level 1, so the SRD's only Otherworldly Patron
// (The Fiend) level-1 feature is included here, unlike classes whose
// subclass is chosen at a later level.
export const warlock: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'warlock',
  name: 'Warlock',
  hitDie: 8,
  primaryAbility: ['CHA'],
  savingThrowProficiencies: ['WIS', 'CHA'],
  armorProficiencies: ['light armor'],
  weaponProficiencies: ['simple weapons'],
  skillChoices: {
    count: 2,
    options: [
      'Arcana',
      'Deception',
      'History',
      'Intimidation',
      'Investigation',
      'Nature',
      'Religion',
    ],
  },
  level1Features: [
    'Otherworldly Patron (The Fiend)',
    "Dark One's Blessing (from The Fiend)",
    'Pact Magic',
  ],
  // REQ-018: Eldritch Invocations/Pact Boon are player choices, but neither
  // changes any value this sheet currently tracks (e.g. Agonizing Blast adds
  // a cantrip damage bonus this project doesn't display at all), so they
  // stay plain text rather than being registered as a deferred calculation
  // gap — there's no tracked field they're missing from.
  higherLevelFeatures: [
    { level: 2, features: ['Eldritch Invocations'] },
    { level: 3, features: ['Pact Boon'] },
  ],
  spellcastingAbility: 'CHA',
  // 'full': Pact Magic's slot structure differs (all slots upgrade to the
  // highest level instead of stacking per level), but its max-spell-level-
  // by-character-level curve happens to match the full-caster curve within
  // levels 1~5 (TASK-030 research), and this project doesn't track slots at
  // all (REQ-013: static display only), so it needs no special-casing here.
  spellcasterType: 'full',
  spellSelection: {
    cantrips: {
      count: { kind: 'fixed', base: 2, levelFourBonus: 1 },
      pool: [
        'chill-touch',
        'eldritch-blast',
        'mage-hand',
        'minor-illusion',
        'poison-spray',
        'prestidigitation',
        'true-strike',
      ],
    },
    spells: {
      // REQ-017: SRD "Spells Known" table, levels 1~5.
      count: { kind: 'knownByLevel', byLevel: [2, 3, 4, 5, 6] },
      pool: [
        'charm-person',
        'comprehend-languages',
        'expeditious-retreat',
        'hellish-rebuke',
        'illusory-script',
        'protection-from-evil-and-good',
        'unseen-servant',
        'darkness',
        'enthrall',
        'hold-person',
        'invisibility',
        'mirror-image',
        'misty-step',
        'ray-of-enfeeblement',
        'shatter',
        'spider-climb',
        'suggestion',
        'counterspell',
        'dispel-magic',
        'fear',
        'fly',
        'gaseous-form',
        'hypnotic-pattern',
        'magic-circle',
        'major-image',
        'remove-curse',
        'tongues',
        'vampiric-touch',
      ],
    },
  },
}
