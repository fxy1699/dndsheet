import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Cleric" Divine Domain (used under the
// Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Domain
// spells are always prepared and don't count against the cleric's normal
// prepared-spell count (REQ-022), unlike a normal spell pick.
export const tempestDomain: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'tempest-domain',
  name: 'Tempest Domain',
  classId: 'cleric',
  chosenAtLevel: 1,
  featuresByLevel: [
    { level: 1, features: ['Wrath of the Storm'] },
    { level: 2, features: ['Channel Divinity: Destructive Wrath'] },
  ],
  bonusSpells: [
    { level: 1, spellIds: ['fog-cloud', 'thunderwave'] },
    { level: 3, spellIds: ['gust-of-wind', 'shatter'] },
    { level: 5, spellIds: ['call-lightning', 'sleet-storm'] },
  ],
}
