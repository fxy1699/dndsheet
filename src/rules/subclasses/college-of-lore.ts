import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Bard" Bard College. College of Lore is the SRD's
// only Bard College; Bard chooses its subclass at level 3 (REQ-021).
export const collegeOfLore: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'college-of-lore',
  name: 'College of Lore',
  classId: 'bard',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Bonus Proficiencies', 'Cutting Words'] }],
}
