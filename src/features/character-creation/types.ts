import type { AbilityKey } from '../../rules/types'

// PHASE-01 only ships the 2014 ancestry/class/background data (TASK-003),
// so '2024' exists as a selectable rule version (REQ-001) but has no data
// behind it yet; the form keeps it visible and disabled rather than hidden.
export type RuleVersion = '2014' | '2024'

export interface CharacterDraft {
  ruleVersion: RuleVersion
  /** Character level (REQ-015): 1~5. Defaults to 1 for backward compatibility with drafts saved before PHASE-04. */
  level: number
  /** Ids into ANCESTRY_BY_ID / CLASS_BY_ID / BACKGROUND_BY_ID (REQ-008: all SRD 5.1 ancestries/classes, background range unchanged). */
  ancestryId: string
  /**
   * REQ-025 (closes BUG-001): the abilities picked for the ancestry's
   * choice-type ability bonus (e.g. Half-Elf's two +1 picks). `null`
   * entries are unfilled slots, same convention as
   * `abilityScoreImprovement`. Empty when the ancestry has no such choice
   * (`ancestry.choiceAbilityBonus` is undefined).
   */
  chosenAbilityBonuses: (AbilityKey | null)[]
  /**
   * REQ-025 (closes BUG-001): skills picked for the ancestry's choice-type
   * skill proficiency (e.g. Half-Elf's Skill Versatility). Separate from
   * `chosenSkills` (the class's own skill choice) since the two have
   * different option pools and counts.
   */
  chosenAncestrySkills: string[]
  classId: string
  /**
   * Id into SUBCLASS_BY_ID (REQ-021). Empty string means "not chosen yet",
   * which is valid whenever the chosen class has no subclass options
   * available yet (TASK-039/TASK-040 still filling most classes in) or the
   * character hasn't reached that class's subclass-choice level.
   */
  subclassId: string
  backgroundId: string
  /**
   * Id into ARMOR_BY_ID (REQ-023). Empty string means "no armor", which is
   * always a valid choice for every class, proficient or not.
   */
  armorId: string
  /** Whether the character carries a shield (REQ-023); only meaningful when the class is proficient with shields. */
  hasShield: boolean
  baseAbilityScores: Record<AbilityKey, number>
  /** The chosen class's skill-choice count (REQ-008 generalizes PHASE-01's bard-only "choose any three skills"). */
  chosenSkills: string[]
  /**
   * REQ-026 (closes BUG-003): skills picked for Expertise (double
   * proficiency bonus), from the character's currently-proficient skills.
   * Empty when the class has no `expertise` field or the level hasn't
   * reached `expertise.fromLevel` yet.
   */
  chosenExpertiseSkills: string[]
  /**
   * REQ-027 (closes BUG-004): Metamagic options picked, shown as plain text
   * on the review page. Empty when the class has no `metamagic` field or
   * the level hasn't reached `metamagic.fromLevel` yet.
   */
  chosenMetamagicOptions: string[]
  /** Spell ids picked from the chosen class's `spellSelection` pools (REQ-013). Empty for non-spellcasting classes. */
  chosenCantrips: string[]
  /** Non-cantrip spells (levels 1~3, REQ-017); a single combined pick, not split per spell level (SRD doesn't split known/prepared counts that way either). */
  chosenSpells: string[]
  /**
   * 4th-level Ability Score Improvement (REQ-016): exactly 2 entries once
   * level reaches 4. Both entries naming the same ability means "+2 to one
   * ability"; two different abilities means "+1 to two abilities". `null`
   * entries are unfilled slots. Unused (stays `[null, null]`) below level 4.
   */
  abilityScoreImprovement: (AbilityKey | null)[]
  /**
   * House-rule manual overrides (REQ-007): keyed by a field id such as
   * `ability.STR`, `savingThrow.DEX`, `skill.History`, `hitPoints`. A value
   * present here replaces the calculated total for that field and is shown
   * marked as a manual adjustment rather than silently overwriting it.
   */
  overrides: Record<string, number>
  /**
   * REQ-029: an id into `ALIGNMENTS`, or '' for "not chosen yet". Purely
   * descriptive (not a rules mechanic the calculator touches), so unlike
   * ancestry/class/background it has no fallback default — an unfilled
   * alignment is a valid, unflagged state (not required for review/delivery).
   */
  alignment: string
  /** REQ-029: open free-text fields mirroring the official sheet's personality block; never validated or computed from. */
  personalityTraits: string
  ideals: string
  bonds: string
  flaws: string
}

export const ABILITY_KEYS: AbilityKey[] = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']

// REQ-029: the 9-point alignment grid, ids translated via `alignments.<id>`.
export const ALIGNMENTS = [
  'lawful-good',
  'neutral-good',
  'chaotic-good',
  'lawful-neutral',
  'true-neutral',
  'chaotic-neutral',
  'lawful-evil',
  'neutral-evil',
  'chaotic-evil',
] as const

// REQ-015: selectable character levels (1, the PHASE-01~03 fixed level, through
// the 5-level cap this Phase opens up to).
export const LEVELS = [1, 2, 3, 4, 5]

// REQ-016: how many of the 2 level-4 ASI points landed on `ability` (0, 1, or
// both, i.e. 2).
export function asiBonusFor(abilityScoreImprovement: (AbilityKey | null)[], ability: AbilityKey) {
  return abilityScoreImprovement.filter((picked) => picked === ability).length
}

export function createDefaultDraft(): CharacterDraft {
  return {
    ruleVersion: '2014',
    level: 1,
    ancestryId: 'human',
    chosenAbilityBonuses: [],
    chosenAncestrySkills: [],
    classId: 'bard',
    subclassId: '',
    backgroundId: 'noble',
    armorId: '',
    hasShield: false,
    baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    chosenSkills: [],
    chosenExpertiseSkills: [],
    chosenMetamagicOptions: [],
    chosenCantrips: [],
    chosenSpells: [],
    abilityScoreImprovement: [null, null],
    overrides: {},
    alignment: '',
    personalityTraits: '',
    ideals: '',
    bonds: '',
    flaws: '',
  }
}
