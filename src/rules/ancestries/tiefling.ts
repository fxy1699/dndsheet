import type { Ancestry } from '../types'

// 2014 rules, SRD 5.1 "Tiefling".
export const tiefling: Ancestry = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'tiefling',
  name: 'Tiefling',
  abilityScoreIncrease: { INT: 1, CHA: 2 },
  speed: 30,
  size: 'Medium',
  traits: [
    'Darkvision (60 ft.)',
    'Hellish Resistance (resistance to fire damage)',
    'Infernal Legacy (know the Thaumaturgy cantrip; Charisma is your spellcasting ability for it)',
  ],
  languages: ['Common', 'Infernal'],
}
