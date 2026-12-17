import type { AbilityKey } from '../rules/types'
import { abilityModifier } from './abilityScore'
import { sumSteps, type CalculatedValue } from './types'

export function calculateSavingThrow(
  ability: AbilityKey,
  finalScore: number,
  proficient: boolean,
  proficiencyBonus: number,
): CalculatedValue {
  return sumSteps([
    { sourceKey: 'abilityModifier', sourceParams: { ability }, value: abilityModifier(finalScore) },
    ...(proficient ? [{ sourceKey: 'proficiencyBonus', value: proficiencyBonus }] : []),
  ])
}
