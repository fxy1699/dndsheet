import { describe, expect, it } from 'vitest'
import {
  barbarian,
  bard,
  cleric,
  dragonborn,
  druid,
  dwarf,
  elf,
  fighter,
  gnome,
  halfElf,
  halfOrc,
  halfling,
  human,
  monk,
  noble,
  paladin,
  ranger,
  rogue,
  sorcerer,
  tiefling,
  warlock,
  wizard,
} from './index'

const allAncestries = [human, dragonborn, dwarf, elf, gnome, halfElf, halfOrc, halfling, tiefling]
const allClasses = [
  bard,
  barbarian,
  cleric,
  druid,
  fighter,
  monk,
  paladin,
  ranger,
  rogue,
  sorcerer,
  warlock,
  wizard,
]
const level1SubclassClasses = [cleric, sorcerer, warlock]

describe('rule source tagging (ADR-0001)', () => {
  it('SRD-derived data is tagged CC-BY-4.0', () => {
    for (const item of [...allAncestries, ...allClasses]) {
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

describe('PHASE-02 class data (REQ-008)', () => {
  it('covers all 12 SRD 5.1 classes with a unique id', () => {
    const ids = allClasses.map((item) => item.id)
    expect(ids).toHaveLength(12)
    expect(new Set(ids).size).toBe(12)
  })

  it('every class has a positive hit die and at least one skill choice', () => {
    for (const item of allClasses) {
      expect(item.hitDie).toBeGreaterThan(0)
      expect(item.skillChoices.count).toBeGreaterThan(0)
      expect(item.skillChoices.options.length).toBeGreaterThanOrEqual(item.skillChoices.count)
    }
  })

  it('only Cleric, Sorcerer and Warlock choose a subclass at level 1', () => {
    const level1SubclassIds = new Set(level1SubclassClasses.map((item) => item.id))
    const subclassPattern = /Domain|Origin|Patron|Archetype|Path|Circle|Tradition|Oath/

    for (const item of level1SubclassClasses) {
      expect(item.level1Features.join(' ')).toMatch(subclassPattern)
    }
    for (const item of allClasses) {
      if (level1SubclassIds.has(item.id)) continue
      expect(item.level1Features.join(' ')).not.toMatch(subclassPattern)
    }
  })

  it('barbarian has a d12 hit die and STR/CON saves', () => {
    expect(barbarian.hitDie).toBe(12)
    expect(barbarian.savingThrowProficiencies).toEqual(['STR', 'CON'])
  })

  it('cleric includes Life Domain level 1 features', () => {
    expect(cleric.level1Features).toContain('Divine Domain (Life Domain)')
  })

  it('sorcerer includes Draconic Bloodline level 1 features', () => {
    expect(sorcerer.level1Features).toContain('Sorcerous Origin (Draconic Bloodline)')
  })

  it('warlock includes The Fiend level 1 feature', () => {
    expect(warlock.level1Features).toContain('Otherworldly Patron (The Fiend)')
  })

  it('wizard has a d6 hit die and no armor proficiencies', () => {
    expect(wizard.hitDie).toBe(6)
    expect(wizard.armorProficiencies).toEqual([])
  })
})

describe('PHASE-02 spellcasting flag (REQ-009)', () => {
  it('only classes with Spellcasting/Pact Magic at level 1 carry a spellcastingAbility', () => {
    const level1Casters = [bard, cleric, druid, sorcerer, warlock, wizard]
    const level1NonCasters = [barbarian, fighter, monk, paladin, ranger, rogue]

    for (const item of level1Casters) {
      expect(item.spellcastingAbility).toBeDefined()
    }
    for (const item of level1NonCasters) {
      expect(item.spellcastingAbility).toBeUndefined()
    }
  })

  it('paladin and ranger have no spellcastingAbility because Spellcasting is a 2nd-level feature in the 2014 rules', () => {
    expect(paladin.spellcastingAbility).toBeUndefined()
    expect(ranger.spellcastingAbility).toBeUndefined()
  })

  it('each caster uses the SRD 5.1 spellcasting ability for its class', () => {
    expect(bard.spellcastingAbility).toBe('CHA')
    expect(cleric.spellcastingAbility).toBe('WIS')
    expect(druid.spellcastingAbility).toBe('WIS')
    expect(sorcerer.spellcastingAbility).toBe('CHA')
    expect(warlock.spellcastingAbility).toBe('CHA')
    expect(wizard.spellcastingAbility).toBe('INT')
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
