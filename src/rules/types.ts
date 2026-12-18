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
 * A single spell (REQ-012). PHASE-03 only models 1-level-range spells
 * (level 0 = cantrip, level 1 = 1st-level); there is no field reserved for
 * higher levels since the product doesn't support them yet (REQ-002).
 */
export interface Spell extends RuleSource {
  id: string
  name: string
  level: 0 | 1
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
