import { describe, expect, it } from 'vitest'
import { cantrips } from './cantrips'
import { level1Spells } from './level1'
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

describe('PHASE-03 1st-level spell data (REQ-012)', () => {
  it('has 47 unique 1st-level spells, all licensed as SRD 5.1 CC-BY-4.0', () => {
    expect(level1Spells).toHaveLength(47)
    const ids = level1Spells.map((spell) => spell.id)
    expect(new Set(ids).size).toBe(47)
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

  it('SPELLS and SPELL_BY_ID combine cantrips and 1st-level spells with no id collisions', () => {
    expect(SPELLS).toHaveLength(cantrips.length + level1Spells.length)
    for (const spell of level1Spells) {
      expect(SPELL_BY_ID[spell.id]).toBe(spell)
    }
  })
})
