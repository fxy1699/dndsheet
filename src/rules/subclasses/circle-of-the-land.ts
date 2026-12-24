import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Druid" Druid Circle. Circle of the Land is the SRD's
// only Druid Circle; Druid chooses its subclass at level 2 (REQ-021).
export const circleOfTheLand: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'circle-of-the-land',
  name: 'Circle of the Land',
  classId: 'druid',
  chosenAtLevel: 2,
  featuresByLevel: [{ level: 2, features: ['Bonus Cantrip', 'Natural Recovery'] }],
}
