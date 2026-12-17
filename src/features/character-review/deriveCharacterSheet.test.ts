import { describe, expect, it } from 'vitest'
import { createDefaultDraft } from '../character-creation/types'
import { deriveCharacterSheet } from './deriveCharacterSheet'

describe('deriveCharacterSheet', () => {
  it('matches the calculator output for the first acceptance sample', () => {
    const draft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.DEX.total).toBe(15)
    expect(sheet.savingThrows.CHA.proficient).toBe(true)
    expect(sheet.savingThrows.STR.proficient).toBe(false)
    expect(sheet.skills.History.proficient).toBe(true) // granted by Noble background
    expect(sheet.skills.Performance.proficient).toBe(true) // chosen by the player
    expect(sheet.skills.Stealth.proficient).toBe(false)
    expect(sheet.hitPoints.total).toBe(10)
    expect(sheet.armorClass.total).toBe(12)
    expect(sheet.initiative.total).toBe(2)
    expect(sheet.passivePerception.total).toBe(9)
  })
})
