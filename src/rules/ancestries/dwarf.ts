import type { Ancestry } from '../types'

// 2014 rules, SRD 5.1 "Dwarf", Hill Dwarf subrace (the standard subrace
// documented in SRD 5.1).
export const dwarf: Ancestry = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'dwarf',
  name: 'Dwarf (Hill Dwarf)',
  abilityScoreIncrease: { CON: 2, WIS: 1 },
  speed: 25,
  size: 'Medium',
  traits: [
    'Darkvision (60 ft.)',
    'Dwarven Resilience (resistance to poison damage, advantage on saving throws against poison)',
    'Dwarven Combat Training (proficiency with battleaxe, handaxe, light hammer, warhammer)',
    "Tool Proficiency (one type of artisan's tools of your choice)",
    'Stonecunning (double proficiency bonus on History checks related to stonework)',
    'Dwarven Toughness (hit point maximum increases by 1, and by 1 again every level)',
  ],
  languages: ['Common', 'Dwarvish'],
}
