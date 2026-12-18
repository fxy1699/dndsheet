import { cantrips } from './cantrips'
import { level1Spells } from './level1'
import type { Spell } from '../types'

export { cantrips, level1Spells }

export const SPELLS: Spell[] = [...cantrips, ...level1Spells]

export const SPELL_BY_ID: Record<string, Spell> = Object.fromEntries(
  SPELLS.map((spell) => [spell.id, spell]),
)
