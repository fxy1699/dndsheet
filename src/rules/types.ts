/**
 * Type definitions for D&D rule data.
 *
 * Per ADR-0001 (docs/architecture/decisions/0001-dnd-rule-content-sourcing.md),
 * rule data is kept in separate directories by license source, never merged
 * into one inseparable structure:
 *
 *   src/rules/srd/...          CC BY 4.0 (SRD content, freely redistributable)
 *   src/rules/fan-content/...  Fan Content Policy (free, non-commercial, revocable)
 *
 * Every piece of rule data carries a RuleSource so its origin can be shown
 * at runtime; if a license is ever revoked, the corresponding directory can
 * be deleted without touching the rest of the data.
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
  level1Features: string[]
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
