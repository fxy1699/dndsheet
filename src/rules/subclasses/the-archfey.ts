import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Warlock" Otherworldly Patron (used
// under the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
// Unlike Cleric Domain/Paladin Oath spells, a Patron's "expanded spell
// list" only widens which spells can be chosen as known spells — it isn't
// automatically known for free (REQ-022), so it's modeled as a pool
// extension rather than `bonusSpells`. The real list also includes
// Phantasmal Force at 2nd level, not yet in this project's spell catalog
// (see PHASE-06 plan deviations).
export const theArchfey: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'the-archfey',
  name: 'The Archfey',
  classId: 'warlock',
  chosenAtLevel: 1,
  featuresByLevel: [{ level: 1, features: ['Fey Presence'] }],
  spellPoolExtension: ['faerie-fire', 'sleep', 'calm-emotions', 'blink', 'plant-growth'],
}
