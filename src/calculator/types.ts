// A calculated value always carries its basis (REQ-004): the list of
// contributing steps that sum to the total, so the UI can show "where this
// number came from" instead of just the final number.
//
// Each step carries an i18n key (+ optional params) rather than a formatted
// English string, so the calculator stays free of display-language concerns
// and the UI can render the basis in Chinese. See `calculationSource.*` in
// src/i18n/locales/zh-CN/common.json.
export interface CalculationStep {
  sourceKey: string
  sourceParams?: Record<string, string | number>
  value: number
}

export interface CalculatedValue {
  total: number
  steps: CalculationStep[]
}

export function sumSteps(steps: CalculationStep[]): CalculatedValue {
  return { total: steps.reduce((sum, step) => sum + step.value, 0), steps }
}
