import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Wizard", level 1 features only. Wizard's subclass
// (Arcane Tradition, SRD: School of Evocation) is chosen at level 2, out of
// scope for a level-1-only PHASE-02, so no subclass feature is listed here.
export const wizard: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'wizard',
  name: 'Wizard',
  hitDie: 6,
  primaryAbility: ['INT'],
  savingThrowProficiencies: ['INT', 'WIS'],
  armorProficiencies: [],
  weaponProficiencies: ['daggers', 'darts', 'slings', 'quarterstaffs', 'light crossbows'],
  skillChoices: {
    count: 2,
    options: ['Arcana', 'History', 'Insight', 'Investigation', 'Medicine', 'Religion'],
  },
  level1Features: ['Spellcasting', 'Arcane Recovery'],
  spellcastingAbility: 'INT',
}
