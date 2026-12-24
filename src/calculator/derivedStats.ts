import { abilityModifier } from './abilityScore'
import { sumSteps, type CalculatedValue, type CalculationStep } from './types'

// Level 1 hit points use the hit die's maximum, not a roll (SRD 5.1/5.2).
// Levels 2~5 (REQ-016) each add a fixed average instead of a roll: the SRD's
// "fixed value" option, floor(hitDie / 2) + 1, aggregated across all the
// levels above 1 into a single step rather than one step per level.
// `subclassBonus` (REQ-022) is an automatic, no-choice numeric subclass
// feature that adds a fixed amount per level (e.g. Draconic Bloodline's
// Draconic Resilience), the hit-point equivalent of `calculateSpeed`'s
// `classBonus` parameter.
export function calculateHitPoints(
  hitDie: number,
  finalConScore: number,
  level: number,
  subclassBonus?: { sourceKey: string; amount: number },
): CalculatedValue {
  const conModifier = abilityModifier(finalConScore)
  const extraLevels = level - 1
  const steps: CalculationStep[] = [
    { sourceKey: 'hitDieMax', sourceParams: { die: hitDie }, value: hitDie },
  ]

  if (extraLevels > 0) {
    const perLevelAverage = Math.floor(hitDie / 2) + 1
    steps.push({
      sourceKey: 'hitDieAverage',
      sourceParams: { die: hitDie, levels: extraLevels },
      value: perLevelAverage * extraLevels,
    })
  }

  steps.push(
    level === 1
      ? { sourceKey: 'abilityModifier', sourceParams: { ability: 'CON' }, value: conModifier }
      : {
          sourceKey: 'abilityModifierPerLevel',
          sourceParams: { ability: 'CON', level },
          value: conModifier * level,
        },
  )

  if (subclassBonus) {
    steps.push({ sourceKey: subclassBonus.sourceKey, value: subclassBonus.amount * level })
  }

  return sumSteps(steps)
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

export interface ClassSpeedBonus {
  sourceKey: string
  amount: number
}

// Speed is a flat per-ancestry value (REQ-011: numeric ancestry traits feed
// the calculation basis), plus an optional class feature bonus from a given
// level on (REQ-018: e.g. Monk's Unarmored Movement, Barbarian's Fast
// Movement) — an automatic, no-choice numeric feature, not just text.
export function calculateSpeed(
  ancestrySpeed: number,
  classBonus?: ClassSpeedBonus,
): CalculatedValue {
  return sumSteps([
    { sourceKey: 'ancestrySpeed', value: ancestrySpeed },
    ...(classBonus ? [{ sourceKey: classBonus.sourceKey, value: classBonus.amount }] : []),
  ])
}
