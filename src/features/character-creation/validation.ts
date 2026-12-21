import { abilityModifier, calculateAbilityScore } from '../../calculator'
import { ANCESTRY_BY_ID, CLASS_BY_ID, bard, human } from '../../rules'
import { resolveSpellCount } from '../../rules/spells'
import { ABILITY_KEYS, type CharacterDraft } from './types'

export interface DraftValidation {
  isValid: boolean
  /** Ability scores the player cleared and never refilled. */
  missingAbilityScores: (typeof ABILITY_KEYS)[number][]
  /** The chosen class requires choosing exactly `skillChoices.count` skills (REQ-008 generalizes REQ-003). */
  missingSkillCount: number
  /** The chosen class's `spellSelection` counts (REQ-013); 0 for non-spellcasting classes. */
  missingCantripCount: number
  missingLevel1SpellCount: number
  /** REQ-016: 0 below level 4, otherwise how many of the 2 ASI points still need an ability picked. */
  missingASICount: number
}

export function validateDraft(draft: CharacterDraft): DraftValidation {
  const missingAbilityScores = ABILITY_KEYS.filter((key) =>
    Number.isNaN(draft.baseAbilityScores[key]),
  )
  const chosenClass = CLASS_BY_ID[draft.classId] ?? bard
  const missingSkillCount = Math.max(0, chosenClass.skillChoices.count - draft.chosenSkills.length)

  let missingCantripCount = 0
  let missingLevel1SpellCount = 0
  const ability = chosenClass.spellcastingAbility
  if (chosenClass.spellSelection && ability && !missingAbilityScores.includes(ability)) {
    const ancestry = ANCESTRY_BY_ID[draft.ancestryId] ?? human
    const finalScore = calculateAbilityScore(
      ability,
      draft.baseAbilityScores[ability],
      ancestry,
    ).total
    const modifier = abilityModifier(finalScore)
    const cantripCount = resolveSpellCount(chosenClass.spellSelection.cantrips, modifier)
    const level1Count = resolveSpellCount(chosenClass.spellSelection.level1, modifier)
    missingCantripCount = Math.max(0, cantripCount - draft.chosenCantrips.length)
    missingLevel1SpellCount = Math.max(0, level1Count - draft.chosenLevel1Spells.length)
  }

  const missingASICount =
    draft.level >= 4 ? draft.abilityScoreImprovement.filter((picked) => picked === null).length : 0

  return {
    isValid:
      missingAbilityScores.length === 0 &&
      missingSkillCount === 0 &&
      missingCantripCount === 0 &&
      missingLevel1SpellCount === 0 &&
      missingASICount === 0,
    missingAbilityScores,
    missingSkillCount,
    missingCantripCount,
    missingLevel1SpellCount,
    missingASICount,
  }
}
