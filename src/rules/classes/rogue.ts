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
  // REQ-018: Sneak Attack's die size scales with level (1d6 at 1~2, 2d6 at
  // 3~4, 3d6 at 5) — automatic and numeric, so `deriveCharacterSheet`
  // computes and surfaces the current die size instead of this static list
  // naming it without a number. Expertise (choose 2 skills, double their
  // proficiency bonus) is a player choice that changes a displayed skill
  // check value; this project doesn't support that kind of choice yet
  // (REQ-018, see BUG-003), so it stays a plain-text mention with no number.
  level1Features: ["Thieves' Tools proficiency", 'Expertise', "Thieves' Cant"],
  // Cunning Action/Uncanny Dodge aren't modeled (no action-economy or
  // reaction-damage tracking), same as every other unmodeled combat-action
  // feature in this project.
  higherLevelFeatures: [
    { level: 2, features: ['Cunning Action'] },
    { level: 5, features: ['Uncanny Dodge'] },
  ],
}
