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

// PHASE-02 representative acceptance samples (TASK-018), used by AC-014/
// AC-015/AC-017 instead of exhaustively covering all 9x12 combinations.
// Each sample is chosen to exercise a different kind of trait: a numeric
// damage-resistance-bearing ancestry with a level-1 subclass caster, a
// darkvision ancestry with a class that is NOT a caster at level 1, and a
// Small ancestry with a caster that gains its subclass later than level 1.
describe('PHASE-02 representative acceptance samples (TASK-018)', () => {
  it('sample A: dragonborn sorcerer noble — resistance trait + level-1 subclass caster', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'dragonborn',
      classId: 'sorcerer',
      backgroundId: 'noble',
      baseAbilityScores: { STR: 10, DEX: 12, CON: 14, INT: 8, WIS: 10, CHA: 16 },
      chosenSkills: ['Arcana', 'Deception'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.STR.total).toBe(12) // dragonborn +2 STR
    expect(sheet.abilityScores.CHA.total).toBe(17) // dragonborn +1 CHA
    expect(sheet.hitPoints.total).toBe(8) // d6 + CON modifier +2
    expect(sheet.armorClass.total).toBe(11) // 10 + DEX modifier +1
    expect(sheet.spellcasting?.ability).toBe('CHA')
    expect(sheet.spellcasting?.saveDC.total).toBe(13) // 8 + 2 proficiency + 3 CHA modifier
    expect(sheet.spellcasting?.attackBonus.total).toBe(5)
    expect(sheet.ancestryTraits.some((t) => t.includes('Damage Resistance'))).toBe(true)
    expect(sheet.classFeatures).toContain('Sorcerous Origin (Draconic Bloodline)')
    expect(sheet.skills.History.proficient).toBe(true) // noble background
  })

  it('sample B: elf (high elf) ranger acolyte — darkvision + not a level-1 caster', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'elf',
      classId: 'ranger',
      backgroundId: 'acolyte',
      baseAbilityScores: { STR: 12, DEX: 15, CON: 13, INT: 10, WIS: 14, CHA: 8 },
      chosenSkills: ['Athletics', 'Perception', 'Survival'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.DEX.total).toBe(17) // elf +2 DEX
    expect(sheet.abilityScores.INT.total).toBe(11) // elf +1 INT
    expect(sheet.hitPoints.total).toBe(11) // d10 + CON modifier +1
    expect(sheet.armorClass.total).toBe(13) // 10 + DEX modifier +3
    expect(sheet.spellcasting).toBeNull() // Ranger gains Spellcasting at level 2
    expect(sheet.ancestryTraits.some((t) => t.includes('Darkvision'))).toBe(true)
    expect(sheet.skills.Religion.proficient).toBe(true) // acolyte background
    expect(sheet.skills.Survival.proficient).toBe(true) // chosen by the player
  })

  it('sample C: halfling (lightfoot) wizard noble — Small size + caster without a level-1 subclass', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'halfling',
      classId: 'wizard',
      backgroundId: 'noble',
      baseAbilityScores: { STR: 8, DEX: 14, CON: 13, INT: 15, WIS: 12, CHA: 10 },
      chosenSkills: ['Arcana', 'Insight'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.DEX.total).toBe(16) // halfling +2 DEX
    expect(sheet.abilityScores.CHA.total).toBe(11) // halfling +1 CHA
    expect(sheet.hitPoints.total).toBe(7) // d6 + CON modifier +1
    expect(sheet.armorClass.total).toBe(13) // 10 + DEX modifier +3
    expect(sheet.spellcasting?.ability).toBe('INT')
    expect(sheet.spellcasting?.saveDC.total).toBe(12) // 8 + 2 proficiency + 2 INT modifier (halfling gives no INT bonus)
    expect(sheet.spellcasting?.attackBonus.total).toBe(4)
    expect(sheet.classFeatures).not.toContain('Arcane Tradition') // chosen at level 2, not here
    expect(sheet.ancestryTraits.some((t) => t.includes('Lucky'))).toBe(true)
  })

  it('resolves chosen spell ids to full Spell records for display (REQ-013/REQ-014)', () => {
    const draft = {
      ...createDefaultDraft(),
      chosenCantrips: ['mage-hand', 'light'],
      chosenLevel1Spells: ['healing-word', 'sleep', 'charm-person', 'cure-wounds'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.spellcasting?.cantrips.map((s) => s.id)).toEqual(['mage-hand', 'light'])
    expect(sheet.spellcasting?.level1Spells.map((s) => s.id)).toEqual([
      'healing-word',
      'sleep',
      'charm-person',
      'cure-wounds',
    ])
  })

  it('reports empty spell lists for a non-caster, even if the draft somehow carries spell ids', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'fighter',
      chosenCantrips: ['light'],
      chosenLevel1Spells: ['sleep'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.spellcasting).toBeNull()
  })
})
