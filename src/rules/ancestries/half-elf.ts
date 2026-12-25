import { ALL_SKILLS } from '../skills'
import type { Ancestry } from '../types'

// 2014 rules, SRD 5.1 "Half-Elf".
// Half-Elf grants +1 to two ability scores of the player's choice (other
// than Charisma, which already gets the guaranteed +2) and proficiency in
// two skills of the player's choice. REQ-025 (closes BUG-001) extends the
// Ancestry type with `choiceAbilityBonus`/`skillChoice` so both are now
// modeled numerically instead of only described in `traits`.
export const halfElf: Ancestry = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'half-elf',
  name: 'Half-Elf',
  abilityScoreIncrease: { CHA: 2 },
  choiceAbilityBonus: { count: 2, amount: 1, excludeKeys: ['CHA'] },
  skillChoice: { count: 2, options: ALL_SKILLS },
  speed: 30,
  size: 'Medium',
  traits: [
    'Darkvision (60 ft.)',
    'Fey Ancestry (advantage on saving throws against being charmed, magic cannot put you to sleep)',
  ],
  languages: ['Common', 'Elvish', 'one extra language of your choice'],
}
