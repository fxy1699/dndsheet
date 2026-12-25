import type { Armor } from '../types'

// 2014 rules, SRD 5.1 heavy armor. Heavy armor ignores Dexterity modifier
// entirely, even a negative one (REQ-024), hence `dexModifierCap: null`
// rather than a cap of 0.
export const ringMail: Armor = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'ring-mail',
  name: 'Ring Mail',
  category: 'heavy',
  baseAC: 14,
  dexModifierCap: null,
}
