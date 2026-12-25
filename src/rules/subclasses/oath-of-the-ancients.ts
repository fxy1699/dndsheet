import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Paladin" Sacred Oath (used under the
// Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Oath spells
// are always prepared and don't count against the paladin's normal
// prepared-spell count (REQ-022). The real 3rd-level oath spells are
// Ensnaring Strike and Speak with Animals; Ensnaring Strike isn't in this
// project's spell catalog yet (see PHASE-06 plan deviations), so only
// Speak with Animals is listed here.
export const oathOfTheAncients: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'oath-of-the-ancients',
  name: 'Oath of the Ancients',
  classId: 'paladin',
  chosenAtLevel: 3,
  featuresByLevel: [
    {
      level: 3,
      features: ["Channel Divinity: Nature's Wrath", 'Channel Divinity: Turn the Faithless'],
    },
  ],
  bonusSpells: [
    { level: 3, spellIds: ['speak-with-animals'] },
    { level: 5, spellIds: ['moonbeam', 'misty-step'] },
  ],
}
