import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Druid" Druid Circle (used under the
// Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
export const circleOfTheMoon: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'circle-of-the-moon',
  name: 'Circle of the Moon',
  classId: 'druid',
  chosenAtLevel: 2,
  featuresByLevel: [{ level: 2, features: ['Combat Wild Shape', 'Circle Forms'] }],
}
