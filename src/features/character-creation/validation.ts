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
  /** REQ-025 (closes BUG-001): how many of the ancestry's choice-type ability bonus slots still need an ability picked; 0 for ancestries without `choiceAbilityBonus`. */
  missingAncestryAbilityBonusCount: number
  /** REQ-025 (closes BUG-001): how many more skills the ancestry's own skill choice still needs; 0 for ancestries without `skillChoice`. */
  missingAncestrySkillCount: number
  /** REQ-026 (closes BUG-003): how many more Expertise skills still need picking; 0 when the class has no `expertise` or the level hasn't reached `expertise.fromLevel`. */
  missingExpertiseCount: number
  /** REQ-027 (closes BUG-004): how many more Metamagic options still need picking; 0 when the class has no `metamagic` or the level hasn't reached `metamagic.fromLevel`. */
  missingMetamagicCount: number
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

  // REQ-025 (closes BUG-001): the ancestry's own choice-type bonuses, when
  // present, are required the same way a class's skill choice is.
  const chosenAncestry = ANCESTRY_BY_ID[draft.ancestryId] ?? human
  const missingAncestryAbilityBonusCount = chosenAncestry.choiceAbilityBonus
    ? Math.max(
        0,
        chosenAncestry.choiceAbilityBonus.count -
          draft.chosenAbilityBonuses.filter((picked) => picked !== null).length,
      )
    : 0
  const missingAncestrySkillCount = chosenAncestry.skillChoice
    ? Math.max(0, chosenAncestry.skillChoice.count - draft.chosenAncestrySkills.length)
    : 0

  // REQ-026 (closes BUG-003): Expertise, once available at the class's
  // `expertise.fromLevel`, requires picking exactly `expertise.count` skills.
  const hasExpertiseAvailable =
    chosenClass.expertise && draft.level >= chosenClass.expertise.fromLevel
  const missingExpertiseCount =
    hasExpertiseAvailable && chosenClass.expertise
      ? Math.max(0, chosenClass.expertise.count - draft.chosenExpertiseSkills.length)
      : 0

  // REQ-027 (closes BUG-004): Metamagic, once available, requires picking
  // exactly `metamagic.count` options.
  const hasMetamagicAvailable =
    chosenClass.metamagic && draft.level >= chosenClass.metamagic.fromLevel
  const missingMetamagicCount =
    hasMetamagicAvailable && chosenClass.metamagic
      ? Math.max(0, chosenClass.metamagic.count - draft.chosenMetamagicOptions.length)
      : 0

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
      draft.chosenAbilityBonuses,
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
      missingAncestryAbilityBonusCount === 0 &&
      missingAncestrySkillCount === 0 &&
      missingExpertiseCount === 0 &&
      missingMetamagicCount === 0 &&
      !missingSubclass &&
      missingCantripCount === 0 &&
      missingSpellCount === 0 &&
      missingASICount === 0,
    missingAbilityScores,
    missingSkillCount,
    missingAncestryAbilityBonusCount,
    missingAncestrySkillCount,
    missingExpertiseCount,
    missingMetamagicCount,
    missingSubclass,
    missingCantripCount,
    missingSpellCount,
    missingASICount,
  }
}
