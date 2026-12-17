import type { AbilityKey } from '../rules/types'
import { abilityModifier } from './abilityScore'
import { sumSteps, type CalculatedValue } from './types'

// REQ-009: only the flag-level derived values (spell save DC, spell attack
// bonus), no spell slots or spell list management.
export function calculateSpellSaveDC(
  ability: AbilityKey,
  finalScore: number,
  proficiencyBonus: number,
): CalculatedValue {
  return sumSteps([
    { sourceKey: 'spellSaveBase', value: 8 },
    { sourceKey: 'proficiencyBonus', value: proficiencyBonus },
    {
      sourceKey: 'abilityModifier',
      sourceParams: { ability },
      value: abilityModifier(finalScore),
    },
  ])
}

export function calculateSpellAttackBonus(
  ability: AbilityKey,
  finalScore: number,
  proficiencyBonus: number,
): CalculatedValue {
  return sumSteps([
    { sourceKey: 'proficiencyBonus', value: proficiencyBonus },
    {
      sourceKey: 'abilityModifier',
      sourceParams: { ability },
      value: abilityModifier(finalScore),
    },
  ])
}
