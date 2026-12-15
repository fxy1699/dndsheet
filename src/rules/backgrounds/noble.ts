import type { Background } from '../types'

// 2014 Player's Handbook "Noble" background. Not SRD content (see ADR-0001);
// used under the Fan Content Policy, so the feature description below is a
// paraphrase of the mechanical effect rather than the Handbook's exact text.
export const noble: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'noble',
  name: 'Noble',
  skillProficiencies: ['History', 'Persuasion'],
  toolProficiencies: ['one type of gaming set'],
  languageCount: 1,
  equipment: [
    'a set of fine clothes',
    'a signet ring',
    'a scroll of pedigree',
    'a purse containing 25 gp',
  ],
  feature: {
    name: 'Position of Privilege',
    description:
      'Because of your noble birth, people assume you have the right to be wherever you are. Commoners go out of their way to avoid your displeasure, and you can usually gain an audience with a local noble if you need to.',
  },
}
