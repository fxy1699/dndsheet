import { abilityModifier } from './abilityScore'
import { sumSteps, type CalculatedValue } from './types'

// Level 1 hit points use the hit die's maximum, not a roll (SRD 5.1/5.2).
export function calculateHitPoints(hitDie: number, finalConScore: number): CalculatedValue {
  return sumSteps([
    { source: `Hit die (d${hitDie}, maximum at level 1)`, value: hitDie },
    { source: 'CON modifier', value: abilityModifier(finalConScore) },
  ])
}

// Unarmored AC only; PHASE-01 has no equipment system yet.
export function calculateArmorClass(finalDexScore: number): CalculatedValue {
  return sumSteps([
    { source: 'Base (unarmored)', value: 10 },
    { source: 'DEX modifier', value: abilityModifier(finalDexScore) },
  ])
}

export function calculateInitiative(finalDexScore: number): CalculatedValue {
  return sumSteps([{ source: 'DEX modifier', value: abilityModifier(finalDexScore) }])
}

export function calculatePassivePerception(perceptionCheck: CalculatedValue): CalculatedValue {
  return sumSteps([
    { source: 'Base', value: 10 },
    { source: 'Perception check modifier', value: perceptionCheck.total },
  ])
}
