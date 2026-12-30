import { describe, expect, it } from 'vitest'
import { CLASS_BY_ID } from '../index'
import { cantrips } from './cantrips'
import { level1Spells } from './level1'
import { level2Spells } from './level2'
import { level3Spells } from './level3'
import { SPELLS, SPELL_BY_ID } from './index'

describe('PHASE-03 cantrip data (REQ-012)', () => {
  it('has 24 unique cantrips, all licensed as SRD 5.1 CC-BY-4.0', () => {
    expect(cantrips).toHaveLength(24)
    const ids = cantrips.map((spell) => spell.id)
    expect(new Set(ids).size).toBe(24)
    for (const spell of cantrips) {
      expect(spell.license).toBe('CC-BY-4.0')
      expect(spell.reference).toBe('SRD 5.1')
      expect(spell.level).toBe(0)
    }
  })

  it('every cantrip has non-empty casting time, range, components and duration', () => {
    for (const spell of cantrips) {
      expect(spell.castingTime.length).toBeGreaterThan(0)
      expect(spell.range.length).toBeGreaterThan(0)
      expect(spell.components.length).toBeGreaterThan(0)
      expect(spell.duration.length).toBeGreaterThan(0)
    }
  })

  it('spot-checks a few well-known cantrips against SRD 5.1', () => {
    const byId = Object.fromEntries(cantrips.map((s) => [s.id, s]))
    expect(byId['fire-bolt'].school).toBe('Evocation')
    expect(byId['fire-bolt'].range).toBe('120 feet')
    expect(byId['eldritch-blast'].components).toBe('V, S')
    expect(byId['true-strike'].duration).toBe('Concentration, up to 1 round')
    expect(byId['mage-hand'].duration).toBe('1 minute')
  })

  it('SPELL_BY_ID resolves every cantrip by id', () => {
    for (const spell of cantrips) {
      expect(SPELL_BY_ID[spell.id]).toBe(spell)
    }
  })
})

describe('PHASE-03/PHASE-04 1st-level spell data (REQ-012/REQ-017)', () => {
  it('has 49 unique 1st-level spells (47 from REQ-012 + 2 Paladin/Ranger-only additions), all licensed as SRD 5.1 CC-BY-4.0', () => {
    expect(level1Spells).toHaveLength(49)
    const ids = level1Spells.map((spell) => spell.id)
    expect(new Set(ids).size).toBe(49)
    for (const spell of level1Spells) {
      expect(spell.license).toBe('CC-BY-4.0')
      expect(spell.reference).toBe('SRD 5.1')
      expect(spell.level).toBe(1)
    }
  })

  it('every 1st-level spell has non-empty casting time, range, components and duration', () => {
    for (const spell of level1Spells) {
      expect(spell.castingTime.length).toBeGreaterThan(0)
      expect(spell.range.length).toBeGreaterThan(0)
      expect(spell.components.length).toBeGreaterThan(0)
      expect(spell.duration.length).toBeGreaterThan(0)
    }
  })

  it('spot-checks a few well-known 1st-level spells against SRD 5.1', () => {
    const byId = Object.fromEntries(level1Spells.map((s) => [s.id, s]))
    expect(byId['magic-missile'].school).toBe('Evocation')
    expect(byId['magic-missile'].range).toBe('120 feet')
    expect(byId['cure-wounds'].components).toBe('V, S')
    expect(byId['shield'].duration).toBe('1 round')
    expect(byId['mage-armor'].duration).toBe('8 hours')
  })

  it('spot-checks the 2 Paladin/Ranger-only 1st-level additions', () => {
    const byId = Object.fromEntries(level1Spells.map((s) => [s.id, s]))
    expect(byId['divine-favor'].school).toBe('Evocation')
    expect(byId['hunters-mark'].components).toBe('V')
  })
})

