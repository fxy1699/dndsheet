import type { CharacterClass } from '../types'

// 2014 rules, SRD 5.1 "Monk", level 1 features only. Monk's subclass
// (Monastic Tradition, SRD: Way of the Open Hand) is chosen at level 3, out
// of scope for a level-1-only PHASE-02, so no subclass feature is listed here.
export const monk: CharacterClass = {
  license: 'CC-BY-4.0',
  reference: 'SRD 5.1',
  id: 'monk',
  name: 'Monk',
  hitDie: 8,
  primaryAbility: ['DEX', 'WIS'],
  savingThrowProficiencies: ['STR', 'DEX'],
  armorProficiencies: [],
  weaponProficiencies: ['simple weapons', 'shortswords'],
  skillChoices: {
    count: 2,
    options: ['Acrobatics', 'Athletics', 'History', 'Insight', 'Religion', 'Stealth'],
  },
  toolChoices: { count: 1, options: ["artisan's tools", 'musical instrument'] },
  level1Features: ['Unarmored Defense', 'Martial Arts'],
  // REQ-018: Unarmored Movement (+10 ft speed from level 2) is automatic and
  // numeric, so it feeds `calculateSpeed` directly instead of only being
  // mentioned as text here. Ki points (also automatic/numeric: equal to monk
  // level from level 2) are surfaced as a computed value in
  // `deriveCharacterSheet` instead of a static text entry. Deflect
  // Missiles/Slow Fall/Extra Attack/Stunning Strike aren't modeled (no
  // reaction/attack-roll tracking), same as every other unmodeled
  // combat-action feature in this project.
  higherLevelFeatures: [
    { level: 2, features: ['Ki'] },
    { level: 3, features: ['Deflect Missiles'] },
    { level: 4, features: ['Slow Fall'] },
    { level: 5, features: ['Extra Attack', 'Stunning Strike'] },
  ],
  speedBonus: { fromLevel: 2, amount: 10, sourceKey: 'unarmoredMovement' },
  // REQ-028: Unarmored Defense (10 + DEX + WIS while wearing no armor) is
  // automatic and numeric once PHASE-07 made "no armor" a real, chosen
  // state rather than the only possibility — `calculateArmorClass` applies
  // it whenever no armor is selected. Monk never gets a shield option at
  // all (`armorProficiencies` is empty), which happens to match the SRD's
  // "and not wielding a shield" condition without any extra check needed.
  unarmoredDefenseAbility: 'WIS',
}
