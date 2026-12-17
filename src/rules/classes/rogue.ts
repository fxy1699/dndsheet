import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Rogue", level 1 features only. Rogue's subclass
// (Roguish Archetype, SRD: Thief) is chosen at level 3, out of scope for a
// level-1-only PHASE-02, so no subclass feature is listed here. Automatic
// thieves' tools proficiency is not a player choice, so it is recorded as a
// level-1 feature rather than a toolChoices entry.
export const rogue: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'rogue',
  name: 'Rogue',
  hitDie: 8,
  primaryAbility: ['DEX'],
  savingThrowProficiencies: ['DEX', 'INT'],
  armorProficiencies: ['light armor'],
  weaponProficiencies: ['simple weapons', 'hand crossbows', 'longswords', 'rapiers', 'shortswords'],
  skillChoices: {
    count: 4,
    options: [
      'Acrobatics',
      'Athletics',
      'Deception',
      'Insight',
      'Intimidation',
      'Investigation',
      'Perception',
      'Performance',
      'Persuasion',
      'Sleight of Hand',
      'Stealth',
    ],
  },
  level1Features: ["Thieves' Tools proficiency", 'Expertise', 'Sneak Attack', "Thieves' Cant"],
}
