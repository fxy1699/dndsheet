import type { AbilityKey, Ancestry } from '../rules/types'
import { sumSteps, type CalculatedValue } from './types'

// `asiBonus` is the level-4 Ability Score Improvement (REQ-016): 0 below
// level 4 or for abilities the player didn't pick, up to 2 (either both
// points on this ability, or this ability picked once alongside another).
// `chosenAbilityBonuses` is REQ-025's ancestry choice-type bonus (closes
// BUG-001, e.g. Half-Elf's two +1 picks): empty for ancestries without
// `choiceAbilityBonus`, or when the player hasn't chosen yet.
export function calculateAbilityScore(
  ability: AbilityKey,
  baseScore: number,
  ancestry: Ancestry,
  asiBonus = 0,
  chosenAbilityBonuses: (AbilityKey | null)[] = [],
): CalculatedValue {
  const increase = ancestry.abilityScoreIncrease[ability]
  const choiceBonus =
    ancestry.choiceAbilityBonus && chosenAbilityBonuses.includes(ability)
      ? ancestry.choiceAbilityBonus.amount
      : 0
  return sumSteps([
    { sourceKey: 'baseScore', value: baseScore },
    ...(increase
      ? [{ sourceKey: 'ancestryBonus', sourceParams: { name: ancestry.name }, value: increase }]
      : []),
    ...(choiceBonus
      ? [
          {
            sourceKey: 'ancestryChoiceBonus',
            sourceParams: { name: ancestry.name },
            value: choiceBonus,
          },
        ]
      : []),
    ...(asiBonus ? [{ sourceKey: 'abilityScoreImprovement', value: asiBonus }] : []),
  ])
}

export function abilityModifier(finalScore: number): number {
  return Math.floor((finalScore - 10) / 2)
}
