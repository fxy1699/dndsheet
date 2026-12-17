import type { Ancestry } from '../types'

// 2014 rules, SRD 5.1 "Half-Elf".
// Half-Elf grants +1 to two ability scores of the player's choice in
// addition to the fixed +2 Charisma, and 2 skill proficiencies of the
// player's choice. The current Ancestry type has no field for player
// choices, so only the guaranteed +2 CHA is modeled numerically; the
// choice-based bonuses are described in traits and can be applied through
// the existing manual-override feature (REQ-007) until the data model is
// extended (tracked as a known gap, see PHASE-02 known issues).
export const halfElf: Ancestry = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'half-elf',
  name: 'Half-Elf',
  abilityScoreIncrease: { CHA: 2 },
  speed: 30,
  size: 'Medium',
  traits: [
    'Ability Score Increase Choice (+1 to two other ability scores of your choice, not modeled numerically; apply via manual override)',
    'Darkvision (60 ft.)',
    'Fey Ancestry (advantage on saving throws against being charmed, magic cannot put you to sleep)',
    'Skill Versatility (proficiency in two skills of your choice, not modeled numerically)',
  ],
  languages: ['Common', 'Elvish', 'one extra language of your choice'],
}
