import type { Background } from '../types'

// 2014 Player's Handbook "Sage" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const sage: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'sage',
  name: 'Sage',
  skillProficiencies: ['Arcana', 'History'],
  toolProficiencies: [],
  languageCount: 2,
  equipment: [
    'a bottle of black ink',
    'a quill',
    'a small knife',
    'a letter from a dead colleague posing a question you have not yet been able to answer',
    'a set of common clothes',
    'a belt pouch containing 10 gp',
  ],
  feature: {
    name: 'Researcher',
    description:
      "Even when you don't know the answer to a question, you know where and from whom you can find it — usually a library, scriptorium, university or a sage or other learned person.",
  },
}
