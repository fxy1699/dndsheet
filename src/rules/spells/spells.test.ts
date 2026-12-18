import { describe, expect, it } from 'vitest'
import { cantrips } from './cantrips'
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
    expect(SPELLS).toHaveLength(cantrips.length)
  })
})
