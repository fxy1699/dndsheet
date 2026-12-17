import { bard } from '../../rules'
import { ABILITY_KEYS, type CharacterDraft } from './types'

export interface DraftValidation {
  isValid: boolean
  /** Ability scores the player cleared and never refilled. */
  missingAbilityScores: (typeof ABILITY_KEYS)[number][]
  /** Bard requires choosing exactly `bard.skillChoices.count` skills (REQ-003). */
  missingSkillCount: number
}

export function validateDraft(draft: CharacterDraft): DraftValidation {
  const missingAbilityScores = ABILITY_KEYS.filter((key) =>
    Number.isNaN(draft.baseAbilityScores[key]),
  )
  const missingSkillCount = Math.max(0, bard.skillChoices.count - draft.chosenSkills.length)
  return {
    isValid: missingAbilityScores.length === 0 && missingSkillCount === 0,
    missingAbilityScores,
    missingSkillCount,
  }
}
