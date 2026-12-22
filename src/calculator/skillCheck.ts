import type { AbilityKey } from '../rules/types'
import { SKILL_ABILITY } from '../rules/skills'
import { abilityModifier } from './abilityScore'
import { sumSteps, type CalculatedValue } from './types'

// `halfProficiencyBonus` is Bard's Jack of All Trades (REQ-018): from level
// 2, half the proficiency bonus (rounded down) on checks the bard isn't
// already proficient in. Ignored when `proficient` is true (proficiency
// bonus itself already applies and is strictly better).
export function calculateSkillCheck(
  skill: string,
  finalScores: Record<AbilityKey, number>,
  proficient: boolean,
  proficiencyBonus: number,
  halfProficiencyBonus = 0,
): CalculatedValue {
  const ability = SKILL_ABILITY[skill]
  if (!ability) {
    throw new Error(`Unknown skill: ${skill}`)
  }
  return sumSteps([
    {
      sourceKey: 'abilityModifier',
      sourceParams: { ability },
      value: abilityModifier(finalScores[ability]),
    },
    ...(proficient
      ? [{ sourceKey: 'proficiencyBonus', value: proficiencyBonus }]
      : halfProficiencyBonus > 0
        ? [{ sourceKey: 'jackOfAllTrades', value: halfProficiencyBonus }]
        : []),
  ])
}
