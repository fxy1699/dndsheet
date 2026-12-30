import { cantripIdsForClass, spellIdsForClass } from '../spells'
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
  spellcasterType: 'full',
  spellSelection: {
    // REQ-013/REQ-017 (closes BUG-002): the candidate pool is derived from
    // each spell's own `classes` tag (see `src/rules/spells/index.ts`)
    // instead of a hand-copied id list.
    cantrips: {
      count: { kind: 'fixed', base: 3, levelFourBonus: 1 },
      pool: cantripIdsForClass('wizard'),
    },
    spells: {
      // REQ-017: prepared = character level + INT modifier (minimum 1). The
      // project's "pool" doubles as the spellbook contents (REQ-013
      // simplification: selecting from the full class spell list, not a
      // separately-tracked growing spellbook).
      count: { kind: 'levelPlusAbilityModifier' },
      pool: spellIdsForClass('wizard'),
    },
  },
}
