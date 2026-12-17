import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Paladin", level 1 features only. Paladin's subclass
// (Sacred Oath, SRD: Oath of Devotion) is chosen at level 3, out of scope
// for a level-1-only PHASE-02, so no subclass feature is listed here.
export const paladin: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'paladin',
  name: 'Paladin',
  hitDie: 10,
  primaryAbility: ['STR', 'CHA'],
  savingThrowProficiencies: ['WIS', 'CHA'],
  armorProficiencies: ['all armor', 'shields'],
  weaponProficiencies: ['simple weapons', 'martial weapons'],
  skillChoices: {
    count: 2,
    options: ['Athletics', 'Insight', 'Intimidation', 'Medicine', 'Persuasion', 'Religion'],
  },
  level1Features: ['Divine Sense', 'Lay on Hands'],
}
