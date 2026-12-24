import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Cleric" Divine Domain (used under the
// Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Domain
// spells are always prepared and don't count against the cleric's normal
// prepared-spell count (REQ-022), unlike a normal spell pick. The real 5th-
// level domain spells are Crusader's Mantle and Spirit Guardians; Crusader's
// Mantle isn't in this project's spell catalog yet (see PHASE-06 plan
// deviations), so only Spirit Guardians is listed here.
export const warDomain: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'war-domain',
  name: 'War Domain',
  classId: 'cleric',
  chosenAtLevel: 1,
  featuresByLevel: [
    { level: 1, features: ['War Priest'] },
    { level: 2, features: ['Channel Divinity: Guided Strike'] },
  ],
  bonusSpells: [
    { level: 1, spellIds: ['divine-favor', 'shield-of-faith'] },
    { level: 3, spellIds: ['magic-weapon', 'spiritual-weapon'] },
    { level: 5, spellIds: ['spirit-guardians'] },
  ],
}
