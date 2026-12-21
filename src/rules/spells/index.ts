import { cantrips } from './cantrips'
import { level1Spells } from './level1'
import { level2Spells } from './level2'
import { level3Spells } from './level3'
import type { Spell, SpellCountRule } from '../types'

export { cantrips, level1Spells, level2Spells, level3Spells }

export const SPELLS: Spell[] = [...cantrips, ...level1Spells, ...level2Spells, ...level3Spells]

export const SPELL_BY_ID: Record<string, Spell> = Object.fromEntries(
  SPELLS.map((spell) => [spell.id, spell]),
)

// REQ-016/REQ-017: resolves a SpellCountRule into a concrete number of
// spells a character can pick, given their current level and (for the
// ability-modifier-scaling shapes) their spellcasting ability modifier.
export function resolveSpellCount(
  rule: SpellCountRule,
  level: number,
  abilityModifier: number,
): number {
  switch (rule.kind) {
    case 'fixed':
      return rule.base + (level >= 4 ? (rule.levelFourBonus ?? 0) : 0)
    case 'knownByLevel':
      return rule.byLevel[level - 1] ?? 0
    case 'levelPlusAbilityModifier':
      return Math.max(1, level + abilityModifier)
    case 'halfLevelPlusAbilityModifier':
      return Math.max(1, Math.floor(level / 2) + abilityModifier)
  }
}

// REQ-017: the highest spell level a character can currently pick from,
// given their class's caster type and character level. Gates `SpellPoolRule
// .pool` (which spans every level the class can ever reach in 1~5) down to
// what's actually available right now. 0 means no spells yet (half-casters
// below character level 2).
export function maxSpellLevelAvailable(
  spellcasterType: 'full' | 'half' | undefined,
  level: number,
): number {
  if (!spellcasterType) {
    return 0
  }
  if (spellcasterType === 'half') {
    if (level < 2) return 0
    if (level < 5) return 1
    return 2
  }
  // 'full' (and Warlock, whose Pact Magic slot structure differs but shares
  // this max-spell-level curve within levels 1~5).
  if (level < 3) return 1
  if (level < 5) return 2
  return 3
}
