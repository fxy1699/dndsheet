import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Warlock" Otherworldly Patron (used
// under the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
// Modeled as a pool extension, same reasoning as The Archfey (see that
// file's comment). The real list also includes Dissonant Whispers at 1st
// level and Telepathic Bond at 3rd level, not yet in this project's spell
// catalog (see PHASE-06 plan deviations); Tasha's Hideous Laughter is
// represented by this catalog's generic Hideous Laughter entry.
export const theGreatOldOne: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'the-great-old-one',
  name: 'The Great Old One',
  classId: 'warlock',
  chosenAtLevel: 1,
  featuresByLevel: [{ level: 1, features: ['Awakened Mind'] }],
  spellPoolExtension: ['hideous-laughter', 'augury', 'clairvoyance', 'sending'],
}
