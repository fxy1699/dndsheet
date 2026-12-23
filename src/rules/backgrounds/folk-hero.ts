import type { Background } from '../types'

// 2014 Player's Handbook "Folk Hero" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const folkHero: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'folk-hero',
  name: 'Folk Hero',
  skillProficiencies: ['Animal Handling', 'Survival'],
  toolProficiencies: ["one type of artisan's tools", 'vehicles (land)'],
  languageCount: 0,
  equipment: [
    "a set of artisan's tools",
    'a shovel',
    'an iron pot',
    'a set of common clothes',
    'a belt pouch containing 10 gp',
  ],
  feature: {
    name: 'Rustic Hospitality',
    description:
      'Common folk will shelter and hide you from the law or those searching for you, though they will not risk their lives for you.',
  },
}
