import type { Ancestry } from '../types'

// 2014 rules, SRD 5.1 "Elf", High Elf subrace (the standard subrace
// documented in SRD 5.1).
export const elf: Ancestry = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'elf',
  name: 'Elf (High Elf)',
  abilityScoreIncrease: { DEX: 2, INT: 1 },
  speed: 30,
  size: 'Medium',
  traits: [
    'Darkvision (60 ft.)',
    'Fey Ancestry (advantage on saving throws against being charmed, magic cannot put you to sleep)',
    'Trance (4 hours of meditation instead of 8 hours of sleep)',
    'Elf Weapon Training (proficiency with longsword, shortsword, shortbow, longbow)',
    'Cantrip (one wizard cantrip of your choice, Intelligence is your spellcasting ability for it)',
    'Extra Language (one extra language of your choice)',
  ],
  languages: ['Common', 'Elvish'],
}
