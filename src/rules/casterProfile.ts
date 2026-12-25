import type { AbilityKey, CharacterClass, SpellPoolRule, Subclass } from './types'

/**
 * The spellcasting source actually in effect for a character (REQ-022): a
 * subclass that grafts on its own spellcasting (Eldritch Knight, Arcane
 * Trickster) takes over from the class's own fields, which are otherwise
 * undefined for those two classes. Every other class/subclass combination
 * just uses the class's own fields, unchanged from REQ-009/REQ-013/REQ-017.
 */
export interface CasterProfile {
  ability: AbilityKey
  casterType: 'full' | 'half' | 'third'
  cantrips?: SpellPoolRule
  spells: SpellPoolRule
}

export function resolveCasterProfile(
  characterClass: CharacterClass,
  subclass: Subclass | undefined,
): CasterProfile | undefined {
  if (subclass?.spellcasting) {
    return {
      ability: subclass.spellcasting.ability,
      casterType: subclass.spellcasting.casterType,
      cantrips: subclass.spellcasting.cantrips,
      spells: subclass.spellcasting.spells,
    }
  }
  if (
    characterClass.spellcastingAbility &&
    characterClass.spellcasterType &&
    characterClass.spellSelection
  ) {
    const extension = subclass?.spellPoolExtension ?? []
    return {
      ability: characterClass.spellcastingAbility,
      casterType: characterClass.spellcasterType,
      cantrips: characterClass.spellSelection.cantrips,
      spells:
        extension.length > 0
          ? {
              ...characterClass.spellSelection.spells,
              pool: [...characterClass.spellSelection.spells.pool, ...extension],
            }
          : characterClass.spellSelection.spells,
    }
  }
  return undefined
}
