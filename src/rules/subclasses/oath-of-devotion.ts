import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Paladin" Sacred Oath. Oath of Devotion is the SRD's
// only Sacred Oath; Paladin chooses its subclass at level 3 (REQ-021). Oath
// spells are always prepared and don't count against the paladin's normal
// prepared-spell count (REQ-022) — this project never modeled them before
// this Phase, even though Oath of Devotion itself was already the
// paladin's implicit SRD choice.
export const oathOfDevotion: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'oath-of-devotion',
  name: 'Oath of Devotion',
  classId: 'paladin',
  chosenAtLevel: 3,
  featuresByLevel: [
    {
      level: 3,
      features: ['Channel Divinity: Sacred Weapon', 'Channel Divinity: Turn the Unholy'],
    },
  ],
  bonusSpells: [
    { level: 3, spellIds: ['protection-from-evil-and-good', 'sanctuary'] },
    { level: 5, spellIds: ['lesser-restoration', 'zone-of-truth'] },
  ],
}
