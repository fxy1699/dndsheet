import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Wizard" Arcane Tradition (used under
// the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
export const conjuration: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'conjuration',
  name: 'Conjuration',
  classId: 'wizard',
  chosenAtLevel: 2,
  featuresByLevel: [{ level: 2, features: ['Conjuration Savant', 'Minor Conjuration'] }],
}
