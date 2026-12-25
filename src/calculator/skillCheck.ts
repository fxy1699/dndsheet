import type { AbilityKey } from '../rules/types'
import { SKILL_ABILITY } from '../rules/skills'
import { abilityModifier } from './abilityScore'
import { sumSteps, type CalculatedValue } from './types'

// `halfProficiencyBonus` is Bard's Jack of All Trades (REQ-018): from level
// 2, half the proficiency bonus (rounded down) on checks the bard isn't
// already proficient in. Ignored when `proficient` is true (proficiency
// bonus itself already applies and is strictly better).
// `hasExpertise` is Expertise (REQ-026, closes BUG-003): doubles the
// proficiency bonus on a skill the player is already proficient in and
// picked for Expertise. Only meaningful when `proficient` is true — the
// rule requires existing proficiency, and there's no tracked "expertise
// without proficiency" state to defend against here (the caller only ever
// passes `true` for skills already in the proficient set).
export function calculateSkillCheck(
  skill: string,
  finalScores: Record<AbilityKey, number>,
  proficient: boolean,
  proficiencyBonus: number,
  halfProficiencyBonus = 0,
  hasExpertise = false,
): CalculatedValue {
  const ability = SKILL_ABILITY[skill]
  if (!ability) {
    throw new Error(`Unknown skill: ${skill}`)
  }
  return sumSteps([
    {
      sourceKey: 'abilityModifier',
      sourceParams: { ability },
      value: abilityModifier(finalScores[ability]),
    },
    ...(proficient
      ? [
          { sourceKey: 'proficiencyBonus', value: proficiencyBonus },
          ...(hasExpertise ? [{ sourceKey: 'expertise', value: proficiencyBonus }] : []),
        ]
      : halfProficiencyBonus > 0
        ? [{ sourceKey: 'jackOfAllTrades', value: halfProficiencyBonus }]
        : []),
  ])
}
