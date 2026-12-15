/**
 * D&D 规则数据的类型定义。
 *
 * 按 ADR-0001（docs/architecture/decisions/0001-dnd-rule-content-sourcing.md），
 * 规则数据按授权来源分开存放，不混在同一个不可拆分的结构里：
 *
 *   src/rules/srd/...          CC BY 4.0（SRD 范围内容，可自由分发）
 *   src/rules/fan-content/...  Fan Content Policy（免费、非商业，许可可能被撤销）
 *
 * 每条规则数据都带上 RuleSource，运行时和展示时都能区分来源；
 * 如果某个授权被撤销，可以直接删掉对应目录而不影响其他数据。
 */
export type RuleLicense = 'CC-BY-4.0' | 'FAN-CONTENT-POLICY'

export interface RuleSource {
  license: RuleLicense
  /** 具体出处，例如 "SRD 5.1" 或 "2014 Player's Handbook（依据 Fan Content Policy 使用）" */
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
