import type { AbilityKey, Ancestry } from '../rules/types'
import { sumSteps, type CalculatedValue } from './types'

export function calculateAbilityScore(
  ability: AbilityKey,
  baseScore: number,
  ancestry: Ancestry,
): CalculatedValue {
  const increase = ancestry.abilityScoreIncrease[ability]
  return sumSteps([
    { sourceKey: 'baseScore', value: baseScore },
    ...(increase
      ? [{ sourceKey: 'ancestryBonus', sourceParams: { name: ancestry.name }, value: increase }]
      : []),
  ])
}

export function abilityModifier(finalScore: number): number {
  return Math.floor((finalScore - 10) / 2)
}
