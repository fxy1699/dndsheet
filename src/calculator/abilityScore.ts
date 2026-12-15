import type { AbilityKey, Ancestry } from '../rules/types'
import { sumSteps, type CalculatedValue } from './types'

export function calculateAbilityScore(
  ability: AbilityKey,
  baseScore: number,
  ancestry: Ancestry,
): CalculatedValue {
  const increase = ancestry.abilityScoreIncrease[ability]
  return sumSteps([
    { source: 'Base score', value: baseScore },
    ...(increase ? [{ source: `${ancestry.name} ancestry`, value: increase }] : []),
  ])
}

export function abilityModifier(finalScore: number): number {
  return Math.floor((finalScore - 10) / 2)
}
