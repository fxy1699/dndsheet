// SRD 5.1/5.2 proficiency bonus by level; PHASE-01 only ever calls this with
// level 1 (REQ-002), but the formula itself isn't level-1-specific.
export function calculateProficiencyBonus(level: number): number {
  return Math.ceil(level / 4) + 1
}
