import { describe, expect, it } from 'vitest'
import type { AbilityKey } from '../../rules/types'
import { createDefaultDraft } from './types'
import { validateDraft } from './validation'

describe('validateDraft spell selection (REQ-013)', () => {
  it('flags a known-caster (bard) as incomplete until both pools are filled', () => {
    const validation = validateDraft(createDefaultDraft()) // level 1 bard: 2 cantrips, 4 known spells
    expect(validation.missingCantripCount).toBe(2)
    expect(validation.missingSpellCount).toBe(4)
    expect(validation.isValid).toBe(false)
  })

  it('is valid once a fixed-count caster has chosen enough spells and skills', () => {
    const draft = {
      ...createDefaultDraft(),
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
      chosenCantrips: ['dancing-lights', 'light'],
      chosenSpells: ['animal-friendship', 'bane', 'charm-person', 'comprehend-languages'],
    }
    expect(validateDraft(draft).isValid).toBe(true)
  })

  it('scales an ability-modifier caster (wizard) 1st-level count with the final ability score', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'wizard',
      chosenSkills: [],
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 16, WIS: 10, CHA: 10 }, // human +1 -> 17, modifier +3
    }
    const validation = validateDraft(draft)
    // level 1 + modifier 3 = 4 required spells; 3 cantrips required (fixed)
    expect(validation.missingCantripCount).toBe(3)
    expect(validation.missingSpellCount).toBe(4)
  })

  it('does not require any spells for a non-spellcasting class', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'fighter',
      chosenSkills: ['Athletics', 'Perception'],
    }
    const validation = validateDraft(draft)
    expect(validation.missingCantripCount).toBe(0)
    expect(validation.missingSpellCount).toBe(0)
  })

  it('does not throw or produce NaN counts while the spellcasting ability score is missing', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'wizard',
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: NaN, WIS: 10, CHA: 10 },
    }
    const validation = validateDraft(draft)
    expect(validation.missingCantripCount).toBe(0)
    expect(validation.missingSpellCount).toBe(0)
    expect(validation.isValid).toBe(false) // still invalid overall because of the missing ability score
  })
})

describe('validateDraft ancestry choice-type bonuses (REQ-025, closes BUG-001)', () => {
  it('does not require anything for an ancestry without choiceAbilityBonus/skillChoice (human)', () => {
    const validation = validateDraft(createDefaultDraft())
    expect(validation.missingAncestryAbilityBonusCount).toBe(0)
    expect(validation.missingAncestrySkillCount).toBe(0)
  })

  it('requires 2 ability picks and 2 skill picks for half-elf', () => {
    const draft = { ...createDefaultDraft(), ancestryId: 'half-elf' }
    const validation = validateDraft(draft)
    expect(validation.missingAncestryAbilityBonusCount).toBe(2)
    expect(validation.missingAncestrySkillCount).toBe(2)
    expect(validation.isValid).toBe(false)
  })

  it('is satisfied once both ability picks and both skill picks are made', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'half-elf',
      chosenAbilityBonuses: ['STR', 'DEX'] as (AbilityKey | null)[],
      chosenAncestrySkills: ['Athletics', 'Survival'],
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
      chosenCantrips: ['dancing-lights', 'light'],
      chosenSpells: ['animal-friendship', 'bane', 'charm-person', 'comprehend-languages'],
    }
    const validation = validateDraft(draft)
    expect(validation.missingAncestryAbilityBonusCount).toBe(0)
    expect(validation.missingAncestrySkillCount).toBe(0)
  })

  it('counts a null (unfilled) slot as still missing', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'half-elf',
      chosenAbilityBonuses: ['STR', null] as (AbilityKey | null)[],
    }
    expect(validateDraft(draft).missingAncestryAbilityBonusCount).toBe(1)
  })
})

describe('validateDraft Expertise (REQ-026, closes BUG-003)', () => {
  it('does not require Expertise before the class reaches expertise.fromLevel (bard, default level 1)', () => {
    expect(validateDraft(createDefaultDraft()).missingExpertiseCount).toBe(0)
  })

  it('requires 2 Expertise picks once the class reaches expertise.fromLevel (rogue, level 1)', () => {
    const draft = { ...createDefaultDraft(), classId: 'rogue' }
    expect(validateDraft(draft).missingExpertiseCount).toBe(2)
  })

  it('is satisfied once both Expertise skills are picked', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'rogue',
      chosenExpertiseSkills: ['Stealth', 'Acrobatics'],
    }
    expect(validateDraft(draft).missingExpertiseCount).toBe(0)
  })
})

