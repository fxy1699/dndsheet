import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CalculatedValueDisplay } from './CalculatedValueDisplay'
import zhCNCommon from '../../i18n/locales/zh-CN/common.json'

describe('CalculatedValueDisplay', () => {
  it('shows the calculated value, its breakdown and no manual-adjustment marker by default', () => {
    render(
      <CalculatedValueDisplay
        value={{ total: 3, steps: [{ sourceKey: 'baseScore', value: 3 }] }}
        label="测试字段"
        onOverrideChange={() => {}}
      />,
    )
    const input = screen.getByLabelText('测试字段') as HTMLInputElement
    expect(input.value).toBe('3')
    expect(screen.getByText(/基础值 \+3/)).toBeInTheDocument()
  })

  it('marks an override and keeps the system result visible', () => {
    render(
      <CalculatedValueDisplay
        value={{ total: 3, steps: [{ sourceKey: 'baseScore', value: 3 }] }}
        label="测试字段"
        override={5}
        onOverrideChange={() => {}}
      />,
    )
    expect(screen.getByText('（手动调整，系统计算为 3）')).toBeInTheDocument()
  })

  // REQ-032: a missing required input (e.g. a cleared ability score) makes
  // `value.total` NaN. Before PHASE-10 this state was unreachable (the old
  // "去核对" gate blocked it); now that any action is always available, the
  // UI must never leak the literal "NaN" string to the player.
  describe('missing base value (REQ-032)', () => {
    const missingValue = { total: NaN, steps: [{ sourceKey: 'baseScore', value: NaN }] }

    it('shows a placeholder instead of NaN, with no numeric breakdown', () => {
      render(
        <CalculatedValueDisplay
          value={missingValue}
          label="测试字段"
          onOverrideChange={() => {}}
        />,
      )
      const input = screen.getByLabelText('测试字段') as HTMLInputElement
      expect(input.value).toBe('')
      expect(input.placeholder).toBe(zhCNCommon.characterReview.missingValuePlaceholder)
      expect(
        screen.getByText(`(${zhCNCommon.characterReview.missingValueHint})`),
      ).toBeInTheDocument()
      expect(screen.queryByText(/NaN/)).not.toBeInTheDocument()
    })

    it('still accepts a manual override even while the base value is missing', () => {
      let latestOverride: number | undefined
      render(
        <CalculatedValueDisplay
          value={missingValue}
          label="测试字段"
          onOverrideChange={(next) => {
            latestOverride = next
          }}
        />,
      )
      fireEvent.change(screen.getByLabelText('测试字段'), { target: { value: '12' } })
      expect(latestOverride).toBe(12)
    })

    it('shows a missing-base-specific manual-adjustment marker instead of "系统计算为 NaN"', () => {
      render(
        <CalculatedValueDisplay
          value={missingValue}
          label="测试字段"
          override={12}
          onOverrideChange={() => {}}
        />,
      )
      expect(
        screen.getByText(zhCNCommon.characterReview.manualAdjustmentMarkerMissingBase),
      ).toBeInTheDocument()
      expect(screen.queryByText(/NaN/)).not.toBeInTheDocument()
    })
  })
})
