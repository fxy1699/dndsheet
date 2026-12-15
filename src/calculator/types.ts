// A calculated value always carries its basis (REQ-004): the list of
// contributing steps that sum to the total, so the UI can show "where this
// number came from" instead of just the final number.
export interface CalculationStep {
  source: string
  value: number
}

export interface CalculatedValue {
  total: number
  steps: CalculationStep[]
}

export function sumSteps(steps: CalculationStep[]): CalculatedValue {
  return { total: steps.reduce((sum, step) => sum + step.value, 0), steps }
}
