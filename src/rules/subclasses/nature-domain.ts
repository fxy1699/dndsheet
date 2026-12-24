import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Cleric" Divine Domain (used under the
// Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Domain
// spells are always prepared and don't count against the cleric's normal
// prepared-spell count (REQ-022), unlike a normal spell pick.
export const natureDomain: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'nature-domain',
  name: 'Nature Domain',
  classId: 'cleric',
  chosenAtLevel: 1,
  featuresByLevel: [
    { level: 1, features: ['Acolyte of Nature'] },
    { level: 2, features: ['Channel Divinity: Charm Animals and Plants'] },
  ],
  bonusSpells: [
    { level: 1, spellIds: ['animal-friendship', 'speak-with-animals'] },
    { level: 3, spellIds: ['barkskin', 'spike-growth'] },
    { level: 5, spellIds: ['plant-growth', 'wind-wall'] },
  ],
}
