import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { loadDraft } from './storage/characterDraft'
import zhCNCommon from './i18n/locales/zh-CN/common.json'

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

  it('switches between the creation form and the review screen', () => {
    render(<App />)
    expect(screen.getByLabelText('STR')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: zhCNCommon.characterCreation.reviewButton }))
    expect(screen.queryByLabelText('STR')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: zhCNCommon.characterReview.backButton }))
    expect(screen.getByLabelText('STR')).toBeInTheDocument()
  })

  it('shows the Fan Content Policy legal notice on both the creation and review screens (ADR-0001)', () => {
    render(<App />)
    expect(screen.getByText(zhCNCommon.app.legalNotice)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: zhCNCommon.characterCreation.reviewButton }))
    expect(screen.getByText(zhCNCommon.app.legalNotice)).toBeInTheDocument()
  })
})
