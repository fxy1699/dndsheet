import type { Background } from '../types'

// 2014 Player's Handbook "Urchin" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const urchin: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'urchin',
  name: 'Urchin',
  skillProficiencies: ['Sleight of Hand', 'Stealth'],
  toolProficiencies: ['disguise kit', "thieves' tools"],
  languageCount: 0,
  equipment: [
    'a small knife',
    'a map of the city you grew up in',
    'a pet mouse',
    'a token to remember your parents by',
    'a set of common clothes',
    'a belt pouch containing 10 gp',
  ],
  feature: {
    name: 'City Secrets',
    description:
      'You know the secret patterns and flow of cities, letting you and companions travel through at twice the normal pace, and find passages through the urban sprawl that others would miss.',
  },
}
