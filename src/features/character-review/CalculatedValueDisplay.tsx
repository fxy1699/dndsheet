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
}

// REQ-004: every calculated value on the review screen shows its basis, not
// just the final number.
export function CalculatedValueDisplay({ value }: CalculatedValueDisplayProps) {
  const { t } = useTranslation()
  const breakdown = value.steps.map((step) => formatStep(step, t)).join('，')
  return (
    <span>
      {value.total}
      <span className={styles.breakdown}> ({breakdown})</span>
    </span>
  )
}
