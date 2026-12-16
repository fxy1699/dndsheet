import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { loadDraft } from './storage/characterDraft'

beforeEach(() => {
  localStorage.clear()
})

describe('App', () => {
  it('autosaves a form change to local storage (REQ-006)', () => {
    render(<App />)
    const strInput = screen.getByLabelText('STR')
    fireEvent.change(strInput, { target: { value: '15' } })
    expect(loadDraft()?.baseAbilityScores.STR).toBe(15)
  })

  it('restores the saved draft on the next mount instead of starting blank', () => {
    const { unmount } = render(<App />)
    fireEvent.change(screen.getByLabelText('STR'), { target: { value: '15' } })
    unmount()

    render(<App />)
    expect(screen.getByLabelText('STR')).toHaveValue(15)
  })
})
