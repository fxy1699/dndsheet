import type { Background } from '../types'

// 2014 Player's Handbook "Entertainer" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const entertainer: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'entertainer',
  name: 'Entertainer',
  skillProficiencies: ['Acrobatics', 'Performance'],
  toolProficiencies: ['disguise kit', 'one type of musical instrument'],
  languageCount: 0,
  equipment: [
    'a musical instrument',
    'the favor of an admirer',
    'a costume',
    'a belt pouch containing 15 gp',
  ],
  feature: {
    name: 'By Popular Demand',
    description:
      'You can always find a place to perform, usually in exchange for food and lodging for you and your companions.',
  },
}
