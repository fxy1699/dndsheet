import type { Ancestry } from '../types'

// 2014 rules, SRD 5.1 "Gnome", Rock Gnome subrace (the standard subrace
// documented in SRD 5.1).
export const gnome: Ancestry = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'gnome',
  name: 'Gnome (Rock Gnome)',
  abilityScoreIncrease: { INT: 2, CON: 1 },
  speed: 25,
  size: 'Small',
  traits: [
    'Darkvision (60 ft.)',
    'Gnome Cunning (advantage on Intelligence, Wisdom and Charisma saving throws against magic)',
    "Artificer's Lore (double proficiency bonus on History checks related to magic items, alchemical objects, or technological devices)",
    "Tinker (proficiency with artisan's tools: tinker's tools; can build tiny clockwork devices)",
  ],
  languages: ['Common', 'Gnomish'],
}
