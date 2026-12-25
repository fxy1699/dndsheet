import type { Background } from '../types'

// 2014 Player's Handbook "Outlander" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const outlander: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'outlander',
  name: 'Outlander',
  skillProficiencies: ['Athletics', 'Survival'],
  toolProficiencies: ['one type of musical instrument'],
  languageCount: 1,
  equipment: [
    'a staff',
    'a hunting trap',
    'a trophy from an animal you killed',
    "a set of traveler's clothes",
    'a belt pouch containing 10 gp',
  ],
  feature: {
    name: 'Wanderer',
    description:
      'You have an excellent memory for maps and geography, and can always recall the general layout of terrain, settlements and other features; you can also find food and fresh water for yourself and up to five others each day, as long as the land offers berries, small game, water and so forth.',
  },
}
