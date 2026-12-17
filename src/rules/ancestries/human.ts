import type { Ancestry } from '../types'

// 2014 rules, SRD 5.1 "Human" (standard, non-variant).
export const human: Ancestry = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'human',
  name: 'Human',
  abilityScoreIncrease: { STR: 1, DEX: 1, CON: 1, INT: 1, WIS: 1, CHA: 1 },
  speed: 30,
  size: 'Medium',
  traits: [],
  languages: ['Common', 'one extra language of your choice'],
}
