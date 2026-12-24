import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Cleric" Divine Domain (used under the
// Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Domain
// spells are always prepared and don't count against the cleric's normal
// prepared-spell count (REQ-022), unlike a normal spell pick.
export const trickeryDomain: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'trickery-domain',
  name: 'Trickery Domain',
  classId: 'cleric',
  chosenAtLevel: 1,
  featuresByLevel: [
    { level: 1, features: ['Blessing of the Trickster'] },
    { level: 2, features: ['Channel Divinity: Invoke Duplicity'] },
  ],
  bonusSpells: [
    { level: 1, spellIds: ['charm-person', 'disguise-self'] },
    { level: 3, spellIds: ['mirror-image', 'pass-without-trace'] },
    { level: 5, spellIds: ['blink', 'dispel-magic'] },
  ],
}
