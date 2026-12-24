import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Barbarian" Primal Path (used under the
// Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Totem Spirit
// is a player choice among three totem animals (Bear/Eagle/Wolf), each
// granting a different situational combat effect this project doesn't
// track numerically, so it stays plain text rather than being registered
// as a deferred calculation gap (no tracked field it's missing from, same
// reasoning as Warlock's Eldritch Invocations).
export const totemWarrior: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'totem-warrior',
  name: 'Path of the Totem Warrior',
  classId: 'barbarian',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Totem Spirit', 'Spirit Seeker'] }],
}
