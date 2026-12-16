import type { AbilityKey } from '../rules/types'
import { SKILL_ABILITY } from '../rules/skills'
import { abilityModifier } from './abilityScore'
import { sumSteps, type CalculatedValue } from './types'

export function calculateSkillCheck(
  skill: string,
  finalScores: Record<AbilityKey, number>,
  proficient: boolean,
  proficiencyBonus: number,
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
    ...(proficient ? [{ sourceKey: 'proficiencyBonus', value: proficiencyBonus }] : []),
  ])
}
