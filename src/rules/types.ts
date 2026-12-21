/**
 * Type definitions for D&D rule data.
 *
 * Per ADR-0001 (docs/architecture/decisions/0001-dnd-rule-content-sourcing.md,
 * see its Amendment), rule data is organized by content type (ancestries/
 * classes/backgrounds), not by license. Every piece of data carries a
 * RuleSource (license + reference) instead, the same way 5etools tags each
 * entry with its source book rather than splitting files by license.
 */
export type RuleLicense = 'CC-BY-4.0' | 'FAN-CONTENT-POLICY'

export interface RuleSource {
  license: RuleLicense
  /** e.g. "SRD 5.1" or "2014 Player's Handbook (used under the Fan Content Policy)" */
  reference: string
}

export type AbilityKey = 'STR' | 'DEX' | 'CON' | 'INT' | 'WIS' | 'CHA'

export interface Ancestry extends RuleSource {
  id: string
  name: string
  abilityScoreIncrease: Partial<Record<AbilityKey, number>>
  speed: number
  size: 'Small' | 'Medium'
  traits: string[]
  languages: string[]
}

export interface SkillChoice {
  count: number
  options: string[]
}

/**
 * How many spells of a given level a class knows/prepares at level 1, and
 * which spell ids it can pick from (REQ-013). SRD 5.1 has three different
 * named mechanisms (spellbook, known spells, full-list preparation), but
 * they're unified into this one "pick N from a pool" shape:
 * - known-casters (e.g. Bard, Sorcerer, Warlock) use a fixed `count`.
 * - prepared-casters and the spellbook class (Cleric/Druid/Wizard) scale
 *   with their spellcasting ability modifier instead of a flat number; the
 *   modifier isn't known until a character's ability scores are chosen, so
 *   it's resolved later (see `resolveSpellCount`), not stored here.
 */
export interface SpellPoolRule {
  pool: string[]
  count: number | { base: number; scalesWithAbilityModifier: true }
}

export interface CharacterClass extends RuleSource {
  id: string
  name: string
  hitDie: number
  primaryAbility: AbilityKey[]
  savingThrowProficiencies: AbilityKey[]
  armorProficiencies: string[]
  weaponProficiencies: string[]
  skillChoices: SkillChoice
  /** e.g. Bard's "three musical instruments of your choice" */
  toolChoices?: SkillChoice
  level1Features: string[]
  /**
   * The ability used for spell save DC and spell attack bonus (REQ-009).
   * Undefined for non-spellcasting classes. PHASE-02 only derives this flag
   * and its two numeric values — no spell slots or spell list management.
   */
  spellcastingAbility?: AbilityKey
  /**
   * Which spells this class can pick at level 1, and how many (REQ-013).
   * Undefined for non-spellcasting classes and for Paladin/Ranger, which
   * have `spellcastingAbility` unset too (no Spellcasting feature until
   * level 2, see PHASE-02/PHASE-03 plan deviations).
   */
  spellSelection?: {
    cantrips: SpellPoolRule
    level1: SpellPoolRule
  }
}

export type SpellSchool =
  | 'Abjuration'
  | 'Conjuration'
  | 'Divination'
  | 'Enchantment'
  | 'Evocation'
  | 'Illusion'
  | 'Necromancy'
  | 'Transmutation'

/**
 * A single spell. PHASE-03 modeled cantrips (0) and 1st-level (1) spells;
 * PHASE-04 (REQ-017) extends this to 2nd- and 3rd-level spells to match the
 * 2~5 character level range it opens up (REQ-015). Levels above 3 aren't
 * reachable within that range, so there's no field for them yet.
 */
export interface Spell extends RuleSource {
  id: string
  name: string
  level: 0 | 1 | 2 | 3
  school: SpellSchool
  castingTime: string
  range: string
  components: string
  duration: string
  description: string
}

export interface Background extends RuleSource {
  id: string
  name: string
  skillProficiencies: string[]
  toolProficiencies: string[]
  languageCount: number
  equipment: string[]
  feature: {
    name: string
    description: string
  }
}
