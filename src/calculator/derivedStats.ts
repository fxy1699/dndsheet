import { abilityModifier } from './abilityScore'
import { sumSteps, type CalculatedValue, type CalculationStep } from './types'
import type { AbilityKey, Armor } from '../rules/types'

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

// REQ-023/REQ-024: `armor` undefined means "no armor" (the PHASE-01~06
// behavior: 10 + full DEX modifier, same as light armor's uncapped DEX).
// `armor.dexModifierCap` controls how much of the DEX modifier applies:
// `undefined` adds it in full (light armor), a number caps a *positive*
// modifier at that maximum while still subtracting a negative one in full
// (medium armor), and `null` means it never applies at all (heavy armor —
// not even to subtract a negative modifier, unlike a cap of 0). `hasShield`
// adds a separate, stacking +2 that doesn't touch DEX at all. `unarmoredDefense`
// (REQ-028: Monk/Barbarian) adds a second ability's modifier on top of DEX's,
// but only takes effect while `armor` is undefined — once any armor is
// selected, the chosen armor's own formula applies instead, same as every
// other class.
export function calculateArmorClass(
  finalDexScore: number,
  armor?: Armor,
  hasShield?: boolean,
  unarmoredDefense?: { ability: AbilityKey; finalScore: number },
): CalculatedValue {
  const dexModifier = abilityModifier(finalDexScore)
  const dexModifierCap = armor?.dexModifierCap
  const steps: CalculationStep[] = [
    {
      sourceKey: armor ? 'armorBase' : 'unarmoredBase',
      // `name` (not e.g. `armor`) matches the one special-cased sourceParams
      // key CalculatedValueDisplay translates via contentNames, the same
      // mechanism ancestryBonus already relies on.
      sourceParams: armor ? { name: armor.name } : undefined,
      value: armor ? armor.baseAC : 10,
    },
  ]

  if (dexModifierCap !== null) {
    steps.push({
      sourceKey: 'abilityModifier',
      sourceParams: { ability: 'DEX' },
      value: dexModifierCap === undefined ? dexModifier : Math.min(dexModifier, dexModifierCap),
    })
  }

  if (!armor && unarmoredDefense) {
    steps.push({
      sourceKey: 'abilityModifier',
      sourceParams: { ability: unarmoredDefense.ability },
      value: abilityModifier(unarmoredDefense.finalScore),
    })
  }

  if (hasShield) {
    steps.push({ sourceKey: 'shield', value: 2 })
  }

  return sumSteps(steps)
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