describe('PHASE-04 2nd-level spell data (REQ-017)', () => {
  it('has 54 unique 2nd-level spells (52 from the 6 original casters + 2 Paladin-only additions), all licensed as SRD 5.1 CC-BY-4.0', () => {
    expect(level2Spells).toHaveLength(54)
    const ids = level2Spells.map((spell) => spell.id)
    expect(new Set(ids).size).toBe(54)
    for (const spell of level2Spells) {
      expect(spell.license).toBe('CC-BY-4.0')
      expect(spell.reference).toBe('SRD 5.1')
      expect(spell.level).toBe(2)
    }
  })

  it('spot-checks the 2 Paladin-only 2nd-level additions', () => {
    const byId = Object.fromEntries(level2Spells.map((s) => [s.id, s]))
    expect(byId['branding-smite'].school).toBe('Evocation')
    expect(byId['find-steed'].school).toBe('Conjuration')
  })

  it('every 2nd-level spell has non-empty casting time, range, components and duration', () => {
    for (const spell of level2Spells) {
      expect(spell.castingTime.length).toBeGreaterThan(0)
      expect(spell.range.length).toBeGreaterThan(0)
      expect(spell.components.length).toBeGreaterThan(0)
      expect(spell.duration.length).toBeGreaterThan(0)
    }
  })

  it('spot-checks a few well-known 2nd-level spells against SRD 5.1', () => {
    const byId = Object.fromEntries(level2Spells.map((s) => [s.id, s]))
    expect(byId['invisibility'].school).toBe('Illusion')
    expect(byId['invisibility'].duration).toBe('Concentration, up to 1 hour')
    expect(byId['scorching-ray'].school).toBe('Evocation')
    expect(byId['hold-person'].components).toBe('V, S, M')
  })
})

describe('PHASE-04 3rd-level spell data (REQ-017)', () => {
  it('has 42 unique 3rd-level spells, all licensed as SRD 5.1 CC-BY-4.0', () => {
    expect(level3Spells).toHaveLength(42)
    const ids = level3Spells.map((spell) => spell.id)
    expect(new Set(ids).size).toBe(42)
    for (const spell of level3Spells) {
      expect(spell.license).toBe('CC-BY-4.0')
      expect(spell.reference).toBe('SRD 5.1')
      expect(spell.level).toBe(3)
    }
  })

  it('every 3rd-level spell has non-empty casting time, range, components and duration', () => {
    for (const spell of level3Spells) {
      expect(spell.castingTime.length).toBeGreaterThan(0)
      expect(spell.range.length).toBeGreaterThan(0)
      expect(spell.components.length).toBeGreaterThan(0)
      expect(spell.duration.length).toBeGreaterThan(0)
    }
  })

  it('spot-checks a few well-known 3rd-level spells against SRD 5.1', () => {
    const byId = Object.fromEntries(level3Spells.map((s) => [s.id, s]))
    expect(byId['fireball'].school).toBe('Evocation')
    expect(byId['fireball'].range).toBe('150 feet')
    expect(byId['counterspell'].components).toBe('S')
    expect(byId['haste'].duration).toBe('Concentration, up to 1 minute')
  })
})

describe('PHASE-03/PHASE-04 combined spell registry', () => {
  it('SPELLS and SPELL_BY_ID combine all 4 pools with no id collisions', () => {
    expect(SPELLS).toHaveLength(
      cantrips.length + level1Spells.length + level2Spells.length + level3Spells.length,
    )
    for (const spell of SPELLS) {
      expect(SPELL_BY_ID[spell.id]).toBe(spell)
    }
    expect(new Set(SPELLS.map((spell) => spell.id)).size).toBe(SPELLS.length)
  })
})

describe('PHASE-11 spell.classes field (closes BUG-002, TASK-065~068)', () => {
  it('every spell has a non-empty classes array naming only real class ids', () => {
    for (const spell of SPELLS) {
      expect(spell.classes.length).toBeGreaterThan(0)
      for (const classId of spell.classes) {
        expect(CLASS_BY_ID[classId], `${spell.id} names unknown class "${classId}"`).toBeDefined()
      }
    }
  })

  it('spot-checks classes against spells known to be shared/unique across classes', () => {
    // Shared across several classes (every one of them can normally learn it).
    expect(SPELL_BY_ID['mending'].classes.sort()).toEqual(
      ['bard', 'cleric', 'druid', 'sorcerer', 'wizard'].sort(),
    )
    // Class-exclusive spells.
    expect(SPELL_BY_ID['eldritch-blast'].classes).toEqual(['warlock'])
    expect(SPELL_BY_ID['vicious-mockery'].classes).toEqual(['bard'])
    expect(SPELL_BY_ID['hunters-mark'].classes).toEqual(['ranger'])
  })
})
