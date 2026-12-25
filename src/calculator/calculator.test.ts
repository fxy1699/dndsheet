import { describe, expect, it } from 'vitest'
import { bard, halfElf, human } from '../rules'
import { chainMail } from '../rules/armors/chain-mail'
import { chainShirt } from '../rules/armors/chain-shirt'
import { leather } from '../rules/armors/leather'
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

  it('adds a level-4 ASI bonus as its own basis step (REQ-016)', () => {
    const withoutASI = calculateAbilityScore('STR', 12, human)
    expect(withoutASI.total).toBe(13)
    expect(withoutASI.steps).toHaveLength(2) // no abilityScoreImprovement step when asiBonus is 0

    const plusOne = calculateAbilityScore('STR', 12, human, 1)
    expect(plusOne.total).toBe(14)
    expect(plusOne.steps).toEqual([
      { sourceKey: 'baseScore', value: 12 },
      { sourceKey: 'ancestryBonus', sourceParams: { name: 'Human' }, value: 1 },
      { sourceKey: 'abilityScoreImprovement', value: 1 },
    ])

    const plusTwo = calculateAbilityScore('STR', 12, human, 2)
    expect(plusTwo.total).toBe(15)
  })
})

describe('calculateSkillCheck Expertise (TASK-049, REQ-026, closes BUG-003)', () => {
  it('doubles the proficiency bonus as a separate basis step when proficient and has Expertise', () => {
    const value = calculateSkillCheck(
      'Stealth',
      { STR: 10, DEX: 14, CON: 10, INT: 10, WIS: 10, CHA: 10 },
      true,
      2,
      0,
      true,
    )
    expect(value.total).toBe(6) // DEX +2, proficiency +2, expertise +2
    expect(value.steps).toEqual([
      { sourceKey: 'abilityModifier', sourceParams: { ability: 'DEX' }, value: 2 },
      { sourceKey: 'proficiencyBonus', value: 2 },
      { sourceKey: 'expertise', value: 2 },
    ])
  })

  it('has no effect when not proficient, even if hasExpertise is true', () => {
    const value = calculateSkillCheck(
      'Stealth',
      { STR: 10, DEX: 14, CON: 10, INT: 10, WIS: 10, CHA: 10 },
      false,
      2,
      0,
      true,
    )
    expect(value.total).toBe(2) // just DEX +2, no proficiency/expertise at all
    expect(value.steps).toEqual([
      { sourceKey: 'abilityModifier', sourceParams: { ability: 'DEX' }, value: 2 },
    ])
  })
})

describe('calculateArmorClass Unarmored Defense (TASK-051, REQ-028)', () => {
  it("adds the second ability's modifier alongside DEX when no armor is selected", () => {
    // DEX 14 (+2), WIS 16 (+3): 10 + 2 + 3 = 15
    const value = calculateArmorClass(14, undefined, false, { ability: 'WIS', finalScore: 16 })
    expect(value.total).toBe(15)
    expect(value.steps).toEqual([
      { sourceKey: 'unarmoredBase', value: 10 },
      { sourceKey: 'abilityModifier', sourceParams: { ability: 'DEX' }, value: 2 },
      { sourceKey: 'abilityModifier', sourceParams: { ability: 'WIS' }, value: 3 },
    ])
  })

  it('a Barbarian keeps the bonus while using a shield', () => {
    // DEX 10 (+0), CON 16 (+3), shield +2: 10 + 0 + 3 + 2 = 15
    const value = calculateArmorClass(10, undefined, true, { ability: 'CON', finalScore: 16 })
    expect(value.total).toBe(15)
  })

  it('is ignored once any armor is selected, even with the same unarmoredDefense argument', () => {
    const value = calculateArmorClass(14, leather, false, { ability: 'WIS', finalScore: 16 })
    expect(value.total).toBe(13) // 11 (leather) + 2 DEX, no WIS at all
    expect(value.steps).not.toContainEqual(
      expect.objectContaining({ sourceParams: { ability: 'WIS' } }),
    )
  })
})

