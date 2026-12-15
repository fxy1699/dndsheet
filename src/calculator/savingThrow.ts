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
    { source: `${ability} modifier`, value: abilityModifier(finalScore) },
    ...(proficient ? [{ source: 'Proficiency bonus', value: proficiencyBonus }] : []),
  ])
}
