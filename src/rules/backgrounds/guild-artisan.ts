import type { Background } from '../types'

// 2014 Player's Handbook "Guild Artisan" background. Not SRD content (see
// ADR-0001); used under the Fan Content Policy, so the feature description
// below is a paraphrase of the mechanical effect rather than the
// Handbook's exact text.
export const guildArtisan: Background = {
  license: 'FAN-CONTENT-POLICY',
  reference: "2014 Player's Handbook (used under the Fan Content Policy)",
  id: 'guild-artisan',
  name: 'Guild Artisan',
  skillProficiencies: ['Insight', 'Persuasion'],
  toolProficiencies: ["one type of artisan's tools"],
  languageCount: 1,
  equipment: [
    "a set of artisan's tools",
    'a letter of introduction from your guild',
    "a set of traveler's clothes",
    'a belt pouch containing 15 gp',
  ],
  feature: {
    name: 'Guild Membership',
    description:
      "Your guild membership grants financial and political support, free lodging at guildhalls, and legal aid from the guild's resources.",
  },
}
