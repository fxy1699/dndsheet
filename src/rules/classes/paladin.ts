import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Paladin", level 1 features only. Paladin's subclass
// (Sacred Oath, SRD: Oath of Devotion) is chosen at level 3, out of scope
// for a level-1-only PHASE-02, so no subclass feature is listed here.
// PHASE-04 (REQ-017): Paladin gains Spellcasting at level 2 (half-caster),
// so `spellcastingAbility`/`spellSelection` only apply from level 2 up.
export const paladin: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'paladin',
  name: 'Paladin',
  hitDie: 10,
  primaryAbility: ['STR', 'CHA'],
  savingThrowProficiencies: ['WIS', 'CHA'],
  armorProficiencies: ['all armor', 'shields'],
  weaponProficiencies: ['simple weapons', 'martial weapons'],
  skillChoices: {
    count: 2,
    options: ['Athletics', 'Insight', 'Intimidation', 'Medicine', 'Persuasion', 'Religion'],
  },
  level1Features: ['Divine Sense', 'Lay on Hands'],
  // REQ-018: Divine Smite/Extra Attack aren't modeled (no attack-roll or
  // extra-damage tracking); Divine Health isn't a numeric feature.
  higherLevelFeatures: [
    { level: 2, features: ['Spellcasting', 'Divine Smite'] },
    { level: 3, features: ['Divine Health'] },
    { level: 5, features: ['Extra Attack'] },
  ],
  spellcastingAbility: 'CHA',
  spellcasterType: 'half',
  spellSelection: {
    spells: {
      // REQ-017: prepared = floor(paladin level / 2) + CHA modifier (minimum
      // 1), confirmed directly from the SRD text — distinct from the full
      // caster formula (no half-level rounding there).
      count: { kind: 'halfLevelPlusAbilityModifier' },
      pool: [
        'bless',
        'command',
        'cure-wounds',
        'detect-evil-and-good',
        'detect-magic',
        'detect-poison-and-disease',
        'divine-favor',
        'heroism',
        'protection-from-evil-and-good',
        'purify-food-and-drink',
        'shield-of-faith',
        'aid',
        'branding-smite',
        'find-steed',
        'lesser-restoration',
        'locate-object',
        'magic-weapon',
        'protection-from-poison',
        'zone-of-truth',
      ],
    },
  },
}
