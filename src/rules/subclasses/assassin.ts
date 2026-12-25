import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Rogue" Roguish Archetype (used under
// the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
// Assassinate's advantage/auto-crit conditions depend on combat state (who
// hasn't acted yet, who's surprised) this project doesn't model (no attack
// rolls tracked, same reasoning as Extra Attack staying plain text).
export const assassin: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'assassin',
  name: 'Assassin',
  classId: 'rogue',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Bonus Proficiencies', 'Assassinate'] }],
}
