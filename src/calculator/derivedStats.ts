import { abilityModifier } from './abilityScore'
import { sumSteps, type CalculatedValue } from './types'

// Level 1 hit points use the hit die's maximum, not a roll (SRD 5.1/5.2).
export function calculateHitPoints(hitDie: number, finalConScore: number): CalculatedValue {
  return sumSteps([
    { sourceKey: 'hitDieMax', sourceParams: { die: hitDie }, value: hitDie },
    {
      sourceKey: 'abilityModifier',
      sourceParams: { ability: 'CON' },
      value: abilityModifier(finalConScore),
    },
  ])
}

// Unarmored AC only; PHASE-01 has no equipment system yet.
export function calculateArmorClass(finalDexScore: number): CalculatedValue {
  return sumSteps([
    { sourceKey: 'unarmoredBase', value: 10 },
    {
      sourceKey: 'abilityModifier',
      sourceParams: { ability: 'DEX' },
      value: abilityModifier(finalDexScore),
    },
  ])
}

export function calculateInitiative(finalDexScore: number): CalculatedValue {
  return sumSteps([
    {
      sourceKey: 'abilityModifier',
      sourceParams: { ability: 'DEX' },
      value: abilityModifier(finalDexScore),
    },
  ])
}

export function calculatePassivePerception(perceptionCheck: CalculatedValue): CalculatedValue {
  return sumSteps([
    { sourceKey: 'passiveBase', value: 10 },
    { sourceKey: 'perceptionCheckModifier', value: perceptionCheck.total },
  ])
}

// Speed is a flat per-ancestry value (REQ-011: numeric ancestry traits feed
// the calculation basis); PHASE-02 has no speed-altering equipment or
// conditions yet, so the ancestry's base speed is the only step.
export function calculateSpeed(ancestrySpeed: number): CalculatedValue {
  return sumSteps([{ sourceKey: 'ancestrySpeed', value: ancestrySpeed }])
}
