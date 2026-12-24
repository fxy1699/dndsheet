import { abilityModifier, calculateAbilityScore } from '../../calculator'
import {
  ANCESTRY_BY_ID,
  CLASS_BY_ID,
  SUBCLASS_BY_ID,
  bard,
  human,
  subclassesForClass,
} from '../../rules'
import { resolveCasterProfile } from '../../rules/casterProfile'
import { maxSpellLevelAvailable, resolveSpellCount, SPELL_BY_ID } from '../../rules/spells'
import { ABILITY_KEYS, asiBonusFor, type CharacterDraft } from './types'

export interface DraftValidation {
  isValid: boolean
  /** Ability scores the player cleared and never refilled. */
  missingAbilityScores: (typeof ABILITY_KEYS)[number][]
  /** The chosen class requires choosing exactly `skillChoices.count` skills (REQ-008 generalizes REQ-003). */
  missingSkillCount: number
  /** REQ-021: true when the class has a subclass option available at the current level but none is chosen yet. */
  missingSubclass: boolean
  /** The chosen class's `spellSelection` counts (REQ-013/REQ-017); 0 for non-spellcasting classes or when no spell level is available yet (half-casters below level 2). */
  missingCantripCount: number
  missingSpellCount: number
  /** REQ-016: 0 below level 4, otherwise how many of the 2 ASI points still need an ability picked. */
  missingASICount: number
}

export function validateDraft(draft: CharacterDraft): DraftValidation {
  const missingAbilityScores = ABILITY_KEYS.filter((key) =>
    Number.isNaN(draft.baseAbilityScores[key]),
  )
  const chosenClass = CLASS_BY_ID[draft.classId] ?? bard
  const missingSkillCount = Math.max(0, chosenClass.skillChoices.count - draft.chosenSkills.length)

  const availableSubclasses = subclassesForClass(draft.classId).filter(
    (subclass) => draft.level >= subclass.chosenAtLevel,
  )
  const missingSubclass =
    availableSubclasses.length > 0 &&
    !availableSubclasses.some((subclass) => subclass.id === draft.subclassId)

  let missingCantripCount = 0
  let missingSpellCount = 0
  // REQ-022: a subclass that grafts on its own spellcasting (Eldritch
  // Knight, Arcane Trickster) takes over from the class's own fields.
  const casterProfile = resolveCasterProfile(chosenClass, SUBCLASS_BY_ID[draft.subclassId])
  const ability = casterProfile?.ability
  const maxSpellLevel = maxSpellLevelAvailable(casterProfile?.casterType, draft.level)
  if (casterProfile && maxSpellLevel > 0 && ability && !missingAbilityScores.includes(ability)) {
    const ancestry = ANCESTRY_BY_ID[draft.ancestryId] ?? human
    const finalScore = calculateAbilityScore(
      ability,
      draft.baseAbilityScores[ability],
      ancestry,
      asiBonusFor(draft.abilityScoreImprovement, ability),
    ).total
    const modifier = abilityModifier(finalScore)
    if (casterProfile.cantrips) {
      const cantripCount = resolveSpellCount(casterProfile.cantrips.count, draft.level, modifier)
      missingCantripCount = Math.max(0, cantripCount - draft.chosenCantrips.length)
    }
    const spellCount = resolveSpellCount(casterProfile.spells.count, draft.level, modifier)
    const validChosenSpellCount = draft.chosenSpells.filter(
      (id) => (SPELL_BY_ID[id]?.level ?? 0) <= maxSpellLevel,
    ).length
    missingSpellCount = Math.max(0, spellCount - validChosenSpellCount)
  }

  const missingASICount =
    draft.level >= 4 ? draft.abilityScoreImprovement.filter((picked) => picked === null).length : 0

  return {
    isValid:
      missingAbilityScores.length === 0 &&
      missingSkillCount === 0 &&
      !missingSubclass &&
      missingCantripCount === 0 &&
      missingSpellCount === 0 &&
      missingASICount === 0,
    missingAbilityScores,
    missingSkillCount,
    missingSubclass,
    missingCantripCount,
    missingSpellCount,
    missingASICount,
  }
}
