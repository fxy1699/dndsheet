import type { AbilityKey, Ancestry } from '../rules/types'
import { sumSteps, type CalculatedValue } from './types'

// `asiBonus` is the level-4 Ability Score Improvement (REQ-016): 0 below
// level 4 or for abilities the player didn't pick, up to 2 (either both
// points on this ability, or this ability picked once alongside another).
export function calculateAbilityScore(
  ability: AbilityKey,
  baseScore: number,
  ancestry: Ancestry,
  asiBonus = 0,
): CalculatedValue {
  const increase = ancestry.abilityScoreIncrease[ability]
  return sumSteps([
    { sourceKey: 'baseScore', value: baseScore },
    ...(increase
      ? [{ sourceKey: 'ancestryBonus', sourceParams: { name: ancestry.name }, value: increase }]
      : []),
    ...(asiBonus ? [{ sourceKey: 'abilityScoreImprovement', value: asiBonus }] : []),
  ])
}

export function abilityModifier(finalScore: number): number {
  return Math.floor((finalScore - 10) / 2)
}
