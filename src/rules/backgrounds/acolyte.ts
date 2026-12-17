import type { Background } from '../types'

// 2014 rules, SRD 5.1 "Acolyte" — the one background SRD 5.1 documents as
// open content. Added in PHASE-02 to close a gap left over from PHASE-01
// (ADR-0001 planned to use Acolyte as a placeholder before Noble was kept
// under the Fan Content Policy, but the data file was never actually
// written; REQ-008 assumes both backgrounds already exist).
export const acolyte: Background = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'acolyte',
  name: 'Acolyte',
  skillProficiencies: ['Insight', 'Religion'],
  toolProficiencies: [],
  languageCount: 2,
  equipment: [
    'a holy symbol',
    'a prayer book or prayer wheel',
    '5 sticks of incense',
    'vestments',
    'a set of common clothes',
    'a belt pouch containing 15 gp',
  ],
  feature: {
    name: 'Shelter of the Faithful',
    description:
      'You and your companions can expect free healing and care at a temple, shrine or other established presence of your faith, and devotees of your faith will support you (though not lavishly) if you are in need.',
  },
}
