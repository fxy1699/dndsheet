import { ALL_SKILLS } from '../skills'
import { cantripIdsForClass, spellIdsForClass } from '../spells'
import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Bard", level 1 features only (no subclass yet;
// Bard subclasses are chosen at level 3, out of scope for a level-1-only PHASE-01/PHASE-02).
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
  skillChoices: { count: 3, options: ALL_SKILLS },
  toolChoices: { count: 3, options: ['musical instrument'] },
  level1Features: ['Spellcasting', 'Bardic Inspiration (d6)'],
  // REQ-018: Jack of All Trades (from level 2) is automatic and numeric, so
  // it feeds `calculateSkillCheck` directly instead of only being mentioned
  // as text here. Expertise (level 3, choose 2 skills, double their
  // proficiency bonus) is now modeled via the `expertise` field below
  // (REQ-026, closes BUG-003) instead of only being mentioned here as text.
  // Song of Rest isn't modeled (no resting mechanic); Font of Inspiration
  // isn't a numeric feature.
  higherLevelFeatures: [
    { level: 2, features: ['Song of Rest (d6)'] },
    { level: 3, features: ['Expertise'] },
    { level: 5, features: ['Bardic Inspiration (d8)', 'Font of Inspiration'] },
  ],
  jackOfAllTrades: { fromLevel: 2 },
  expertise: { fromLevel: 3, count: 2 },
  spellcastingAbility: 'CHA',
  spellcasterType: 'full',
  spellSelection: {
    // REQ-013/REQ-017 (closes BUG-002): the candidate pool is derived from
    // each spell's own `classes` tag (see `src/rules/spells/index.ts`)
    // instead of a hand-copied id list — adding a new spell to Bard's list
    // now only means tagging that spell with `'bard'`, not editing this file.
    cantrips: {
      count: { kind: 'fixed', base: 2, levelFourBonus: 1 },
      pool: cantripIdsForClass('bard'),
    },
    spells: {
      // REQ-017: SRD "Spells Known" table, levels 1~5.
      count: { kind: 'knownByLevel', byLevel: [4, 5, 6, 7, 8] },
      pool: spellIdsForClass('bard'),
    },
  },
}
