import type { Background } from '../types'

// 2014 Player's Handbook "Charlatan" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const charlatan: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'charlatan',
  name: 'Charlatan',
  skillProficiencies: ['Deception', 'Sleight of Hand'],
  toolProficiencies: ['disguise kit', 'forgery kit'],
  languageCount: 0,
  equipment: [
    'a set of fine clothes',
    'a disguise kit',
    'tools of the con (ten stoppered bottles of colored liquid, a set of weighted dice, a deck of marked cards, a signet ring of an imaginary duke)',
    'a belt pouch containing 15 gp',
  ],
  feature: {
    name: 'False Identity',
    description:
      'You have a second identity with its own documents, acquaintances and disguises, letting you assume that persona at will.',
  },
}
