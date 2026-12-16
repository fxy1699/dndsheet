import {
  calculateAbilityScore,
  calculateArmorClass,
  calculateHitPoints,
  calculateInitiative,
  calculatePassivePerception,
  calculateProficiencyBonus,
  calculateSavingThrow,
  calculateSkillCheck,
  type CalculatedValue,
} from '../../calculator'
import { bard, human, noble } from '../../rules'
import { SKILL_ABILITY } from '../../rules/skills'
import type { AbilityKey } from '../../rules/types'
import type { CharacterDraft } from '../character-creation/types'

const ABILITY_KEYS: AbilityKey[] = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']
const LEVEL = 1 // REQ-002: PHASE-01 only supports level 1 characters.

export interface ProficientValue {
  value: CalculatedValue
  proficient: boolean
}

export interface CharacterSheetCalculations {
  abilityScores: Record<AbilityKey, CalculatedValue>
  savingThrows: Record<AbilityKey, ProficientValue>
  skills: Record<string, ProficientValue>
  hitPoints: CalculatedValue
  armorClass: CalculatedValue
  initiative: CalculatedValue
  passivePerception: CalculatedValue
}

export function deriveCharacterSheet(draft: CharacterDraft): CharacterSheetCalculations {
  const proficiencyBonus = calculateProficiencyBonus(LEVEL)

  const abilityScores = Object.fromEntries(
    ABILITY_KEYS.map((ability) => [
      ability,
      calculateAbilityScore(ability, draft.baseAbilityScores[ability], human),
    ]),
  ) as Record<AbilityKey, CalculatedValue>

  const finalScores = Object.fromEntries(
    ABILITY_KEYS.map((ability) => [ability, abilityScores[ability].total]),
  ) as Record<AbilityKey, number>

  const savingThrows = Object.fromEntries(
    ABILITY_KEYS.map((ability) => {
      const proficient = bard.savingThrowProficiencies.includes(ability)
      const value = calculateSavingThrow(
        ability,
        finalScores[ability],
        proficient,
        proficiencyBonus,
      )
      return [ability, { value, proficient }]
    }),
  ) as Record<AbilityKey, ProficientValue>

  const proficientSkills = new Set([...noble.skillProficiencies, ...draft.chosenSkills])
  const skills = Object.fromEntries(
    Object.keys(SKILL_ABILITY).map((skill) => {
      const proficient = proficientSkills.has(skill)
      const value = calculateSkillCheck(skill, finalScores, proficient, proficiencyBonus)
      return [skill, { value, proficient }]
    }),
  ) as Record<string, ProficientValue>

  return {
    abilityScores,
    savingThrows,
    skills,
    hitPoints: calculateHitPoints(bard.hitDie, finalScores.CON),
    armorClass: calculateArmorClass(finalScores.DEX),
    initiative: calculateInitiative(finalScores.DEX),
    passivePerception: calculatePassivePerception(skills.Perception.value),
  }
}
