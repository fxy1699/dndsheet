import { cantrips } from './cantrips'
import type { Spell } from '../types'

export { cantrips }

// TASK-021 adds `level1Spells` here once the 47 1st-level spells are
// transcribed; until then this barrel only covers cantrips (REQ-012).
export const SPELLS: Spell[] = [...cantrips]

export const SPELL_BY_ID: Record<string, Spell> = Object.fromEntries(
  SPELLS.map((spell) => [spell.id, spell]),
)
