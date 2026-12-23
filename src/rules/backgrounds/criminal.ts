import type { Background } from '../types'

// 2014 Player's Handbook "Criminal" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const criminal: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'criminal',
  name: 'Criminal',
  skillProficiencies: ['Deception', 'Stealth'],
  toolProficiencies: ['one type of gaming set', "thieves' tools"],
  languageCount: 0,
  equipment: [
    'a crowbar',
    'a set of dark common clothes including a hood',
    'a belt pouch containing 15 gp',
  ],
  feature: {
    name: 'Criminal Contact',
    description:
      'You have a reliable, trustworthy contact in the criminal underworld who can relay messages to and from other criminals on your behalf.',
  },
}
