import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Ranger" Ranger Archetype (used under
// the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
export const beastMaster: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'beast-master',
  name: 'Beast Master',
  classId: 'ranger',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ["Ranger's Companion"] }],
}
