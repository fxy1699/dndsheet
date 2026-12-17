import { describe, expect, it } from 'vitest'
import { bard, human } from '../rules'
import type { AbilityKey } from '../rules/types'
import {
  abilityModifier,
  calculateAbilityScore,
  calculateArmorClass,
  calculateHitPoints,
  calculateInitiative,
  calculatePassivePerception,
  calculateProficiencyBonus,
  calculateSavingThrow,
  calculateSkillCheck,
  calculateSpeed,
  calculateSpellAttackBonus,
  calculateSpellSaveDC,
} from './index'

// First acceptance sample (AC-009/AC-010): 2014 rules, level 1, human bard,
// noble background. Base scores below are an arbitrary standard-array
// assignment for testing the engine, not a product decision about how
// players will generate ability scores (that's TASK-005's concern).
const BASE_SCORES: Record<AbilityKey, number> = {
  STR: 12,
  DEX: 14,
  CON: 13,
  INT: 10,
  WIS: 8,
  CHA: 15,
}

function finalScores() {
  const abilities: AbilityKey[] = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']
  return Object.fromEntries(
    abilities.map((ability) => [
      ability,
      calculateAbilityScore(ability, BASE_SCORES[ability], human).total,
    ]),
  ) as Record<AbilityKey, number>
}

describe('ability scores', () => {
  it('human adds +1 to every ability, with basis steps', () => {
    const str = calculateAbilityScore('STR', 12, human)
    expect(str.total).toBe(13)
    expect(str.steps).toEqual([
      { sourceKey: 'baseScore', value: 12 },
      { sourceKey: 'ancestryBonus', sourceParams: { name: 'Human' }, value: 1 },
    ])
  })

  it('modifier follows floor((score - 10) / 2)', () => {
    expect(abilityModifier(13)).toBe(1)
    expect(abilityModifier(15)).toBe(2)
    expect(abilityModifier(9)).toBe(-1)
  })
})

describe('level 1 proficiency bonus', () => {
  it('is +2', () => {
    expect(calculateProficiencyBonus(1)).toBe(2)
  })
})

describe('sample character: level 1 human bard', () => {
  const scores = finalScores() // STR13 DEX15 CON14 INT11 WIS9 CHA16
  const proficiencyBonus = calculateProficiencyBonus(1)

  it('is proficient in DEX and CHA saving throws (bard)', () => {
    expect(bard.savingThrowProficiencies).toEqual(['DEX', 'CHA'])
    const dexSave = calculateSavingThrow('DEX', scores.DEX, true, proficiencyBonus)
    const strSave = calculateSavingThrow('STR', scores.STR, false, proficiencyBonus)
    expect(dexSave.total).toBe(4) // +2 modifier + 2 proficiency
    expect(strSave.total).toBe(1) // +1 modifier, not proficient
  })

  it('computes skill checks with and without proficiency', () => {
    const persuasion = calculateSkillCheck('Persuasion', scores, true, proficiencyBonus)
    const stealth = calculateSkillCheck('Stealth', scores, false, proficiencyBonus)
    expect(persuasion.total).toBe(5) // CHA +3 + proficiency 2
    expect(stealth.total).toBe(2) // DEX +2, not proficient
  })

  it('has 10 hit points at level 1 (d8 max + CON modifier)', () => {
    expect(calculateHitPoints(bard.hitDie, scores.CON).total).toBe(10)
  })

  it('has unarmored AC of 12', () => {
    expect(calculateArmorClass(scores.DEX).total).toBe(12)
  })

  it('has +2 initiative', () => {
    expect(calculateInitiative(scores.DEX).total).toBe(2)
  })

  it('has passive Perception of 9 when not proficient (WIS -1)', () => {
    const perceptionCheck = calculateSkillCheck('Perception', scores, false, proficiencyBonus)
    expect(calculatePassivePerception(perceptionCheck).total).toBe(9)
  })

  it('has a speed of 30 ft (human base speed, REQ-011)', () => {
    expect(calculateSpeed(human.speed).total).toBe(30)
  })
})

describe('speed (REQ-011: numeric ancestry trait feeds the calculation basis)', () => {
  it('reports the ancestry speed with a basis step, e.g. a dwarf at 25 ft', () => {
    const value = calculateSpeed(25)
    expect(value.total).toBe(25)
    expect(value.steps).toEqual([{ sourceKey: 'ancestrySpeed', value: 25 }])
  })
})

describe('spellcasting derived values (REQ-009)', () => {
  // A wizard (INT-based caster) with 15 INT: modifier +2, level 1 proficiency +2.
  it('spell save DC is 8 + proficiency bonus + ability modifier', () => {
    expect(calculateSpellSaveDC('INT', 15, 2).total).toBe(12)
  })

  it('spell attack bonus is proficiency bonus + ability modifier', () => {
    expect(calculateSpellAttackBonus('INT', 15, 2).total).toBe(4)
  })
})
