import type { Background } from '../types'

// 2014 Player's Handbook "Sailor" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const sailor: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'sailor',
  name: 'Sailor',
  skillProficiencies: ['Athletics', 'Perception'],
  toolProficiencies: ["navigator's tools", 'vehicles (water)'],
  languageCount: 0,
  equipment: [
    'a belaying pin (club)',
    '50 feet of silk rope',
    'a lucky charm',
    'a set of common clothes',
    'a belt pouch containing 10 gp',
  ],
  feature: {
    name: "Ship's Passage",
    description:
      'You can secure free passage on a sailing ship for yourself and your companions, in exchange for performing some duties during the voyage.',
  },
}
