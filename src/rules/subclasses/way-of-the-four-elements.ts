import type { Subclass } from '../types'

// 2014 rules, 2014 Player's Handbook "Monk" Monastic Tradition (used under
// the Fan Content Policy, not SRD 5.1 open content; see ADR-0001).
// Disciple of the Elements lets a monk spend ki points on elemental
// "disciplines" that work like spells, but — same reasoning as Way of
// Shadow's Shadow Arts — it's a ki-fueled innate ability rather than real
// spellcasting (no spell slots, no spell list growth), so it stays plain
// text instead of using the Subclass spellcasting fields.
export const wayOfTheFourElements: Subclass = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'way-of-the-four-elements',
  name: 'Way of the Four Elements',
  classId: 'monk',
  chosenAtLevel: 3,
  featuresByLevel: [{ level: 3, features: ['Disciple of the Elements'] }],
}
