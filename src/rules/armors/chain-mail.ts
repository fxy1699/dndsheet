import type { Armor } from '../types'

// 2014 rules, SRD 5.1 heavy armor (see ring-mail.ts for why `dexModifierCap`
// is `null`). SRD also lists a STR 13 requirement and stealth disadvantage,
// neither of which this project models (REQ-024: no numeric effect).
export const chainMail: Armor = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'chain-mail',
  name: 'Chain Mail',
  category: 'heavy',
  baseAC: 16,
  dexModifierCap: null,
}
