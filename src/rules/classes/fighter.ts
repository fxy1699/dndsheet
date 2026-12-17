import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Fighter", level 1 features only. Fighter's subclass
// (Martial Archetype, SRD: Champion) is chosen at level 3, out of scope for
// a level-1-only PHASE-02, so no subclass feature is listed here.
export const fighter: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'fighter',
  name: 'Fighter',
  hitDie: 10,
  primaryAbility: ['STR', 'DEX'],
  savingThrowProficiencies: ['STR', 'CON'],
  armorProficiencies: ['all armor', 'shields'],
  weaponProficiencies: ['simple weapons', 'martial weapons'],
  skillChoices: {
    count: 2,
    options: [
      'Acrobatics',
      'Animal Handling',
      'Athletics',
      'History',
      'Insight',
      'Intimidation',
      'Perception',
      'Survival',
    ],
  },
  level1Features: ['Fighting Style', 'Second Wind'],
}
