import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Ranger", level 1 features only. Ranger's subclass
// (Ranger Archetype, SRD: Hunter) is chosen at level 3, out of scope for a
// level-1-only PHASE-02, so no subclass feature is listed here.
// PHASE-04 (REQ-017): Ranger gains Spellcasting at level 2 (half-caster), so
// `spellcastingAbility`/`spellSelection` only apply from level 2 up.
export const ranger: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'ranger',
  name: 'Ranger',
  hitDie: 10,
  primaryAbility: ['DEX', 'WIS'],
  savingThrowProficiencies: ['STR', 'DEX'],
  armorProficiencies: ['light armor', 'medium armor', 'shields'],
  weaponProficiencies: ['simple weapons', 'martial weapons'],
  skillChoices: {
    count: 3,
    options: [
      'Animal Handling',
      'Athletics',
      'Insight',
      'Investigation',
      'Nature',
      'Perception',
      'Stealth',
      'Survival',
    ],
  },
  level1Features: ['Favored Enemy', 'Natural Explorer'],
  // REQ-018: Fighting Style is a player choice that doesn't change any
  // currently-tracked value (no attack-roll system to apply it to), so it
  // stays plain text; Extra Attack isn't modeled either.
  higherLevelFeatures: [
    { level: 2, features: ['Spellcasting', 'Fighting Style'] },
    { level: 3, features: ['Primeval Awareness'] },
    { level: 5, features: ['Extra Attack'] },
  ],
  spellcastingAbility: 'WIS',
  spellcasterType: 'half',
  spellSelection: {
    spells: {
      // REQ-017: SRD "Spells Known" table, levels 1~5 (0 at level 1, Ranger
      // has no Spellcasting feature until level 2).
      count: { kind: 'knownByLevel', byLevel: [0, 2, 3, 3, 4] },
      pool: [
        'alarm',
        'animal-friendship',
        'cure-wounds',
        'detect-magic',
        'detect-poison-and-disease',
        'fog-cloud',
        'goodberry',
        'hunters-mark',
        'jump',
        'longstrider',
        'speak-with-animals',
        'animal-messenger',
        'barkskin',
        'darkvision',
        'find-traps',
        'lesser-restoration',
        'locate-animals-or-plants',
        'locate-object',
        'pass-without-trace',
        'protection-from-poison',
        'silence',
        'spike-growth',
      ],
    },
  },
}
