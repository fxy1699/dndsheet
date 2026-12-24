import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Wizard" Arcane Tradition (used under
// the Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Portent's
// stored-d20-roll resource isn't tracked by this project (no resource
// tracking), so it stays plain text.
export const divination: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'divination',
  name: 'Divination',
  classId: 'wizard',
  chosenAtLevel: 2,
  featuresByLevel: [{ level: 2, features: ['Divination Savant', 'Portent'] }],
}
