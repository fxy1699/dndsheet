import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Monk" Monastic Tradition (used under
// the Fan Content Policy, not SRD 5.1 open content; see ADR-0001). Shadow
// Arts lets a monk spend ki points to cast a handful of spells without
// components, but it's a ki-fueled innate ability rather than real
// spellcasting (no spell slots, no spell list growth) — unlike the
// Domain/Patron/Oath "always-prepared bonus spells" subclasses, it needs
// no extension to the spell selection machinery, so it stays plain text.
export const wayOfShadow: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'way-of-shadow',
  name: 'Way of Shadow',
  classId: 'monk',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Shadow Arts'] }],
}
