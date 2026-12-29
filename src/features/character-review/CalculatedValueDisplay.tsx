import type { TFunction } from 'i18next'
import { useTranslation } from 'react-i18next'
import type { CalculatedValue, CalculationStep } from '../../calculator'
import styles from './CalculatedValueDisplay.module.css'

function formatStep(step: CalculationStep, t: TFunction): string {
  const params = { ...step.sourceParams }
  if (typeof params.name === 'string') {
    params.name = t(`contentNames.${params.name}`)
  }
  const label = t(`calculationSource.${step.sourceKey}`, params)
  const signedValue = step.value >= 0 ? `+${step.value}` : `${step.value}`
  return `${label} ${signedValue}`
}

interface CalculatedValueDisplayProps {
  value: CalculatedValue
  /** Accessible name for the override input (REQ-007), e.g. "DEX" or a translated skill name. */
  label: string
  /** Current house-rule override for this field, if any (REQ-007). */
  override?: number
  onOverrideChange: (next: number | undefined) => void
  /**
   * REQ-030 (TASK-063): delivery/preview mode shows the final value as plain
   * text instead of an editable input — the sheet is meant to look finished,
   * not still-editable, once the player switches into it. The breakdown and
   * manual-adjustment marker stay visible either way.
   */
  readOnly?: boolean
}

// REQ-004: every calculated value on the review screen shows its basis, not
// just the final number. REQ-007: the value can be manually overridden, and
// the override is marked and kept distinct from the system-calculated result.
export function CalculatedValueDisplay({
  value,
  label,
  override,
  onOverrideChange,
  readOnly = false,
}: CalculatedValueDisplayProps) {
  const { t } = useTranslation()
  const isOverridden = override !== undefined && override !== value.total
  const displayedValue = isOverridden ? override : value.total
  // REQ-032: a missing required input (e.g. a cleared ability score) makes
  // `value.total` NaN, which would otherwise leak into the screen input, the
  // print-only text and the breakdown ("基础值 NaN") — since REQ-032 removed
  // the gate that used to keep players from ever reaching this state, it now
  // shows up in normal use rather than being unreachable. A manual override
  // still works normally even while the base value is missing (it replaces
  // the calculation outright), so the placeholder only applies when there's
  // no override to show instead.
  const isSystemValueMissing = Number.isNaN(value.total)
  const isMissingBase = isSystemValueMissing && !isOverridden
  const breakdown = value.steps.map((step) => formatStep(step, t)).join('，')

  function handleChange(raw: string) {
    if (raw === '') {
      onOverrideChange(undefined)
      return
    }
    const next = Number(raw)
    if (Number.isNaN(next)) {
      return
    }
    onOverrideChange(next === value.total ? undefined : next)
  }

  const textValue = isMissingBase ? t('characterReview.missingValuePlaceholder') : displayedValue

  return (
    <span>
      {readOnly ? (
        <span>{textValue}</span>
      ) : (
        <>
          <input
            aria-label={label}
            type="number"
            className={styles.screenOnlyInput}
            value={isMissingBase ? '' : displayedValue}
            placeholder={isMissingBase ? t('characterReview.missingValuePlaceholder') : undefined}
            onChange={(event) => handleChange(event.target.value)}
          />
          {/* Printing a live <input> value is unreliable across browsers, so
              the delivered sheet (REQ-005) shows this plain-text duplicate
              instead. */}
          <span className={styles.printOnlyValue}>{textValue}</span>
        </>
      )}
      {isSystemValueMissing ? (
        <span className={styles.breakdown}> ({t('characterReview.missingValueHint')})</span>
      ) : (
        <span className={styles.breakdown}> ({breakdown})</span>
      )}
      {isOverridden ? (
        <span className={styles.manualTag}>
          {isSystemValueMissing
            ? t('characterReview.manualAdjustmentMarkerMissingBase')
            : t('characterReview.manualAdjustmentMarker', { original: value.total })}
        </span>
      ) : null}
    </span>
  )
}
