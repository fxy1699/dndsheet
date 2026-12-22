import {
  calculateAbilityScore,
  calculateArmorClass,
  calculateHitPoints,
  calculateInitiative,
  calculatePassivePerception,
  calculateProficiencyBonus,
  calculateSavingThrow,
  calculateSkillCheck,
  calculateSpeed,
  calculateSpellAttackBonus,
  calculateSpellSaveDC,
  type CalculatedValue,
} from '../../calculator'
import { ANCESTRY_BY_ID, BACKGROUND_BY_ID, CLASS_BY_ID, bard, human, noble } from '../../rules'
import { SKILL_ABILITY } from '../../rules/skills'
import { maxSpellLevelAvailable, SPELL_BY_ID } from '../../rules/spells'
import type { AbilityKey, Spell } from '../../rules/types'
import { asiBonusFor, type CharacterDraft } from '../character-creation/types'

const ABILITY_KEYS: AbilityKey[] = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']

export interface ProficientValue {
  value: CalculatedValue
  proficient: boolean
}

export interface CharacterSheetCalculations {
  abilityScores: Record<AbilityKey, CalculatedValue>
  savingThrows: Record<AbilityKey, ProficientValue>
  skills: Record<string, ProficientValue>
  hitPoints: CalculatedValue
  armorClass: CalculatedValue
  initiative: CalculatedValue
  passivePerception: CalculatedValue
  speed: CalculatedValue
  /**
   * Non-numeric ancestry/class traits (REQ-011): plain descriptive text, not
   * part of the calculation basis above. Shown as-is in a features section.
   */
  ancestryTraits: string[]
  classFeatures: string[]
  /**
   * The "can cast spells" flag and its derived values (REQ-009/REQ-017):
   * null for a non-spellcasting class, and for a half-caster (Paladin/
   * Ranger) below the character level where it gains Spellcasting.
   */
  spellcasting: {
    ability: AbilityKey
    saveDC: CalculatedValue
    attackBonus: CalculatedValue
    /** Spells picked in the drawer (REQ-013/REQ-014/REQ-017), resolved from ids to full Spell records. */
    cantrips: Spell[]
    spells: Spell[]
  } | null
}

export function deriveCharacterSheet(draft: CharacterDraft): CharacterSheetCalculations {
  const ancestry = ANCESTRY_BY_ID[draft.ancestryId] ?? human
  const characterClass = CLASS_BY_ID[draft.classId] ?? bard
  const background = BACKGROUND_BY_ID[draft.backgroundId] ?? noble
  const proficiencyBonus = calculateProficiencyBonus(draft.level)

  const abilityScores = Object.fromEntries(
    ABILITY_KEYS.map((ability) => [
      ability,
      calculateAbilityScore(
        ability,
        draft.baseAbilityScores[ability],
        ancestry,
        asiBonusFor(draft.abilityScoreImprovement, ability),
      ),
    ]),
  ) as Record<AbilityKey, CalculatedValue>

  const finalScores = Object.fromEntries(
    ABILITY_KEYS.map((ability) => [ability, abilityScores[ability].total]),
  ) as Record<AbilityKey, number>

  const savingThrows = Object.fromEntries(
    ABILITY_KEYS.map((ability) => {
      const proficient = characterClass.savingThrowProficiencies.includes(ability)
      const value = calculateSavingThrow(
        ability,
        finalScores[ability],
        proficient,
        proficiencyBonus,
      )
      return [ability, { value, proficient }]
    }),
  ) as Record<AbilityKey, ProficientValue>

  const proficientSkills = new Set([...background.skillProficiencies, ...draft.chosenSkills])
  const skills = Object.fromEntries(
    Object.keys(SKILL_ABILITY).map((skill) => {
      const proficient = proficientSkills.has(skill)
      const value = calculateSkillCheck(skill, finalScores, proficient, proficiencyBonus)
      return [skill, { value, proficient }]
    }),
  ) as Record<string, ProficientValue>

  return {
    abilityScores,
    savingThrows,
    skills,
    hitPoints: calculateHitPoints(characterClass.hitDie, finalScores.CON, draft.level),
    armorClass: calculateArmorClass(finalScores.DEX),
    initiative: calculateInitiative(finalScores.DEX),
    passivePerception: calculatePassivePerception(skills.Perception.value),
    speed: calculateSpeed(ancestry.speed),
    ancestryTraits: ancestry.traits,
    classFeatures: characterClass.level1Features,
    spellcasting:
      characterClass.spellcastingAbility &&
      maxSpellLevelAvailable(characterClass.spellcasterType, draft.level) > 0
        ? {
            ability: characterClass.spellcastingAbility,
            saveDC: calculateSpellSaveDC(
              characterClass.spellcastingAbility,
              finalScores[characterClass.spellcastingAbility],
              proficiencyBonus,
            ),
            attackBonus: calculateSpellAttackBonus(
              characterClass.spellcastingAbility,
              finalScores[characterClass.spellcastingAbility],
              proficiencyBonus,
            ),
            cantrips: draft.chosenCantrips.map((id) => SPELL_BY_ID[id]).filter(Boolean),
            spells: draft.chosenSpells.map((id) => SPELL_BY_ID[id]).filter(Boolean),
          }
        : null,
  }
}
