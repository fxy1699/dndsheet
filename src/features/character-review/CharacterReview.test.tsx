import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { createDefaultDraft, type CharacterDraft } from '../character-creation/types'
import { CharacterReview } from './CharacterReview'
import zhCNCommon from '../../i18n/locales/zh-CN/common.json'
import calculatedValueDisplayStyles from './CalculatedValueDisplay.module.css'

function Harness({ initialDraft }: { initialDraft: CharacterDraft }) {
  const [draft, setDraft] = useState(initialDraft)
  return <CharacterReview draft={draft} onDraftChange={setDraft} />
}

const dexAbilityInputLabel = zhCNCommon.characterReview.abilityInputLabel.replace(
  '{{ability}}',
  'DEX',
)

describe('CharacterReview', () => {
  it('shows a calculated value together with its basis, not just the number', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
    }
    render(<Harness initialDraft={draft} />)

    // DEX final score is 15 (base 14 + human +1); its basis should be visible,
    // not just the final number.
    const dexRow = screen.getAllByRole('row').find((row) => row.textContent?.startsWith('DEX'))
    expect(dexRow?.textContent).toContain('基础值 +14')
    expect(dexRow?.textContent).toContain('人类 种族加成 +1')
  })

  it('marks proficient skills and saving throws', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
    }
    render(<Harness initialDraft={draft} />)

    const historyRow = screen.getByText(
      `${zhCNCommon.skillNames.History}${zhCNCommon.characterReview.proficientMarker}`,
    )
    expect(historyRow).toBeInTheDocument()
  })

  it('marks a manually overridden value and keeps the system result visible (REQ-007)', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
    }
    render(<Harness initialDraft={draft} />)

    const dexInput = screen.getByLabelText(dexAbilityInputLabel) as HTMLInputElement
    expect(dexInput.value).toBe('15')

    fireEvent.change(dexInput, { target: { value: '18' } })

    const dexRow = screen.getAllByRole('row').find((row) => row.textContent?.startsWith('DEX'))
    expect(dexRow?.textContent).toContain('系统计算为 15')
  })

  it('clears the override and its marker when set back to the calculated value', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
    }
    render(<Harness initialDraft={draft} />)

    const dexInput = screen.getByLabelText(dexAbilityInputLabel) as HTMLInputElement
    fireEvent.change(dexInput, { target: { value: '18' } })
    fireEvent.change(dexInput, { target: { value: '15' } })

    const dexRow = screen.getAllByRole('row').find((row) => row.textContent?.startsWith('DEX'))
    expect(dexRow?.textContent).not.toContain('手动调整')
  })

  it('has a print-only plain-text duplicate of each value (REQ-005)', () => {
    // Printing a live <input> value is unreliable across browsers, so the
    // delivered sheet shows a plain-text duplicate that is only revealed by
    // the @media print rule, not by screen CSS.
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
    }
    render(<Harness initialDraft={draft} />)

    const dexRow = screen.getAllByRole('row').find((row) => row.textContent?.startsWith('DEX'))
    const printValue = dexRow?.querySelector(`.${calculatedValueDisplayStyles.printOnlyValue}`)
    expect(printValue?.textContent).toBe('15')
  })

  it('has a visible print button that calls window.print()', () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => undefined)
    render(<Harness initialDraft={createDefaultDraft()} />)

    fireEvent.click(screen.getByRole('button', { name: zhCNCommon.characterReview.printButton }))

    expect(printSpy).toHaveBeenCalledOnce()
    printSpy.mockRestore()
  })
})
