import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Wizard" Arcane Tradition (used under
// the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
export const illusion: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'illusion',
  name: 'Illusion',
  classId: 'wizard',
  chosenAtLevel: 2,
  featuresByLevel: [{ level: 2, features: ['Illusion Savant', 'Improved Minor Illusion'] }],
}
