import type { Background } from '../types'

// 2014 Player's Handbook "Hermit" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const hermit: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'hermit',
  name: 'Hermit',
  skillProficiencies: ['Medicine', 'Religion'],
  toolProficiencies: ['herbalism kit'],
  languageCount: 1,
  equipment: [
    'a herbalism kit',
    'a scroll case stuffed with notes from your studies or prayers',
    'a winter blanket',
    'a set of common clothes',
    '5 gp',
  ],
  feature: {
    name: 'Discovery',
    description:
      'Your years of isolation granted you access to a unique and powerful discovery, the nature of which you and your GM determine.',
  },
}
