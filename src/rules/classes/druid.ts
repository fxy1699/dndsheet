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
}
