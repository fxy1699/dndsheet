import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Monk" Monastic Tradition. Way of the Open Hand is
// the SRD's only Monastic Tradition; Monk chooses its subclass at level 3
// (REQ-021).
export const wayOfTheOpenHand: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'way-of-the-open-hand',
  name: 'Way of the Open Hand',
  classId: 'monk',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Open Hand Technique'] }],
}
