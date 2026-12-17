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

  it('uses the selected ancestry/class/background instead of the PHASE-01 fixed combination (REQ-008)', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'dragonborn',
      classId: 'wizard',
      backgroundId: 'acolyte',
      baseAbilityScores: { STR: 14, DEX: 10, CON: 12, INT: 15, WIS: 10, CHA: 8 },
      chosenSkills: ['Arcana', 'History'],
    }

    const sheet = deriveCharacterSheet(draft)

    // dragonborn: +2 STR
    expect(sheet.abilityScores.STR.total).toBe(16)
    // wizard hit die is d6, not bard's d8
    expect(sheet.hitPoints.total).toBe(7)
    // wizard saves are INT/WIS, not bard's DEX/CHA
    expect(sheet.savingThrows.INT.proficient).toBe(true)
    expect(sheet.savingThrows.CHA.proficient).toBe(false)
    // acolyte grants Insight/Religion, not noble's History/Persuasion
    expect(sheet.skills.Religion.proficient).toBe(true)
    expect(sheet.skills.Persuasion.proficient).toBe(false)
    expect(sheet.skills.Arcana.proficient).toBe(true) // chosen by the player
  })

  it('reports the spellcasting flag and its derived values for a caster (REQ-009)', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'wizard',
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 16, WIS: 10, CHA: 10 },
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.spellcasting).not.toBeNull()
    expect(sheet.spellcasting?.ability).toBe('INT')
    expect(sheet.spellcasting?.saveDC.total).toBe(13) // 8 + 2 proficiency + 3 INT modifier
    expect(sheet.spellcasting?.attackBonus.total).toBe(5) // 2 proficiency + 3 INT modifier
  })

  it('reports no spellcasting for a non-caster, and for paladin/ranger at level 1 (REQ-009)', () => {
    for (const classId of ['fighter', 'paladin', 'ranger']) {
      const sheet = deriveCharacterSheet({ ...createDefaultDraft(), classId })
      expect(sheet.spellcasting).toBeNull()
    }
  })
})
