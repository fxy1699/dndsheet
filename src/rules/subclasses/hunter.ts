import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Ranger" Ranger Archetype. Hunter is the SRD's only
// Ranger Archetype; Ranger chooses its subclass at level 3 (REQ-021).
export const hunter: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'hunter',
  name: 'Hunter',
  classId: 'ranger',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ["Hunter's Prey"] }],
}
