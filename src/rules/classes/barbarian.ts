import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Barbarian", level 1 features only. Barbarian's
// subclass (Path, SRD: Path of the Berserker) is chosen at level 3, out of
// scope for a level-1-only PHASE-02, so no subclass feature is listed here.
export const barbarian: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'barbarian',
  name: 'Barbarian',
  hitDie: 12,
  primaryAbility: ['STR'],
  savingThrowProficiencies: ['STR', 'CON'],
  armorProficiencies: ['light armor', 'medium armor', 'shields'],
  weaponProficiencies: ['simple weapons', 'martial weapons'],
  skillChoices: {
    count: 2,
    options: ['Animal Handling', 'Athletics', 'Intimidation', 'Nature', 'Perception', 'Survival'],
  },
  level1Features: ['Rage', 'Unarmored Defense'],
  // REQ-018: Fast Movement (+10 ft speed from level 5) is automatic and
  // numeric, so it feeds `calculateSpeed` directly instead of only being
  // mentioned as text here. Reckless Attack/Danger Sense/Extra Attack aren't
  // modeled (no attack-roll or advantage/disadvantage tracking), same as
  // every other unmodeled combat-action feature in this project.
  higherLevelFeatures: [
    { level: 2, features: ['Reckless Attack', 'Danger Sense'] },
    { level: 5, features: ['Extra Attack'] },
  ],
  speedBonus: { fromLevel: 5, amount: 10, sourceKey: 'fastMovement' },
  // REQ-028: Unarmored Defense (10 + DEX + CON while wearing no armor) is
  // automatic and numeric once PHASE-07 made "no armor" a real, chosen
  // state rather than the only possibility — `calculateArmorClass` applies
  // it whenever no armor is selected. Unlike Monk's version, a Barbarian
  // keeps this bonus even while using a shield (SRD explicitly says so).
  unarmoredDefenseAbility: 'CON',
}
