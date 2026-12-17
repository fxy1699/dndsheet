import type { Ancestry } from '../types'

// 2014 rules, SRD 5.1 "Half-Orc".
export const halfOrc: Ancestry = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'half-orc',
  name: 'Half-Orc',
  abilityScoreIncrease: { STR: 2, CON: 1 },
  speed: 30,
  size: 'Medium',
  traits: [
    'Darkvision (60 ft.)',
    'Menacing (proficiency in the Intimidation skill)',
    'Relentless Endurance (once per long rest, drop to 1 hit point instead of 0 when reduced to 0)',
    'Savage Attacks (roll one additional weapon damage die on a melee critical hit)',
  ],
  languages: ['Common', 'Orc'],
}
