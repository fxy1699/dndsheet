import type { AbilityKey } from '../../rules/types'

// PHASE-01 only ships the 2014 ancestry/class/background data (TASK-003),
// so '2024' exists as a selectable rule version (REQ-001) but has no data
// behind it yet; the form keeps it visible and disabled rather than hidden.
export type RuleVersion = '2014' | '2024'

export interface CharacterDraft {
  ruleVersion: RuleVersion
  baseAbilityScores: Record<AbilityKey, number>
  /** Bard's "choose any three skills" (REQ-003 fixes ancestry/class/background, not this choice) */
  chosenSkills: string[]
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
    baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    chosenSkills: [],
    overrides: {},
  }
}
