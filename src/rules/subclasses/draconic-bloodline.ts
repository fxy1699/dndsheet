import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Sorcerer" Sorcerous Origin. Draconic Bloodline is the
// only Sorcerous Origin the SRD opens up; Sorcerer chooses its subclass at
// level 1 (REQ-021), so its level-1 features apply immediately.
export const draconicBloodline: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'draconic-bloodline',
  name: 'Draconic Bloodline',
  classId: 'sorcerer',
  chosenAtLevel: 1,
  featuresByLevel: [{ level: 1, features: ['Dragon Ancestor', 'Draconic Resilience'] }],
}
