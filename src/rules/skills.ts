import type { AbilityKey } from './types'

// The 18 skills and their governing ability, per SRD 5.1 (unchanged in SRD 5.2).
// This is a fixed rules-mechanics table, not a per-item content record, so it
// doesn't carry a RuleSource the way ancestries/classes/backgrounds do.
export const SKILL_ABILITY: Record<string, AbilityKey> = {
  Acrobatics: 'DEX',
  'Animal Handling': 'WIS',
  Arcana: 'INT',
  Athletics: 'STR',
  Deception: 'CHA',
  History: 'INT',
  Insight: 'WIS',
  Intimidation: 'CHA',
  Investigation: 'INT',
  Medicine: 'WIS',
  Nature: 'INT',
  Perception: 'WIS',
  Performance: 'CHA',
  Persuasion: 'CHA',
  Religion: 'INT',
  'Sleight of Hand': 'DEX',
  Stealth: 'DEX',
  Survival: 'WIS',
}

export const ALL_SKILLS = Object.keys(SKILL_ABILITY)