describe('ancestry choice-type ability bonus (TASK-048, REQ-025, closes BUG-001)', () => {
  it('adds the choice bonus only to abilities the player actually picked', () => {
    const picked = calculateAbilityScore('STR', 12, halfElf, 0, ['STR', 'DEX'])
    expect(picked.total).toBe(13)
    expect(picked.steps).toEqual([
      { sourceKey: 'baseScore', value: 12 },
      { sourceKey: 'ancestryChoiceBonus', sourceParams: { name: 'Half-Elf' }, value: 1 },
    ])

    const notPicked = calculateAbilityScore('WIS', 12, halfElf, 0, ['STR', 'DEX'])
    expect(notPicked.total).toBe(12)
    expect(notPicked.steps).toEqual([{ sourceKey: 'baseScore', value: 12 }])
  })

  it('still applies the guaranteed CHA bonus alongside a choice bonus on a different ability', () => {
    const cha = calculateAbilityScore('CHA', 12, halfElf, 0, ['STR', 'DEX'])
    expect(cha.total).toBe(14) // 12 + guaranteed 2, no choice bonus (CHA is excluded)
    expect(cha.steps).toEqual([
      { sourceKey: 'baseScore', value: 12 },
      { sourceKey: 'ancestryBonus', sourceParams: { name: 'Half-Elf' }, value: 2 },
    ])
  })

  it('does nothing for an ancestry without a choiceAbilityBonus, even if chosenAbilityBonuses is non-empty', () => {
    const result = calculateAbilityScore('STR', 12, human, 0, ['STR'])
    expect(result.total).toBe(13) // just the +1 human ancestry bonus, no choice bonus
  })

  it('treats unfilled slots (null) as not chosen', () => {
    const result = calculateAbilityScore('STR', 12, halfElf, 0, [null, 'DEX'])
    expect(result.total).toBe(12)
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
    expect(calculateHitPoints(bard.hitDie, scores.CON, 1).total).toBe(10)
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

describe('level-based hit points and proficiency bonus (REQ-016)', () => {
  it('proficiency bonus is +2 at levels 2~4 and +3 at level 5', () => {
    expect(calculateProficiencyBonus(2)).toBe(2)
    expect(calculateProficiencyBonus(3)).toBe(2)
    expect(calculateProficiencyBonus(4)).toBe(2)
    expect(calculateProficiencyBonus(5)).toBe(3)
  })

  it('adds a fixed average per level above 1 (d8 bard, CON modifier +1)', () => {
    // Level 1: 8 (max) + 1 = 9. Each extra level: floor(8/2)+1 = 5, +1 CON.
    expect(calculateHitPoints(8, 12, 1).total).toBe(9)
    expect(calculateHitPoints(8, 12, 2).total).toBe(9 + 6)
    expect(calculateHitPoints(8, 12, 5).total).toBe(9 + 6 * 4)
  })

  it('scales the fixed average by hit die size (d6 wizard, d12 barbarian)', () => {
    // d6: floor(6/2)+1 = 4 per extra level. d12: floor(12/2)+1 = 7 per extra level.
    expect(calculateHitPoints(6, 10, 3).total).toBe(6 + 4 * 2)
    expect(calculateHitPoints(12, 10, 3).total).toBe(12 + 7 * 2)
  })

  it('adds an automatic per-level subclass hit point bonus (REQ-022, Draconic Resilience)', () => {
    const bonus = { sourceKey: 'draconicResilience', amount: 1 }
    const level1 = calculateHitPoints(6, 10, 1, bonus)
    expect(level1.total).toBe(6 + 0 + 1) // hit die max + CON modifier 0 + 1 bonus
    expect(level1.steps).toContainEqual({ sourceKey: 'draconicResilience', value: 1 })

    const level5 = calculateHitPoints(6, 10, 5, bonus)
    expect(level5.steps).toContainEqual({ sourceKey: 'draconicResilience', value: 5 })
  })

  it('reports per-level basis steps distinct from the level-1 breakdown', () => {
    const level1 = calculateHitPoints(8, 14, 1)
    expect(level1.steps).toEqual([
      { sourceKey: 'hitDieMax', sourceParams: { die: 8 }, value: 8 },
      { sourceKey: 'abilityModifier', sourceParams: { ability: 'CON' }, value: 2 },
    ])

    const level3 = calculateHitPoints(8, 14, 3)
    expect(level3.steps).toEqual([
      { sourceKey: 'hitDieMax', sourceParams: { die: 8 }, value: 8 },
      { sourceKey: 'hitDieAverage', sourceParams: { die: 8, levels: 2 }, value: 10 },
      {
        sourceKey: 'abilityModifierPerLevel',
        sourceParams: { ability: 'CON', level: 3 },
        value: 6,
      },
    ])
  })
})

describe('Jack of All Trades (REQ-018)', () => {
  it('adds half the proficiency bonus (rounded down) to a non-proficient check', () => {
    const value = calculateSkillCheck('Stealth', finalScores(), false, 2, 1)
    expect(value.steps).toContainEqual({ sourceKey: 'jackOfAllTrades', value: 1 })
  })

  it('is ignored once the skill is already proficient (proficiency bonus is strictly better)', () => {
    const value = calculateSkillCheck('Persuasion', finalScores(), true, 2, 1)
    expect(value.steps).not.toContainEqual({ sourceKey: 'jackOfAllTrades', value: 1 })
    expect(value.steps).toContainEqual({ sourceKey: 'proficiencyBonus', value: 2 })
  })

  it('adds nothing when the bonus is 0 (classes without Jack of All Trades)', () => {
    const value = calculateSkillCheck('Stealth', finalScores(), false, 2)
    expect(value.steps).not.toContainEqual(
      expect.objectContaining({ sourceKey: 'jackOfAllTrades' }),
    )
  })
})

describe('speed (REQ-011: numeric ancestry trait feeds the calculation basis)', () => {
  it('reports the ancestry speed with a basis step, e.g. a dwarf at 25 ft', () => {
    const value = calculateSpeed(25)
    expect(value.total).toBe(25)
    expect(value.steps).toEqual([{ sourceKey: 'ancestrySpeed', value: 25 }])
  })

  it('adds an optional class speed bonus as its own basis step (REQ-018)', () => {
    const value = calculateSpeed(30, { sourceKey: 'unarmoredMovement', amount: 10 })
    expect(value.total).toBe(40)
    expect(value.steps).toEqual([
      { sourceKey: 'ancestrySpeed', value: 30 },
      { sourceKey: 'unarmoredMovement', value: 10 },
    ])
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

describe('calculateArmorClass with armor/shield (TASK-046, REQ-023/REQ-024)', () => {
  it('still behaves like unarmored AC when no armor is given (REQ-009~REQ-022 baseline unchanged)', () => {
    const ac = calculateArmorClass(16) // DEX modifier +3
    expect(ac.total).toBe(13)
    expect(ac.steps).toEqual([
      { sourceKey: 'unarmoredBase', value: 10 },
      { sourceKey: 'abilityModifier', sourceParams: { ability: 'DEX' }, value: 3 },
    ])
  })

  it('light armor adds the full DEX modifier, uncapped', () => {
    const ac = calculateArmorClass(20, leather) // DEX modifier +5
    expect(ac.total).toBe(16) // 11 + 5
    expect(ac.steps).toEqual([
      { sourceKey: 'armorBase', sourceParams: { name: 'Leather' }, value: 11 },
      { sourceKey: 'abilityModifier', sourceParams: { ability: 'DEX' }, value: 5 },
    ])
  })

  it('medium armor caps a positive DEX modifier at +2, but still subtracts a negative one in full', () => {
    const highDex = calculateArmorClass(20, chainShirt) // DEX modifier +5, capped at +2
    expect(highDex.total).toBe(15) // 13 + 2
    const lowDex = calculateArmorClass(6, chainShirt) // DEX modifier -2, not capped
    expect(lowDex.total).toBe(11) // 13 - 2
  })

  it('heavy armor ignores the DEX modifier entirely, even a negative one', () => {
    const highDex = calculateArmorClass(20, chainMail) // DEX modifier +5, ignored
    expect(highDex.total).toBe(16)
    const lowDex = calculateArmorClass(6, chainMail) // DEX modifier -2, still ignored (not subtracted)
    expect(lowDex.total).toBe(16)
    expect(lowDex.steps).toEqual([
      { sourceKey: 'armorBase', sourceParams: { name: 'Chain Mail' }, value: 16 },
    ])
  })

  it('a shield adds a flat +2 that stacks with any armor (or none) and ignores DEX', () => {
    const unarmoredWithShield = calculateArmorClass(14, undefined, true) // DEX modifier +2
    expect(unarmoredWithShield.total).toBe(14) // 10 + 2 + 2
    const armoredWithShield = calculateArmorClass(14, chainShirt, true)
    expect(armoredWithShield.total).toBe(17) // 13 + 2 (capped) + 2
    expect(armoredWithShield.steps).toContainEqual({ sourceKey: 'shield', value: 2 })
  })
})
