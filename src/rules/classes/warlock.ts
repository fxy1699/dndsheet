import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Warlock". Warlock chooses its subclass
// (Otherworldly Patron) at level 1, so the SRD's only Otherworldly Patron
// (The Fiend) level-1 feature is included here, unlike classes whose
// subclass is chosen at a later level.
export const warlock: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'warlock',
  name: 'Warlock',
  hitDie: 8,
  primaryAbility: ['CHA'],
  savingThrowProficiencies: ['WIS', 'CHA'],
  armorProficiencies: ['light armor'],
  weaponProficiencies: ['simple weapons'],
  skillChoices: {
    count: 2,
    options: [
      'Arcana',
      'Deception',
      'History',
      'Intimidation',
      'Investigation',
      'Nature',
      'Religion',
    ],
  },
  level1Features: [
    'Otherworldly Patron (The Fiend)',
    "Dark One's Blessing (from The Fiend)",
    'Pact Magic',
  ],
  spellcastingAbility: 'CHA',
}
