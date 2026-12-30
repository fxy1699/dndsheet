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

// REQ-013/REQ-017 (closes BUG-002, TASK-069): each class's candidate spell
// pool is derived by filtering on `Spell.classes` instead of being
// hand-copied into every eligible class's `spellSelection.pool` array —
// adding a spell to a new class's list now only means editing that spell's
// own `classes` field, not the class file too. Cantrips and 1st-3rd-level
// spells stay separate pools (matching `CharacterClass.spellSelection`'s
// shape: a class's cantrip count/pool is tracked apart from its combined
// 1st-3rd-level spell count/pool).
export function cantripIdsForClass(classId: string): string[] {
  return cantrips.filter((spell) => spell.classes.includes(classId)).map((spell) => spell.id)
}

export function spellIdsForClass(classId: string): string[] {
  return [...level1Spells, ...level2Spells, ...level3Spells]
    .filter((spell) => spell.classes.includes(classId))
    .map((spell) => spell.id)
}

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

// REQ-017/REQ-022: the highest spell level a character can currently pick
// from, given their caster type and character level. Gates `SpellPoolRule
// .pool` (which spans every level the class can ever reach in 1~5) down to
// what's actually available right now. 0 means no spells yet (half-casters
// below character level 2, third-casters below character level 3).
export function maxSpellLevelAvailable(
  spellcasterType: 'full' | 'half' | 'third' | undefined,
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
  if (spellcasterType === 'third') {
    // Eldritch Knight/Arcane Trickster (REQ-021/REQ-022): gains spellcasting
    // at level 3, stays at 1st-level spells through level 5 (2nd level
    // needs character level 7, out of this Phase's range).
    return level < 3 ? 0 : 1
  }
  // 'full' (and Warlock, whose Pact Magic slot structure differs but shares
  // this max-spell-level curve within levels 1~5).
  if (level < 3) return 1
  if (level < 5) return 2
  return 3
}
