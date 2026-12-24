import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Wizard" Arcane Tradition (used under
// the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
// Arcane Ward's temporary-HP-shield resource isn't tracked by this project
// (no resource tracking, same reasoning as Sorcerer's Font of Magic),
// so it stays plain text.
export const abjuration: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'abjuration',
  name: 'Abjuration',
  classId: 'wizard',
  chosenAtLevel: 2,
  featuresByLevel: [{ level: 2, features: ['Abjuration Savant', 'Arcane Ward'] }],
}
