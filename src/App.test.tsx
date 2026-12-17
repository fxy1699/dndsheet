import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { loadDraft } from './storage/characterDraft'
import zhCNCommon from './i18n/locales/zh-CN/common.json'

beforeEach(() => {
  localStorage.clear()
})

function chooseThreeSkills() {
  const checkboxes = screen.getAllByRole('checkbox')
  fireEvent.click(checkboxes[0])
  fireEvent.click(checkboxes[1])
  fireEvent.click(checkboxes[2])
}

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

  it('switches between the creation form and the review screen', () => {
    render(<App />)
    expect(screen.getByLabelText('STR')).toBeInTheDocument()
    chooseThreeSkills()

    fireEvent.click(screen.getByRole('button', { name: zhCNCommon.characterCreation.reviewButton }))
    expect(screen.queryByLabelText('STR')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: zhCNCommon.characterReview.backButton }))
    expect(screen.getByLabelText('STR')).toBeInTheDocument()
  })

  it('shows the Fan Content Policy legal notice on both the creation and review screens (ADR-0001)', () => {
    render(<App />)
    expect(screen.getByText(zhCNCommon.app.legalNotice)).toBeInTheDocument()
    chooseThreeSkills()

    fireEvent.click(screen.getByRole('button', { name: zhCNCommon.characterCreation.reviewButton }))
    expect(screen.getByText(zhCNCommon.app.legalNotice)).toBeInTheDocument()
  })

  it('disables the review button until required fields are filled (missing-field prompt)', () => {
    render(<App />)
    const reviewButton = screen.getByRole('button', {
      name: zhCNCommon.characterCreation.reviewButton,
    })
    expect(reviewButton).toBeDisabled()
    expect(screen.getByText(zhCNCommon.characterCreation.incompleteFormHint)).toBeInTheDocument()

    chooseThreeSkills()
    expect(reviewButton).toBeEnabled()
    expect(
      screen.queryByText(zhCNCommon.characterCreation.incompleteFormHint),
    ).not.toBeInTheDocument()
  })

  it('treats a cleared ability score as missing, not zero', () => {
    render(<App />)
    chooseThreeSkills()
    const reviewButton = screen.getByRole('button', {
      name: zhCNCommon.characterCreation.reviewButton,
    })
    expect(reviewButton).toBeEnabled()

    fireEvent.change(screen.getByLabelText('STR'), { target: { value: '' } })
    expect(reviewButton).toBeDisabled()
    expect(screen.getByText(zhCNCommon.characterCreation.abilityScoreRequired)).toBeInTheDocument()
  })
})
