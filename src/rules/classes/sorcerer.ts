import { cantripIdsForClass, spellIdsForClass } from '../spells'
import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Sorcerer". Sorcerer chooses its subclass (Sorcerous
// Origin) at level 1 (REQ-021); its features now live in
// ../subclasses/draconic-bloodline.ts instead of being baked into this
// class's own feature lists.
export const sorcerer: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'sorcerer',
  name: 'Sorcerer',
  hitDie: 6,
  primaryAbility: ['CHA'],
  savingThrowProficiencies: ['CON', 'CHA'],
  armorProficiencies: [],
  weaponProficiencies: ['daggers', 'darts', 'slings', 'quarterstaffs', 'light crossbows'],
  skillChoices: {
    count: 2,
    options: ['Arcana', 'Deception', 'Insight', 'Intimidation', 'Persuasion', 'Religion'],
  },
  level1Features: ['Spellcasting'],
  // REQ-018: Font of Magic isn't modeled (sorcery points resource, no
  // resource tracking). Metamagic (choose metamagic options that modify how
  // spells are cast) is now modeled via the `metamagic` field below
  // (REQ-027, closes BUG-004) — the chosen options are shown as plain text,
  // since none of them change any value this project tracks.
  higherLevelFeatures: [
    { level: 2, features: ['Font of Magic'] },
    { level: 3, features: ['Metamagic'] },
  ],
  metamagic: {
    fromLevel: 3,
    count: 2,
    options: [
      'Careful Spell',
      'Distant Spell',
      'Empowered Spell',
      'Extended Spell',
      'Heightened Spell',
      'Quickened Spell',
      'Subtle Spell',
      'Twinned Spell',
    ],
  },
  spellcastingAbility: 'CHA',
  spellcasterType: 'full',
  spellSelection: {
    // REQ-013/REQ-017 (closes BUG-002): the candidate pool is derived from
    // each spell's own `classes` tag (see `src/rules/spells/index.ts`)
    // instead of a hand-copied id list.
    cantrips: {
      count: { kind: 'fixed', base: 4, levelFourBonus: 1 },
      pool: cantripIdsForClass('sorcerer'),
    },
    spells: {
      // REQ-017: SRD "Spells Known" table, levels 1~5.
      count: { kind: 'knownByLevel', byLevel: [2, 3, 4, 5, 6] },
      pool: spellIdsForClass('sorcerer'),
    },
  },
}
