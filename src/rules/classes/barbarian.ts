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
}
