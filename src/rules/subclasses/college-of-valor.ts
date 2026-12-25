import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Bard" Bard College (used under the
// Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
export const collegeOfValor: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'college-of-valor',
  name: 'College of Valor',
  classId: 'bard',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Bonus Proficiencies', 'Combat Inspiration'] }],
}
