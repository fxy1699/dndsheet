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
import {
  ANCESTRY_BY_ID,
  ARMOR_BY_ID,
  BACKGROUND_BY_ID,
  CLASS_BY_ID,
  SUBCLASS_BY_ID,
  bard,
  human,
  noble,
} from '../../rules'
import { resolveCasterProfile } from '../../rules/casterProfile'
import { SKILL_ABILITY } from '../../rules/skills'
import { maxSpellLevelAvailable, SPELL_BY_ID } from '../../rules/spells'
import type { AbilityKey, CharacterClass, Spell, Subclass } from '../../rules/types'
import { asiBonusFor, type CharacterDraft } from '../character-creation/types'

const ABILITY_KEYS: AbilityKey[] = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']

// REQ-018/REQ-021: combines level-1 features with every `higherLevelFeatures`
// entry unlocked at or below the character's current level, plus the chosen
// subclass's own `featuresByLevel` (also level-gated the same way, and
// omitted entirely when no subclass is chosen yet), plus two features the
// SRD names explicitly as automatic/numeric (Rogue's Sneak Attack die size,
// Monk's Ki point pool) that this project surfaces as a computed value
// rather than a static class-data string, since their number depends on the
// character's level.
function resolveClassFeatures(
  characterClass: CharacterClass,
  subclass: Subclass | undefined,
  level: number,
  chosenMetamagicOptions: string[],
): string[] {
  const unlocked = (characterClass.higherLevelFeatures ?? [])
    .filter((entry) => entry.level <= level)
    .flatMap((entry) => entry.features)
  const subclassFeatures = (subclass?.featuresByLevel ?? [])
    .filter((entry) => entry.level <= level)
    .flatMap((entry) => entry.features)
  const features = [...characterClass.level1Features, ...unlocked, ...subclassFeatures]

  if (characterClass.id === 'rogue') {
    const dice = level >= 5 ? '3d6' : level >= 3 ? '2d6' : '1d6'
    features.push(`Sneak Attack (${dice})`)
  }
  if (characterClass.id === 'monk' && level >= 2) {
    features.push(`Ki (${level} points)`)
  }
  // REQ-027 (closes BUG-004): Metamagic's chosen options are purely
  // descriptive — shown as plain text alongside the rest of the class
  // features, not fed into any calculation.
  if (characterClass.metamagic && level >= characterClass.metamagic.fromLevel) {
    features.push(...chosenMetamagicOptions)
  }

  return features
}

export interface ProficientValue {
  value: CalculatedValue
  proficient: boolean
}

export interface CharacterSheetCalculations {
  abilityScores: Record<AbilityKey, CalculatedValue>
  savingThrows: Record<AbilityKey, ProficientValue>
  skills: Record<string, ProficientValue>
  hitPoints: CalculatedValue
  /**
   * REQ-029 (TASK-056): exposed as its own field so the review page can show
   * it standalone (official sheet layout), not just folded into saving
   * throw/skill breakdowns the way it already was.
   */
  proficiencyBonus: CalculatedValue
  armorClass: CalculatedValue
  initiative: CalculatedValue
  passivePerception: CalculatedValue
  speed: CalculatedValue
  /**
   * Non-numeric ancestry/class traits (REQ-011): plain descriptive text, not
   * part of the calculation basis above. Shown as-is in a features section.
   */
  ancestryTraits: string[]
  /** The chosen subclass's name (REQ-022), or null when none is chosen yet. */
  subclassName: string | null
  classFeatures: string[]
  /**
   * Background flavor fields (REQ-020): plain descriptive text, same as
   * `ancestryTraits`/`classFeatures` above — not part of the calculation
   * basis. `skillProficiencies` already feeds `skills` above and isn't
   * repeated here.
   */
  backgroundDetails: {
    toolProficiencies: string[]
    languageCount: number
    equipment: string[]
    feature: { name: string; description: string }
  }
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
  const subclass = SUBCLASS_BY_ID[draft.subclassId]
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
        draft.chosenAbilityBonuses,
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

  // REQ-018: Jack of All Trades (Bard, from a given level) adds half the
  // proficiency bonus to checks the class isn't already proficient in.
  const halfProficiencyBonus =
    characterClass.jackOfAllTrades && draft.level >= characterClass.jackOfAllTrades.fromLevel
      ? Math.floor(proficiencyBonus / 2)
      : 0

