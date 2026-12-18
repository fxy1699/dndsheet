import type { AbilityKey } from '../../rules/types'

// PHASE-01 only ships the 2014 ancestry/class/background data (TASK-003),
// so '2024' exists as a selectable rule version (REQ-001) but has no data
// behind it yet; the form keeps it visible and disabled rather than hidden.
export type RuleVersion = '2014' | '2024'

export interface CharacterDraft {
  ruleVersion: RuleVersion
  /** Ids into ANCESTRY_BY_ID / CLASS_BY_ID / BACKGROUND_BY_ID (REQ-008: all SRD 5.1 ancestries/classes, background range unchanged). */
  ancestryId: string
  classId: string
  backgroundId: string
  baseAbilityScores: Record<AbilityKey, number>
  /** The chosen class's skill-choice count (REQ-008 generalizes PHASE-01's bard-only "choose any three skills"). */
  chosenSkills: string[]
  /** Spell ids picked from the chosen class's `spellSelection` pools (REQ-013). Empty for non-spellcasting classes. */
  chosenCantrips: string[]
  chosenLevel1Spells: string[]
  /**
   * House-rule manual overrides (REQ-007): keyed by a field id such as
   * `ability.STR`, `savingThrow.DEX`, `skill.History`, `hitPoints`. A value
   * present here replaces the calculated total for that field and is shown
   * marked as a manual adjustment rather than silently overwriting it.
   */
  overrides: Record<string, number>
}

export const ABILITY_KEYS: AbilityKey[] = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']

export function createDefaultDraft(): CharacterDraft {
  return {
    ruleVersion: '2014',
    ancestryId: 'human',
    classId: 'bard',
    backgroundId: 'noble',
    baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    chosenSkills: [],
    chosenCantrips: [],
    chosenLevel1Spells: [],
    overrides: {},
  }
}
