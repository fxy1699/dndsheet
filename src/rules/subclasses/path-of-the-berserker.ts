import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Barbarian" Primal Path. Path of the Berserker is the
// SRD's only Primal Path; Barbarian chooses its subclass at level 3 (REQ-021).
export const pathOfTheBerserker: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'path-of-the-berserker',
  name: 'Path of the Berserker',
  classId: 'barbarian',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Frenzy'] }],
}
