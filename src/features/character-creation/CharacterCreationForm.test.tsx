import { fireEvent, render, screen, within } from '@testing-library/react'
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
  it('defaults to the PHASE-01 sample combination and level 1', () => {
    render(<Harness />)
    expect(screen.getByRole('combobox', { name: '种族' })).toHaveValue('human')
    expect(screen.getByRole('combobox', { name: '职业' })).toHaveValue('bard')
    expect(screen.getByRole('combobox', { name: '背景' })).toHaveValue('noble')
    expect(screen.getByRole('combobox', { name: '等级' })).toHaveValue('1')
  })

  it('offers levels 1~5 as real choices (REQ-015)', () => {
    render(<Harness />)
    const levelSelect = screen.getByRole('combobox', { name: '等级' })
    const levelOptions = Array.from(levelSelect.querySelectorAll('option')).map(
      (option) => option.textContent,
    )
    expect(levelOptions).toEqual(['1', '2', '3', '4', '5'])

    fireEvent.change(levelSelect, { target: { value: '3' } })
    expect(levelSelect).toHaveValue('3')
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

  it('shows spell selection drawers for a spellcasting class with the expected counts (REQ-013/REQ-014)', () => {
    render(<Harness />)
    // default class is Bard: 2 cantrips, 4 1st-level spells, both fixed counts
    expect(screen.getByRole('button', { name: /选择戏法.*0\/2/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /选择 1 环法术.*0\/4/ })).toBeInTheDocument()
  })

  it('lets the player pick spells from the cantrip drawer up to the allowed count', () => {
    render(<Harness />)
    fireEvent.click(screen.getByRole('button', { name: /选择戏法/ }))
    const dialog = screen.getByRole('dialog', { name: zhCNCommon.characterCreation.cantripsLabel })
    const checkboxes = within(dialog).getAllByRole('checkbox')
    fireEvent.click(checkboxes[0])
    fireEvent.click(checkboxes[1])
    expect(within(dialog).getByText(/2\/2/)).toBeInTheDocument()
    // a 3rd cantrip should stay disabled rather than selectable
    expect(checkboxes[2]).toBeDisabled()
  })

  it('does not show a spell section for a non-spellcasting class', () => {
    render(<Harness />)
    fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
      target: { value: 'fighter' },
    })
    expect(screen.queryByRole('button', { name: /选择戏法/ })).not.toBeInTheDocument()
  })

  it('switching class resets the spell choice to fit the new class (REQ-013)', () => {
    render(<Harness />)
    fireEvent.click(screen.getByRole('button', { name: /选择戏法/ }))
    const dialog = screen.getByRole('dialog', { name: zhCNCommon.characterCreation.cantripsLabel })
    fireEvent.click(within(dialog).getAllByRole('checkbox')[0])
    fireEvent.click(
      within(dialog).getByRole('button', { name: zhCNCommon.characterCreation.spellDrawerClose }),
    )
    expect(screen.getByRole('button', { name: /选择戏法.*1\/2/ })).toBeInTheDocument()

    // sorcerer has a different cantrip count (4) from bard (2)
    fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
      target: { value: 'sorcerer' },
    })

    expect(screen.getByRole('button', { name: /选择戏法.*0\/4/ })).toBeInTheDocument()
  })
})
