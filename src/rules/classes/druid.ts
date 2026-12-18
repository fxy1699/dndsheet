import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Druid", level 1 features only. Druid's subclass
// (Druid Circle, SRD: Circle of the Land) is chosen at level 2, out of scope
// for a level-1-only PHASE-02, so no subclass feature is listed here.
export const druid: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'druid',
  name: 'Druid',
  hitDie: 8,
  primaryAbility: ['WIS'],
  savingThrowProficiencies: ['INT', 'WIS'],
  armorProficiencies: ['light armor', 'medium armor (nonmetal only)', 'shields (nonmetal only)'],
  weaponProficiencies: [
    'clubs',
    'daggers',
    'darts',
    'javelins',
    'maces',
    'quarterstaffs',
    'scimitars',
    'sickles',
    'slings',
    'spears',
  ],
  skillChoices: {
    count: 2,
    options: [
      'Arcana',
      'Animal Handling',
      'Insight',
      'Medicine',
      'Nature',
      'Perception',
      'Religion',
      'Survival',
    ],
  },
  level1Features: ['Druidic', 'Spellcasting'],
  spellcastingAbility: 'WIS',
  spellSelection: {
    cantrips: {
      count: 2,
      pool: [
        'druidcraft',
        'guidance',
        'mending',
        'poison-spray',
        'produce-flame',
        'resistance',
        'shillelagh',
      ],
    },
    level1: {
      count: { base: 1, scalesWithAbilityModifier: true },
      pool: [
        'animal-friendship',
        'charm-person',
        'create-or-destroy-water',
        'cure-wounds',
        'detect-magic',
        'detect-poison-and-disease',
        'entangle',
        'faerie-fire',
        'fog-cloud',
        'goodberry',
        'healing-word',
        'jump',
        'longstrider',
        'purify-food-and-drink',
        'speak-with-animals',
        'thunderwave',
      ],
    },
  },
}
