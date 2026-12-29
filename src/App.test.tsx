import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { loadDraft } from './storage/characterDraft'
import zhCNCommon from './i18n/locales/zh-CN/common.json'

beforeEach(() => {
  localStorage.clear()
})

// The default draft is a Bard (REQ-013), which needs 2 cantrips and 4
// 1st-level spells chosen before the form is considered complete — kept
// here even though nothing blocks on completeness anymore (REQ-032), since
// the spell drawer buttons themselves still need a couple of picks made to
// exercise them in these tests.
function chooseRequiredSpells() {
  fireEvent.click(screen.getByRole('button', { name: /选择戏法/ }))
  const cantripDialog = screen.getByRole('dialog', {
    name: zhCNCommon.characterCreation.cantripsLabel,
  })
  const cantripCheckboxes = within(cantripDialog).getAllByRole('checkbox')
  fireEvent.click(cantripCheckboxes[0])
  fireEvent.click(cantripCheckboxes[1])
  fireEvent.click(
    within(cantripDialog).getByRole('button', {
      name: zhCNCommon.characterCreation.spellDrawerClose,
    }),
  )

  fireEvent.click(screen.getByRole('button', { name: /选择法术/ }))
  const spellsDialog = screen.getByRole('dialog', {
    name: zhCNCommon.characterCreation.spellsLabel,
  })
  const spellCheckboxes = within(spellsDialog).getAllByRole('checkbox')
  fireEvent.click(spellCheckboxes[0])
  fireEvent.click(spellCheckboxes[1])
  fireEvent.click(spellCheckboxes[2])
  fireEvent.click(spellCheckboxes[3])
  fireEvent.click(
    within(spellsDialog).getByRole('button', {
      name: zhCNCommon.characterCreation.spellDrawerClose,
    }),
  )
}

// REQ-030 (PHASE-10): there is no more "create" vs "review" step to switch
// between — App always renders the single merged sheet. Interaction coverage
// for the form/review content itself lives in CharacterSheet.test.tsx; these
// tests only cover what's specific to App (autosave/restore wiring, legal
// notice).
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

  it('shows the Fan Content Policy legal notice (ADR-0001)', () => {
    render(<App />)
    expect(screen.getByText(zhCNCommon.app.legalNotice)).toBeInTheDocument()
    chooseRequiredSpells()
    expect(screen.getByText(zhCNCommon.app.legalNotice)).toBeInTheDocument()
  })

  it('shows the calculated sheet immediately, with no separate step to unlock (REQ-030)', () => {
    render(<App />)
    // Both the form control and its calculated counterpart are visible at
    // once — there's no "go review" action gating the sheet into view.
    expect(screen.getByLabelText('STR')).toBeInTheDocument()
    expect(
      screen.getByRole('table', { name: zhCNCommon.characterReview.savingThrowsTitle }),
    ).toBeInTheDocument()
  })
})
