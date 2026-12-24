import { wizard } from '../classes/wizard'
import { SPELL_BY_ID } from '../spells'
import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Rogue" Roguish Archetype (used under
// the Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Arcane
// Trickster grafts real (if limited) spellcasting onto Rogue, which
// otherwise has none at all (REQ-022) — same 'third'-caster progression as
// Fighter's Eldritch Knight (see that file's comment for the school-
// restriction simplification). Its spell list is "primarily Enchantment
// and Illusion" from the wizard spell list, reusing the wizard's own pool
// rather than duplicating spell data.
const allowedSchools = ['Enchantment', 'Illusion']
const wizardCantripPool = wizard.spellSelection?.cantrips?.pool ?? []
const wizardSpellPool = wizard.spellSelection?.spells.pool ?? []

export const arcaneTrickster: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'arcane-trickster',
  name: 'Arcane Trickster',
  classId: 'rogue',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Mage Hand Legerdemain'] }],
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
