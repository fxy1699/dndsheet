import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Cleric". Cleric chooses its subclass (Divine Domain)
// at level 1, so the SRD's only Divine Domain (Life Domain) level-1 features
// are included here, unlike classes whose subclass is chosen at a later level.
export const cleric: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'cleric',
  name: 'Cleric',
  hitDie: 8,
  primaryAbility: ['WIS'],
  savingThrowProficiencies: ['WIS', 'CHA'],
  armorProficiencies: ['light armor', 'medium armor', 'shields'],
  weaponProficiencies: ['simple weapons'],
  skillChoices: {
    count: 2,
    options: ['History', 'Insight', 'Medicine', 'Persuasion', 'Religion'],
  },
  level1Features: [
    'Spellcasting',
    'Divine Domain (Life Domain)',
    'Bonus Proficiency (heavy armor, from Life Domain)',
    'Disciple of Life (from Life Domain)',
  ],
  spellcastingAbility: 'WIS',
}
