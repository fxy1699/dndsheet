import type { Armor } from '../types'

// 2014 rules, SRD 5.1 medium armor.
export const scaleMail: Armor = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'scale-mail',
  name: 'Scale Mail',
  category: 'medium',
  baseAC: 14,
  dexModifierCap: 2,
}
