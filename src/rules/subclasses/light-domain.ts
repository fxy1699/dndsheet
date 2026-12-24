import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Cleric" Divine Domain (used under the
// Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Domain
// spells are always prepared and don't count against the cleric's normal
// prepared-spell count (REQ-022), unlike a normal spell pick.
export const lightDomain: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'light-domain',
  name: 'Light Domain',
  classId: 'cleric',
  chosenAtLevel: 1,
  featuresByLevel: [
    { level: 1, features: ['Warding Flare'] },
    { level: 2, features: ['Channel Divinity: Radiance of the Dawn'] },
  ],
  bonusSpells: [
    { level: 1, spellIds: ['burning-hands', 'faerie-fire'] },
    { level: 3, spellIds: ['flaming-sphere', 'scorching-ray'] },
    { level: 5, spellIds: ['daylight', 'fireball'] },
  ],
}
