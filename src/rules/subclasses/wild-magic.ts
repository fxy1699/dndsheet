import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Sorcerer" Sorcerous Origin (used
// under the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
export const wildMagic: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'wild-magic',
  name: 'Wild Magic',
  classId: 'sorcerer',
  chosenAtLevel: 1,
  featuresByLevel: [{ level: 1, features: ['Wild Magic Surge', 'Tides of Chaos'] }],
}
