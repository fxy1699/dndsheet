import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Wizard" Arcane Tradition. Evocation is the SRD's
// only Arcane Tradition; Wizard chooses its subclass at level 2 (REQ-021).
export const evocation: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'evocation',
  name: 'Evocation',
  classId: 'wizard',
  chosenAtLevel: 2,
  featuresByLevel: [{ level: 2, features: ['Evocation Savant', 'Sculpt Spells'] }],
}
