import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Warlock" Otherworldly Patron. The Fiend is the only
// Otherworldly Patron the SRD opens up; Warlock chooses its subclass at
// level 1 (REQ-021), so its level-1 feature applies immediately.
export const theFiend: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'the-fiend',
  name: 'The Fiend',
  classId: 'warlock',
  chosenAtLevel: 1,
  featuresByLevel: [{ level: 1, features: ["Dark One's Blessing"] }],
}
