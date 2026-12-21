import { describe, expect, it } from 'vitest'
import type { AbilityKey } from '../../rules/types'
import { createDefaultDraft } from './types'
import { validateDraft } from './validation'

describe('validateDraft spell selection (REQ-013)', () => {
  it('flags a fixed-count caster (bard) as incomplete until both pools are filled', () => {
    const validation = validateDraft(createDefaultDraft()) // bard: 2 cantrips, 4 1st-level, both fixed
    expect(validation.missingCantripCount).toBe(2)
    expect(validation.missingLevel1SpellCount).toBe(4)
    expect(validation.isValid).toBe(false)
  })

  it('is valid once a fixed-count caster has chosen enough spells and skills', () => {
    const draft = {
      ...createDefaultDraft(),
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
      chosenCantrips: ['dancing-lights', 'light'],
      chosenLevel1Spells: ['animal-friendship', 'bane', 'charm-person', 'comprehend-languages'],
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
    // base 1 + modifier 3 = 4 required 1st-level spells; 3 cantrips required (fixed)
    expect(validation.missingCantripCount).toBe(3)
    expect(validation.missingLevel1SpellCount).toBe(4)
  })

  it('does not require any spells for a non-spellcasting class', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'fighter',
      chosenSkills: ['Athletics', 'Perception'],
    }
    const validation = validateDraft(draft)
    expect(validation.missingCantripCount).toBe(0)
    expect(validation.missingLevel1SpellCount).toBe(0)
  })

  it('does not throw or produce NaN counts while the spellcasting ability score is missing', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'wizard',
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: NaN, WIS: 10, CHA: 10 },
    }
    const validation = validateDraft(draft)
    expect(validation.missingCantripCount).toBe(0)
    expect(validation.missingLevel1SpellCount).toBe(0)
    expect(validation.isValid).toBe(false) // still invalid overall because of the missing ability score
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
      abilityScoreImprovement: ['STR', 'STR'] as (AbilityKey | null)[],
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
      chosenCantrips: ['dancing-lights', 'light'],
      chosenLevel1Spells: ['animal-friendship', 'bane', 'charm-person', 'comprehend-languages'],
    }
    const validation = validateDraft(draft)
    expect(validation.missingASICount).toBe(0)
    expect(validation.isValid).toBe(true)
  })

  it('is satisfied once both ASI slots are picked (two different abilities, i.e. +1 each)', () => {
    const draft = {
      ...createDefaultDraft(),
      level: 4,
      abilityScoreImprovement: ['STR', 'DEX'] as (AbilityKey | null)[],
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
      chosenCantrips: ['dancing-lights', 'light'],
      chosenLevel1Spells: ['animal-friendship', 'bane', 'charm-person', 'comprehend-languages'],
    }
    expect(validateDraft(draft).missingASICount).toBe(0)
  })
})
