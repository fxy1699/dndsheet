import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Monk", level 1 features only. Monk's subclass
// (Monastic Tradition, SRD: Way of the Open Hand) is chosen at level 3, out
// of scope for a level-1-only PHASE-02, so no subclass feature is listed here.
export const monk: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'monk',
  name: 'Monk',
  hitDie: 8,
  primaryAbility: ['DEX', 'WIS'],
  savingThrowProficiencies: ['STR', 'DEX'],
  armorProficiencies: [],
  weaponProficiencies: ['simple weapons', 'shortswords'],
  skillChoices: {
    count: 2,
    options: ['Acrobatics', 'Athletics', 'History', 'Insight', 'Religion', 'Stealth'],
  },
  toolChoices: { count: 1, options: ["artisan's tools", 'musical instrument'] },
  level1Features: ['Unarmored Defense', 'Martial Arts'],
}
