import type { Armor } from '../types'

// 2014 rules, SRD 5.1 medium armor.
export const breastplate: Armor = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'breastplate',
  name: 'Breastplate',
  category: 'medium',
  baseAC: 14,
  dexModifierCap: 2,
}
