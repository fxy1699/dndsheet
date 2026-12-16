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
})
