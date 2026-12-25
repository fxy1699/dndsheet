import { wizard } from '../classes/wizard'
import { SPELL_BY_ID } from '../spells'
import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Fighter" Martial Archetype (used
// under the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
// Eldritch Knight grafts real (if limited) spellcasting onto Fighter, which
// otherwise has none at all (REQ-022) — a 'third'-caster progression that
// only ever reaches 1st-level spells within this Phase's level 1~5 range
// (2nd level needs character level 7). Its spell list is "primarily
// Evocation and Abjuration" from the wizard spell list; this project
// simplifies that to exactly Evocation/Abjuration (the real rule lets one
// spell per level break that restriction, which this project doesn't
// model — see PHASE-06 plan deviations), reusing the wizard's own pool
// rather than duplicating spell data.
const allowedSchools = ['Evocation', 'Abjuration']
const wizardCantripPool = wizard.spellSelection?.cantrips?.pool ?? []
const wizardSpellPool = wizard.spellSelection?.spells.pool ?? []

export const eldritchKnight: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'eldritch-knight',
  name: 'Eldritch Knight',
  classId: 'fighter',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Weapon Bond'] }],
  spellcasting: {
    ability: 'INT',
    casterType: 'third',
    cantrips: {
      count: { kind: 'fixed', base: 2 },
      pool: wizardCantripPool.filter((id) => allowedSchools.includes(SPELL_BY_ID[id].school)),
    },
    spells: {
      count: { kind: 'knownByLevel', byLevel: [0, 0, 3, 4, 4] },
      pool: wizardSpellPool.filter((id) => allowedSchools.includes(SPELL_BY_ID[id].school)),
    },
  },
}
