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
  it('fixes ancestry, class, background and level to the first acceptance sample', () => {
    render(<Harness />)
    expect(screen.getByText(zhCNCommon.contentNames.Human)).toBeInTheDocument()
    expect(screen.getByText(zhCNCommon.contentNames.Bard)).toBeInTheDocument()
    expect(screen.getByText(zhCNCommon.contentNames.Noble)).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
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
})
