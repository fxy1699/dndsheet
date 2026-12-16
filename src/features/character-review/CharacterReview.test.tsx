import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { createDefaultDraft } from '../character-creation/types'
import { CharacterReview } from './CharacterReview'
import zhCNCommon from '../../i18n/locales/zh-CN/common.json'

describe('CharacterReview', () => {
  it('shows a calculated value together with its basis, not just the number', () => {
    const draft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
    }
    render(<CharacterReview draft={draft} />)

    // DEX final score is 15 (base 14 + human +1); its basis should be visible,
    // not just the final number.
    const dexRow = screen.getAllByRole('row').find((row) => row.textContent?.startsWith('DEX'))
    expect(dexRow?.textContent).toContain('15')
    expect(dexRow?.textContent).toContain('基础值 +14')
    expect(dexRow?.textContent).toContain('人类 种族加成 +1')
  })

  it('marks proficient skills and saving throws', () => {
    const draft = {
      ...createDefaultDraft(),
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
    }
    render(<CharacterReview draft={draft} />)

    const historyRow = screen.getByText(
      `${zhCNCommon.skillNames.History}${zhCNCommon.characterReview.proficientMarker}`,
    )
    expect(historyRow).toBeInTheDocument()
  })
})
