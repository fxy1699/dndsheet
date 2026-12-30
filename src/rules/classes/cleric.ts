import { cantripIdsForClass, spellIdsForClass } from '../spells'
import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Cleric". Cleric chooses its subclass (Divine Domain)
// at level 1 (REQ-021); its features now live in ../subclasses/life-domain.ts
// instead of being baked into this class's own feature lists.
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
  level1Features: ['Spellcasting'],
  // REQ-018: Channel Divinity isn't modeled (limited-use resource, no
  // resource tracking); Destroy Undead isn't a numeric feature on this sheet.
  higherLevelFeatures: [
    { level: 2, features: ['Channel Divinity'] },
    { level: 5, features: ['Destroy Undead'] },
  ],
  spellcastingAbility: 'WIS',
  spellcasterType: 'full',
  spellSelection: {
    // REQ-013/REQ-017 (closes BUG-002): the candidate pool is derived from
    // each spell's own `classes` tag (see `src/rules/spells/index.ts`)
    // instead of a hand-copied id list.
    cantrips: {
      count: { kind: 'fixed', base: 3, levelFourBonus: 1 },
      pool: cantripIdsForClass('cleric'),
    },
    spells: {
      // REQ-017: prepared = character level + WIS modifier (minimum 1).
      count: { kind: 'levelPlusAbilityModifier' },
      pool: spellIdsForClass('cleric'),
    },
  },
}
