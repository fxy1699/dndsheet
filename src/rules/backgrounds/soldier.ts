import type { Background } from '../types'

// 2014 Player's Handbook "Soldier" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const soldier: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'soldier',
  name: 'Soldier',
  skillProficiencies: ['Athletics', 'Intimidation'],
  toolProficiencies: ['one type of gaming set', 'vehicles (land)'],
  languageCount: 0,
  equipment: [
    'an insignia of rank',
    'a trophy taken from a fallen enemy',
    'a set of bone dice or a deck of cards',
    'a set of common clothes',
    'a belt pouch containing 10 gp',
  ],
  feature: {
    name: 'Military Rank',
    description:
      'Soldiers loyal to your former military organization recognize your authority and influence, and you can invoke your rank to requisition simple equipment or horses for a temporary military purpose.',
  },
}
