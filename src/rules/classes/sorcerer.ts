import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Sorcerer". Sorcerer chooses its subclass (Sorcerous
// Origin) at level 1, so the SRD's only Sorcerous Origin (Draconic
// Bloodline) level-1 features are included here, unlike classes whose
// subclass is chosen at a later level.
export const sorcerer: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'sorcerer',
  name: 'Sorcerer',
  hitDie: 6,
  primaryAbility: ['CHA'],
  savingThrowProficiencies: ['CON', 'CHA'],
  armorProficiencies: [],
  weaponProficiencies: ['daggers', 'darts', 'slings', 'quarterstaffs', 'light crossbows'],
  skillChoices: {
    count: 2,
    options: ['Arcana', 'Deception', 'Insight', 'Intimidation', 'Persuasion', 'Religion'],
  },
  level1Features: [
    'Spellcasting',
    'Sorcerous Origin (Draconic Bloodline)',
    'Dragon Ancestor (from Draconic Bloodline)',
    'Draconic Resilience (from Draconic Bloodline)',
  ],
  spellcastingAbility: 'CHA',
}
