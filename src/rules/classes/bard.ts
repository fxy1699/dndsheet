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
  spellcastingAbility: 'CHA',
  spellSelection: {
    cantrips: {
      count: 2,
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
    level1: {
      count: 4,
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
      ],
    },
  },
}
