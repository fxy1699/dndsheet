import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Fighter" Martial Archetype (used
// under the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
// Combat Superiority's maneuver choices and superiority-dice resource
// aren't tracked by this project (no attack-roll/combat-action system,
// same reasoning as Extra Attack staying plain text), so it stays plain
// text rather than being registered as a deferred calculation gap.
export const battleMaster: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'battle-master',
  name: 'Battle Master',
  classId: 'fighter',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Combat Superiority', 'Student of War'] }],
}
