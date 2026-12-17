import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useState } from 'react'
import { CharacterCreationForm } from './CharacterCreationForm'
import { createDefaultDraft, type CharacterDraft } from './types'
import zhCNCommon from '../../i18n/locales/zh-CN/common.json'

function Harness() {
  const [draft, setDraft] = useState<CharacterDraft>(createDefaultDraft())
  return <CharacterCreationForm value={draft} onChange={setDraft} />
}

describe('CharacterCreationForm', () => {
  it('defaults to the PHASE-01 sample combination and fixes level to 1', () => {
    render(<Harness />)
    expect(screen.getByRole('combobox', { name: '种族' })).toHaveValue('human')
    expect(screen.getByRole('combobox', { name: '职业' })).toHaveValue('bard')
    expect(screen.getByRole('combobox', { name: '背景' })).toHaveValue('noble')
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('offers all 9 SRD ancestries and 12 SRD classes as real choices (REQ-008)', () => {
    render(<Harness />)
    const ancestryOptions = screen
      .getByRole('combobox', { name: '种族' })
      .querySelectorAll('option')
    const classOptions = screen.getByRole('combobox', { name: '职业' }).querySelectorAll('option')
    expect(ancestryOptions).toHaveLength(9)
    expect(classOptions).toHaveLength(12)
    expect(screen.getByText(zhCNCommon.contentNames.Dragonborn)).toBeInTheDocument()
    expect(screen.getByText(zhCNCommon.contentNames.Wizard)).toBeInTheDocument()
  })

  it('disables the 2024 rule version option (REQ-001/REQ-003)', () => {
    render(<Harness />)
    const option2024 = screen.getByRole('option', { name: /2024/ })
    expect(option2024).toBeDisabled()
  })

  it('caps the bard skill choice at 3', () => {
    render(<Harness />)
    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[0])
    fireEvent.click(checkboxes[1])
    fireEvent.click(checkboxes[2])
    expect(screen.getByText(/3\/3/)).toBeInTheDocument()
    // a 4th choice should stay disabled rather than selectable
    expect(checkboxes[3]).toBeDisabled()
  })

  it('does not let the background-granted skills be chosen again', () => {
    render(<Harness />)
    expect(
      screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.History }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.Persuasion }),
    ).not.toBeInTheDocument()
  })

  it('switching class resets the skill choice to fit the new class (REQ-008)', () => {
    render(<Harness />)
    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[0])
    expect(screen.getByText(/1\/3/)).toBeInTheDocument()

    fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
      target: { value: 'wizard' },
    })

    expect(screen.getByText(/0\/2/)).toBeInTheDocument()
  })

  it('switching background updates the granted skills and reopens background-granted options', () => {
    render(<Harness />)
    expect(
      screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.Religion }),
    ).toBeInTheDocument()

    fireEvent.change(screen.getByRole('combobox', { name: '背景' }), {
      target: { value: 'acolyte' },
    })

    expect(
      screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.History }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.Religion }),
    ).not.toBeInTheDocument()
  })
})
