import { describe, expect, it } from 'vitest'
import { bard, human, noble } from './index'

describe('rule source tagging (ADR-0001)', () => {
  it('SRD-derived data is tagged CC-BY-4.0', () => {
    for (const item of [human, bard]) {
      expect(item.license).toBe('CC-BY-4.0')
    }
  })

  it('non-SRD data is tagged Fan Content Policy', () => {
    expect(noble.license).toBe('FAN-CONTENT-POLICY')
  })
})

describe('first acceptance sample data (human bard noble, level 1)', () => {
  it('human grants +1 to all six ability scores', () => {
    const total = Object.values(human.abilityScoreIncrease).reduce((sum, n) => sum + n, 0)
    expect(total).toBe(6)
  })

  it('bard has a d8 hit die and chooses 3 skills', () => {
    expect(bard.hitDie).toBe(8)
    expect(bard.skillChoices.count).toBe(3)
  })

  it('noble grants History and Persuasion proficiency', () => {
    expect(noble.skillProficiencies).toEqual(['History', 'Persuasion'])
  })
})
