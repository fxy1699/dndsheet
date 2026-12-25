import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Cleric" Divine Domain. Life Domain is the only
// Divine Domain the SRD opens up; Cleric chooses its subclass at level 1
// (REQ-021), so its level-1 features apply immediately.
export const lifeDomain: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'life-domain',
  name: 'Life Domain',
  classId: 'cleric',
  chosenAtLevel: 1,
  featuresByLevel: [
    { level: 1, features: ['Bonus Proficiency (heavy armor)', 'Disciple of Life'] },
    { level: 2, features: ['Preserve Life'] },
  ],
}
