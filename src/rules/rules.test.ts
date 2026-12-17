import { describe, expect, it } from 'vitest'
import {
  bard,
  dragonborn,
  dwarf,
  elf,
  gnome,
  halfElf,
  halfOrc,
  halfling,
  human,
  noble,
  tiefling,
} from './index'

const allAncestries = [human, dragonborn, dwarf, elf, gnome, halfElf, halfOrc, halfling, tiefling]

describe('rule source tagging (ADR-0001)', () => {
  it('SRD-derived data is tagged CC-BY-4.0', () => {
    for (const item of [...allAncestries, bard]) {
      expect(item.license).toBe('CC-BY-4.0')
    }
  })

  it('non-SRD data is tagged Fan Content Policy', () => {
    expect(noble.license).toBe('FAN-CONTENT-POLICY')
  })
})

describe('PHASE-02 ancestry data (REQ-008)', () => {
  it('covers all 9 SRD 5.1 ancestries with a unique id', () => {
    const ids = allAncestries.map((item) => item.id)
    expect(ids).toHaveLength(9)
    expect(new Set(ids).size).toBe(9)
  })

  it('every ancestry has a positive speed and at least one language', () => {
    for (const item of allAncestries) {
      expect(item.speed).toBeGreaterThan(0)
      expect(item.languages.length).toBeGreaterThan(0)
    }
  })

  it('dragonborn gets +2 STR and +1 CHA', () => {
    expect(dragonborn.abilityScoreIncrease).toEqual({ STR: 2, CHA: 1 })
  })

  it('dwarf (hill) gets +2 CON and +1 WIS, and is slower than the other medium ancestries', () => {
    expect(dwarf.abilityScoreIncrease).toEqual({ CON: 2, WIS: 1 })
    expect(dwarf.speed).toBe(25)
  })

  it('elf (high) gets +2 DEX and +1 INT', () => {
    expect(elf.abilityScoreIncrease).toEqual({ DEX: 2, INT: 1 })
  })

  it('gnome (rock) gets +2 INT and +1 CON, and is Small', () => {
    expect(gnome.abilityScoreIncrease).toEqual({ INT: 2, CON: 1 })
    expect(gnome.size).toBe('Small')
  })

  it('half-elf gets a guaranteed +2 CHA (choice-based +1s are not modeled numerically)', () => {
    expect(halfElf.abilityScoreIncrease).toEqual({ CHA: 2 })
  })

  it('half-orc gets +2 STR and +1 CON', () => {
    expect(halfOrc.abilityScoreIncrease).toEqual({ STR: 2, CON: 1 })
  })

  it('halfling (lightfoot) gets +2 DEX and +1 CHA, and is Small', () => {
    expect(halfling.abilityScoreIncrease).toEqual({ DEX: 2, CHA: 1 })
    expect(halfling.size).toBe('Small')
  })

  it('tiefling gets +1 INT and +2 CHA', () => {
    expect(tiefling.abilityScoreIncrease).toEqual({ INT: 1, CHA: 2 })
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
