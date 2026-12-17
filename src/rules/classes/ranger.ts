import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Ranger", level 1 features only. Ranger's subclass
// (Ranger Archetype, SRD: Hunter) is chosen at level 3, out of scope for a
// level-1-only PHASE-02, so no subclass feature is listed here.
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
}
