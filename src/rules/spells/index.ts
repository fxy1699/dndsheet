import { cantrips } from './cantrips'
import { level1Spells } from './level1'
import { level2Spells } from './level2'
import { level3Spells } from './level3'
import type { Spell, SpellPoolRule } from '../types'

export { cantrips, level1Spells, level2Spells, level3Spells }

export const SPELLS: Spell[] = [...cantrips, ...level1Spells, ...level2Spells, ...level3Spells]

export const SPELL_BY_ID: Record<string, Spell> = Object.fromEntries(
  SPELLS.map((spell) => [spell.id, spell]),
)

// REQ-013: resolves a SpellPoolRule's count into a concrete number of spells
// a level-1 character can pick. Ability-modifier-scaling classes (Cleric,
// Druid, Wizard) need the caster's spellcasting ability modifier; known-
// casters (Bard, Sorcerer, Warlock) ignore it and use their fixed count.
export function resolveSpellCount(rule: SpellPoolRule, abilityModifier: number): number {
  if (typeof rule.count === 'number') {
    return rule.count
  }
  return Math.max(1, rule.count.base + abilityModifier)
}