describe('validateDraft Metamagic (REQ-027, closes BUG-004)', () => {
  it('does not require Metamagic before the class reaches metamagic.fromLevel (sorcerer, level 1)', () => {
    const draft = { ...createDefaultDraft(), classId: 'sorcerer' }
    expect(validateDraft(draft).missingMetamagicCount).toBe(0)
  })

  it('requires 2 Metamagic picks once the class reaches metamagic.fromLevel (sorcerer, level 3)', () => {
    const draft = { ...createDefaultDraft(), classId: 'sorcerer', level: 3 }
    expect(validateDraft(draft).missingMetamagicCount).toBe(2)
  })

  it('is satisfied once both Metamagic options are picked', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'sorcerer',
      level: 3,
      chosenMetamagicOptions: ['Quickened Spell', 'Subtle Spell'],
    }
    expect(validateDraft(draft).missingMetamagicCount).toBe(0)
  })
})

describe('validateDraft subclass selection (REQ-021)', () => {
  it('does not require a subclass for a class that has none yet (bard)', () => {
    expect(validateDraft(createDefaultDraft()).missingSubclass).toBe(false)
  })

  it('requires a subclass once the class has one available at the current level (cleric)', () => {
    const draft = { ...createDefaultDraft(), classId: 'cleric' }
    expect(validateDraft(draft).missingSubclass).toBe(true)
  })

  it('is satisfied once the subclass is chosen', () => {
    const draft = { ...createDefaultDraft(), classId: 'cleric', subclassId: 'life-domain' }
    expect(validateDraft(draft).missingSubclass).toBe(false)
  })
})

describe('validateDraft ability score improvement (REQ-016)', () => {
  it('does not require ASI picks below level 4', () => {
    const draft = { ...createDefaultDraft(), level: 3 }
    expect(validateDraft(draft).missingASICount).toBe(0)
  })

  it('requires both ASI points to be picked once level reaches 4', () => {
    const draft = { ...createDefaultDraft(), level: 4 }
    expect(validateDraft(draft).missingASICount).toBe(2)
  })

  it('is satisfied once both ASI slots are picked (same ability twice, i.e. +2)', () => {
    const draft = {
      ...createDefaultDraft(),
      level: 4,
      subclassId: 'college-of-lore', // bard's subclass is chosen at level 3 (REQ-021)
      abilityScoreImprovement: ['STR', 'STR'] as (AbilityKey | null)[],
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
      chosenExpertiseSkills: ['Performance', 'Insight'], // bard's Expertise is available from level 3 (REQ-026)
      // A level-4 bard needs 3 cantrips (2 base + 1 at level 4) and 7 known
      // spells (the SRD "Spells Known" table value at level 4).
      chosenCantrips: ['dancing-lights', 'light', 'mage-hand'],
      chosenSpells: [
        'animal-friendship',
        'bane',
        'charm-person',
        'comprehend-languages',
        'cure-wounds',
        'detect-magic',
        'disguise-self',
      ],
    }
    const validation = validateDraft(draft)
    expect(validation.missingASICount).toBe(0)
    expect(validation.isValid).toBe(true)
  })

  it('is satisfied once both ASI slots are picked (two different abilities, i.e. +1 each)', () => {
    const draft = {
      ...createDefaultDraft(),
      level: 4,
      subclassId: 'college-of-lore', // bard's subclass is chosen at level 3 (REQ-021)
      abilityScoreImprovement: ['STR', 'DEX'] as (AbilityKey | null)[],
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
      chosenCantrips: ['dancing-lights', 'light', 'mage-hand'],
      chosenSpells: [
        'animal-friendship',
        'bane',
        'charm-person',
        'comprehend-languages',
        'cure-wounds',
        'detect-magic',
        'disguise-self',
      ],
    }
    expect(validateDraft(draft).missingASICount).toBe(0)
  })
})
