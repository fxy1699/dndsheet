import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Paladin" Sacred Oath (used under the
// Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Oath spells
// are always prepared and don't count against the paladin's normal
// prepared-spell count (REQ-022).
export const oathOfVengeance: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'oath-of-vengeance',
  name: 'Oath of Vengeance',
  classId: 'paladin',
  chosenAtLevel: 3,
  featuresByLevel: [
    { level: 3, features: ['Channel Divinity: Abjure Enemy', 'Channel Divinity: Vow of Enmity'] },
  ],
  bonusSpells: [
    { level: 3, spellIds: ['bane', 'hunters-mark'] },
    { level: 5, spellIds: ['hold-person', 'misty-step'] },
  ],
}
