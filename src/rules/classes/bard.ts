import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Bard", level 1 features only (no subclass yet;
// Bard subclasses are chosen at level 3, out of scope for a level-1-only PHASE-01).
const FULL_SKILL_LIST = [
  'Acrobatics',
  'Animal Handling',
  'Arcana',
  'Athletics',
  'Deception',
  'History',
  'Insight',
  'Intimidation',
  'Investigation',
  'Medicine',
  'Nature',
  'Perception',
  'Performance',
  'Persuasion',
  'Religion',
  'Sleight of Hand',
  'Stealth',
  'Survival',
]

export const bard: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'bard',
  name: 'Bard',
  hitDie: 8,
  primaryAbility: ['CHA'],
  savingThrowProficiencies: ['DEX', 'CHA'],
  armorProficiencies: ['light armor'],
  weaponProficiencies: ['simple weapons', 'hand crossbows', 'longswords', 'rapiers', 'shortswords'],
  skillChoices: { count: 3, options: FULL_SKILL_LIST },
  toolChoices: { count: 3, options: ['musical instrument'] },
  level1Features: ['Spellcasting', 'Bardic Inspiration (d6)'],
}
