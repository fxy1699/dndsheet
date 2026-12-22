import { ALL_SKILLS } from '../skills'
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
  // proficiency bonus) is a player choice that changes a displayed skill
  // check value; this project doesn't support that kind of choice yet
  // (REQ-018, see BUG-003), so it stays plain text with no number. Song of
  // Rest isn't modeled (no resting mechanic); Font of Inspiration isn't a
  // numeric feature.
  higherLevelFeatures: [
    { level: 2, features: ['Song of Rest (d6)'] },
    { level: 3, features: ['Expertise'] },
    { level: 5, features: ['Bardic Inspiration (d8)', 'Font of Inspiration'] },
  ],
  jackOfAllTrades: { fromLevel: 2 },
  spellcastingAbility: 'CHA',
  spellcasterType: 'full',
  spellSelection: {
    cantrips: {
      count: { kind: 'fixed', base: 2, levelFourBonus: 1 },
      pool: [
        'dancing-lights',
        'light',
        'mage-hand',
        'mending',
        'message',
        'minor-illusion',
        'prestidigitation',
        'true-strike',
        'vicious-mockery',
      ],
    },
    spells: {
      // REQ-017: SRD "Spells Known" table, levels 1~5.
      count: { kind: 'knownByLevel', byLevel: [4, 5, 6, 7, 8] },
      pool: [
        'animal-friendship',
        'bane',
        'charm-person',
        'comprehend-languages',
        'cure-wounds',
        'detect-magic',
        'disguise-self',
        'faerie-fire',
        'feather-fall',
        'healing-word',
        'heroism',
        'hideous-laughter',
        'identify',
        'illusory-script',
        'longstrider',
        'silent-image',
        'sleep',
        'speak-with-animals',
        'thunderwave',
        'unseen-servant',
        'animal-messenger',
        'blindness-deafness',
        'calm-emotions',
        'detect-thoughts',
        'enhance-ability',
        'enthrall',
        'heat-metal',
        'hold-person',
        'invisibility',
        'knock',
        'lesser-restoration',
        'locate-animals-or-plants',
        'locate-object',
        'magic-mouth',
        'see-invisibility',
        'shatter',
        'silence',
        'suggestion',
        'zone-of-truth',
        'bestow-curse',
        'clairvoyance',
        'dispel-magic',
        'fear',
        'glyph-of-warding',
        'hypnotic-pattern',
        'major-image',
        'nondetection',
        'plant-growth',
        'sending',
        'speak-with-dead',
        'speak-with-plants',
        'stinking-cloud',
        'tiny-hut',
        'tongues',
      ],
    },
  },
}
