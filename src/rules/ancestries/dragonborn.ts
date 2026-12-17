import type { Ancestry } from '../types'

// 2014 rules, SRD 5.1 "Dragonborn".
// Breath weapon and damage resistance depend on a player-chosen draconic
// ancestry (e.g. black/red/gold); SRD 5.1 does not fix one, so the specific
// damage type is left out of the numeric model and only described in traits.
export const dragonborn: Ancestry = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'dragonborn',
  name: 'Dragonborn',
  abilityScoreIncrease: { STR: 2, CHA: 1 },
  speed: 30,
  size: 'Medium',
  traits: [
    'Draconic Ancestry (choose a dragon type; determines breath weapon shape and damage resistance type)',
    'Breath Weapon (replaces an action; damage type and shape depend on draconic ancestry)',
    'Damage Resistance (to the damage type of your draconic ancestry)',
  ],
  languages: ['Common', 'Draconic'],
}
