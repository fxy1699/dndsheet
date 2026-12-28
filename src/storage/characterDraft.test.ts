import { beforeEach, describe, expect, it } from 'vitest'
import { createDefaultDraft } from '../features/character-creation/types'
import { clearDraft, loadDraft, saveDraft } from './characterDraft'

beforeEach(() => {
  localStorage.clear()
})

describe('characterDraft storage', () => {
  it('returns null when nothing has been saved', () => {
    expect(loadDraft()).toBeNull()
  })

  it('round-trips a saved draft', () => {
    const draft = { ...createDefaultDraft(), chosenSkills: ['History'] }
    saveDraft(draft)
    expect(loadDraft()).toEqual(draft)
  })

  it('clearDraft removes the saved draft', () => {
    saveDraft(createDefaultDraft())
    clearDraft()
    expect(loadDraft()).toBeNull()
  })

  it('ignores corrupted data instead of throwing', () => {
    localStorage.setItem('dndsheet:character-draft', '{not json')
    expect(loadDraft()).toBeNull()
  })

  it('ignores data that is valid JSON but not a CharacterDraft shape', () => {
    localStorage.setItem('dndsheet:character-draft', JSON.stringify({ foo: 'bar' }))
    expect(loadDraft()).toBeNull()
  })

  it('defaults a pre-REQ-008 draft (no ancestryId/classId/backgroundId) to the PHASE-01 combination', () => {
    const legacyDraft = {
      ruleVersion: '2014',
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
      chosenSkills: [],
    }
    localStorage.setItem('dndsheet:character-draft', JSON.stringify(legacyDraft))

    const loaded = loadDraft()

    expect(loaded?.ancestryId).toBe('human')
    expect(loaded?.classId).toBe('bard')
    expect(loaded?.backgroundId).toBe('noble')
  })

  it('defaults a pre-REQ-015 draft (no level field) to level 1', () => {
    const legacyDraft = {
      ruleVersion: '2014',
      ancestryId: 'human',
      classId: 'bard',
      backgroundId: 'noble',
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
      chosenSkills: [],
    }
    localStorage.setItem('dndsheet:character-draft', JSON.stringify(legacyDraft))

    expect(loadDraft()?.level).toBe(1)
  })

  it('defaults a pre-REQ-016 draft (no abilityScoreImprovement field) to no ASI picks', () => {
    const legacyDraft = {
      ruleVersion: '2014',
      level: 4,
      ancestryId: 'human',
      classId: 'bard',
      backgroundId: 'noble',
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
      chosenSkills: [],
    }
    localStorage.setItem('dndsheet:character-draft', JSON.stringify(legacyDraft))

    expect(loadDraft()?.abilityScoreImprovement).toEqual([null, null])
  })

  it('defaults a pre-REQ-029 draft (no alignment/personality fields) to all empty', () => {
    const legacyDraft = {
      ruleVersion: '2014',
      level: 1,
      ancestryId: 'human',
      classId: 'bard',
      backgroundId: 'noble',
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
      chosenSkills: [],
    }
    localStorage.setItem('dndsheet:character-draft', JSON.stringify(legacyDraft))

    const loaded = loadDraft()

    expect(loaded?.alignment).toBe('')
    expect(loaded?.personalityTraits).toBe('')
    expect(loaded?.ideals).toBe('')
    expect(loaded?.bonds).toBe('')
    expect(loaded?.flaws).toBe('')
  })
})