  // REQ-025 (closes BUG-001): the ancestry's own choice-type skill
  // proficiency (e.g. Half-Elf's Skill Versatility) feeds the same
  // proficiency set as background/class skill choices, gated on the
  // ancestry actually having one (same guard as `choiceAbilityBonus` below).
  const proficientSkills = new Set([
    ...background.skillProficiencies,
    ...draft.chosenSkills,
    ...(ancestry.skillChoice ? draft.chosenAncestrySkills : []),
  ])
  // REQ-026 (closes BUG-003): Expertise doubles the proficiency bonus on up
  // to `expertise.count` skills the player is already proficient in, from
  // `expertise.fromLevel` on.
  const hasExpertiseAvailable =
    characterClass.expertise && draft.level >= characterClass.expertise.fromLevel
  const expertiseSkills = new Set(hasExpertiseAvailable ? draft.chosenExpertiseSkills : [])
  const skills = Object.fromEntries(
    Object.keys(SKILL_ABILITY).map((skill) => {
      const proficient = proficientSkills.has(skill)
      const value = calculateSkillCheck(
        skill,
        finalScores,
        proficient,
        proficiencyBonus,
        halfProficiencyBonus,
        expertiseSkills.has(skill),
      )
      return [skill, { value, proficient }]
    }),
  ) as Record<string, ProficientValue>

  // REQ-018: an automatic, no-choice numeric speed bonus (e.g. Monk's
  // Unarmored Movement, Barbarian's Fast Movement) from a given level on.
  const classSpeedBonus =
    characterClass.speedBonus && draft.level >= characterClass.speedBonus.fromLevel
      ? { sourceKey: characterClass.speedBonus.sourceKey, amount: characterClass.speedBonus.amount }
      : undefined

  // REQ-022: an automatic, no-choice numeric subclass feature that adds to
  // hit point maximum every level (e.g. Draconic Bloodline's Draconic
  // Resilience).
  const subclassHitPointBonus = subclass?.hitPointBonusPerLevel

  // REQ-028: Unarmored Defense (Monk/Barbarian) only applies while no armor
  // is selected; `calculateArmorClass` ignores it once any armor is chosen.
  const unarmoredDefense = characterClass.unarmoredDefenseAbility
    ? {
        ability: characterClass.unarmoredDefenseAbility,
        finalScore: finalScores[characterClass.unarmoredDefenseAbility],
      }
    : undefined

  return {
    abilityScores,
    savingThrows,
    skills,
    hitPoints: calculateHitPoints(
      characterClass.hitDie,
      finalScores.CON,
      draft.level,
      subclassHitPointBonus,
    ),
    proficiencyBonus: {
      total: proficiencyBonus,
      steps: [
        {
          sourceKey: 'proficiencyBonusByLevel',
          sourceParams: { level: draft.level },
          value: proficiencyBonus,
        },
      ],
    },
    armorClass: calculateArmorClass(
      finalScores.DEX,
      ARMOR_BY_ID[draft.armorId],
      draft.hasShield,
      unarmoredDefense,
    ),
    initiative: calculateInitiative(finalScores.DEX),
    passivePerception: calculatePassivePerception(skills.Perception.value),
    speed: calculateSpeed(ancestry.speed, classSpeedBonus),
    ancestryTraits: ancestry.traits,
    subclassName: subclass?.name ?? null,
    classFeatures: resolveClassFeatures(
      characterClass,
      subclass,
      draft.level,
      draft.chosenMetamagicOptions,
    ),
    backgroundDetails: {
      toolProficiencies: background.toolProficiencies,
      languageCount: background.languageCount,
      equipment: background.equipment,
      feature: background.feature,
    },
    spellcasting: resolveSpellcasting(
      characterClass,
      subclass,
      draft,
      finalScores,
      proficiencyBonus,
    ),
  }
}

// REQ-022: the effective caster profile is the subclass's own spellcasting
// (Eldritch Knight/Arcane Trickster) when present, otherwise the class's own
// fields (REQ-009/REQ-013/REQ-017, unchanged). Domain/Patron/Oath "always
// prepared" bonus spells are merged into `spells` alongside the player's own
// picks — they aren't chosen in the drawer and don't count against
// `spellSelection`'s count, so they're added here rather than to
// `chosenSpells`.
function resolveSpellcasting(
  characterClass: CharacterClass,
  subclass: Subclass | undefined,
  draft: CharacterDraft,
  finalScores: Record<AbilityKey, number>,
  proficiencyBonus: number,
): CharacterSheetCalculations['spellcasting'] {
  const profile = resolveCasterProfile(characterClass, subclass)
  if (!profile || maxSpellLevelAvailable(profile.casterType, draft.level) <= 0) {
    return null
  }

  const bonusSpellIds = (subclass?.bonusSpells ?? [])
    .filter((entry) => entry.level <= draft.level)
    .flatMap((entry) => entry.spellIds)
  const spellIds = [...new Set([...draft.chosenSpells, ...bonusSpellIds])]

  return {
    ability: profile.ability,
    saveDC: calculateSpellSaveDC(profile.ability, finalScores[profile.ability], proficiencyBonus),
    attackBonus: calculateSpellAttackBonus(
      profile.ability,
      finalScores[profile.ability],
      proficiencyBonus,
    ),
    cantrips: draft.chosenCantrips.map((id) => SPELL_BY_ID[id]).filter(Boolean),
    spells: spellIds.map((id) => SPELL_BY_ID[id]).filter(Boolean),
  }
}
