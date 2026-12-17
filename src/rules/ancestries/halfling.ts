import type { Ancestry } from '../types'

// 2014 rules, SRD 5.1 "Halfling", Lightfoot subrace (the standard subrace
// documented in SRD 5.1).
export const halfling: Ancestry = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'halfling',
  name: 'Halfling (Lightfoot)',
  abilityScoreIncrease: { DEX: 2, CHA: 1 },
  speed: 25,
  size: 'Small',
  traits: [
    'Lucky (reroll a 1 on an attack roll, ability check or saving throw d20)',
    'Brave (advantage on saving throws against being frightened)',
    'Halfling Nimbleness (can move through the space of any creature larger than you)',
    'Naturally Stealthy (can hide behind a creature at least one size larger than you)',
  ],
  languages: ['Common', 'Halfling'],
}
