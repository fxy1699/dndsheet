import type { Subclass } from '../types'

// 2014 rules, SRD 5.1 "Sorcerer" Sorcerous Origin. Draconic Bloodline is the
// only Sorcerous Origin the SRD opens up; Sorcerer chooses its subclass at
// level 1 (REQ-021), so its level-1 features apply immediately.
// Draconic Resilience's "+1 hit point per level in this class" is automatic
// and numeric (REQ-022), so it feeds `calculateHitPoints` directly; its
// other half ("AC equals 13 + DEX when not wearing armor") depends on
// whether the character is wearing armor, which this project doesn't track
// (no equipment system), so that part stays out of the calculation basis —
// consistent with `Disciple of Life`/`Dark One's Blessing` only getting
// their non-conditional numeric part modeled, if any.
export const draconicBloodline: Subclass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'draconic-bloodline',
  name: 'Draconic Bloodline',
  classId: 'sorcerer',
  chosenAtLevel: 1,
  featuresByLevel: [{ level: 1, features: ['Dragon Ancestor', 'Draconic Resilience'] }],
  hitPointBonusPerLevel: { amount: 1, sourceKey: 'draconicResilience' },
}
