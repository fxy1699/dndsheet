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
}

// REQ-004: every calculated value on the review screen shows its basis, not
// just the final number. REQ-007: the value can be manually overridden, and
// the override is marked and kept distinct from the system-calculated result.
export function CalculatedValueDisplay({
  value,
  label,
  override,
  onOverrideChange,
}: CalculatedValueDisplayProps) {
  const { t } = useTranslation()
  const breakdown = value.steps.map((step) => formatStep(step, t)).join('，')
  const isOverridden = override !== undefined && override !== value.total
  const displayedValue = isOverridden ? override : value.total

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

  return (
    <span>
      <input
        aria-label={label}
        type="number"
        className={styles.screenOnlyInput}
        value={displayedValue}
        onChange={(event) => handleChange(event.target.value)}
      />
      {/* Printing a live <input> value is unreliable across browsers, so the
          delivered sheet (REQ-005) shows this plain-text duplicate instead. */}
      <span className={styles.printOnlyValue}>{displayedValue}</span>
      <span className={styles.breakdown}> ({breakdown})</span>
      {isOverridden ? (
        <span className={styles.manualTag}>
          {t('characterReview.manualAdjustmentMarker', { original: value.total })}
        </span>
      ) : null}
    </span>
  )
}
