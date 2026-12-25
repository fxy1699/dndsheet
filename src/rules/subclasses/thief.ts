import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Rogue" Roguish Archetype. Thief is the SRD's only
// Roguish Archetype; Rogue chooses its subclass at level 3 (REQ-021).
export const thief: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'thief',
  name: 'Thief',
  classId: 'rogue',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Fast Hands', 'Second-Story Work'] }],
}
