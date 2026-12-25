import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Fighter" Martial Archetype. Champion is the SRD's
// only Martial Archetype; Fighter chooses its subclass at level 3 (REQ-021).
export const champion: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'champion',
  name: 'Champion',
  classId: 'fighter',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Improved Critical'] }],
}
