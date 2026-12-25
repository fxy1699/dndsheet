import { describe, expect, it } from 'vitest'
import { createDefaultDraft } from '../character-creation/types'
import { deriveCharacterSheet } from './deriveCharacterSheet'

describe('deriveCharacterSheet', () => {
  it('matches the calculator output for the first acceptance sample', () => {
    const draft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.DEX.total).toBe(15)
    expect(sheet.savingThrows.CHA.proficient).toBe(true)
    expect(sheet.savingThrows.STR.proficient).toBe(false)
    expect(sheet.skills.History.proficient).toBe(true) // granted by Noble background
    expect(sheet.skills.Performance.proficient).toBe(true) // chosen by the player
    expect(sheet.skills.Stealth.proficient).toBe(false)
    expect(sheet.hitPoints.total).toBe(10)
    expect(sheet.armorClass.total).toBe(12)
    expect(sheet.initiative.total).toBe(2)
    expect(sheet.passivePerception.total).toBe(9)
  })

  it('uses the selected ancestry/class/background instead of the PHASE-01 fixed combination (REQ-008)', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'dragonborn',
      classId: 'wizard',
      backgroundId: 'acolyte',
      baseAbilityScores: { STR: 14, DEX: 10, CON: 12, INT: 15, WIS: 10, CHA: 8 },
      chosenSkills: ['Arcana', 'History'],
    }

    const sheet = deriveCharacterSheet(draft)

    // dragonborn: +2 STR
    expect(sheet.abilityScores.STR.total).toBe(16)
    // wizard hit die is d6, not bard's d8
    expect(sheet.hitPoints.total).toBe(7)
    // wizard saves are INT/WIS, not bard's DEX/CHA
    expect(sheet.savingThrows.INT.proficient).toBe(true)
    expect(sheet.savingThrows.CHA.proficient).toBe(false)
    // acolyte grants Insight/Religion, not noble's History/Persuasion
    expect(sheet.skills.Religion.proficient).toBe(true)
    expect(sheet.skills.Persuasion.proficient).toBe(false)
    expect(sheet.skills.Arcana.proficient).toBe(true) // chosen by the player
  })

  it('reports the spellcasting flag and its derived values for a caster (REQ-009)', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'wizard',
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 16, WIS: 10, CHA: 10 },
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.spellcasting).not.toBeNull()
    expect(sheet.spellcasting?.ability).toBe('INT')
    expect(sheet.spellcasting?.saveDC.total).toBe(13) // 8 + 2 proficiency + 3 INT modifier
    expect(sheet.spellcasting?.attackBonus.total).toBe(5) // 2 proficiency + 3 INT modifier
  })

  it('reports no spellcasting for a non-caster, and for paladin/ranger at level 1 (REQ-009)', () => {
    for (const classId of ['fighter', 'paladin', 'ranger']) {
      const sheet = deriveCharacterSheet({ ...createDefaultDraft(), classId })
      expect(sheet.spellcasting).toBeNull()
    }
  })

  it('reports spellcasting for paladin/ranger once character level reaches 2 (REQ-017)', () => {
    for (const classId of ['paladin', 'ranger']) {
      const sheet = deriveCharacterSheet({ ...createDefaultDraft(), classId, level: 2 })
      expect(sheet.spellcasting).not.toBeNull()
    }
  })
})

// PHASE-02 representative acceptance samples (TASK-018), used by AC-014/
// AC-015/AC-017 instead of exhaustively covering all 9x12 combinations.
// Each sample is chosen to exercise a different kind of trait: a numeric
// damage-resistance-bearing ancestry with a level-1 subclass caster, a
// darkvision ancestry with a class that is NOT a caster at level 1, and a
// Small ancestry with a caster that gains its subclass later than level 1.
describe('PHASE-02 representative acceptance samples (TASK-018)', () => {
  it('sample A: dragonborn sorcerer noble — resistance trait + level-1 subclass caster', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'dragonborn',
      classId: 'sorcerer',
      subclassId: 'draconic-bloodline',
      backgroundId: 'noble',
      baseAbilityScores: { STR: 10, DEX: 12, CON: 14, INT: 8, WIS: 10, CHA: 16 },
      chosenSkills: ['Arcana', 'Deception'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.STR.total).toBe(12) // dragonborn +2 STR
    expect(sheet.abilityScores.CHA.total).toBe(17) // dragonborn +1 CHA
    expect(sheet.hitPoints.total).toBe(9) // d6 + CON modifier +2 + Draconic Resilience +1 (REQ-022)
    expect(sheet.armorClass.total).toBe(11) // 10 + DEX modifier +1
    expect(sheet.spellcasting?.ability).toBe('CHA')
    expect(sheet.spellcasting?.saveDC.total).toBe(13) // 8 + 2 proficiency + 3 CHA modifier
    expect(sheet.spellcasting?.attackBonus.total).toBe(5)
    expect(sheet.ancestryTraits.some((t) => t.includes('Damage Resistance'))).toBe(true)
    expect(sheet.classFeatures).toContain('Dragon Ancestor') // REQ-021: chosen subclass's feature
    expect(sheet.skills.History.proficient).toBe(true) // noble background
  })

  it('sample B: elf (high elf) ranger acolyte — darkvision + not a level-1 caster', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'elf',
      classId: 'ranger',
      backgroundId: 'acolyte',
      baseAbilityScores: { STR: 12, DEX: 15, CON: 13, INT: 10, WIS: 14, CHA: 8 },
      chosenSkills: ['Athletics', 'Perception', 'Survival'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.DEX.total).toBe(17) // elf +2 DEX
    expect(sheet.abilityScores.INT.total).toBe(11) // elf +1 INT
    expect(sheet.hitPoints.total).toBe(11) // d10 + CON modifier +1
    expect(sheet.armorClass.total).toBe(13) // 10 + DEX modifier +3
    expect(sheet.spellcasting).toBeNull() // Ranger gains Spellcasting at level 2
    expect(sheet.ancestryTraits.some((t) => t.includes('Darkvision'))).toBe(true)
    expect(sheet.skills.Religion.proficient).toBe(true) // acolyte background
    expect(sheet.skills.Survival.proficient).toBe(true) // chosen by the player
  })

  it('sample C: halfling (lightfoot) wizard noble — Small size + caster without a level-1 subclass', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'halfling',
      classId: 'wizard',
      backgroundId: 'noble',
      baseAbilityScores: { STR: 8, DEX: 14, CON: 13, INT: 15, WIS: 12, CHA: 10 },
      chosenSkills: ['Arcana', 'Insight'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.DEX.total).toBe(16) // halfling +2 DEX
    expect(sheet.abilityScores.CHA.total).toBe(11) // halfling +1 CHA
    expect(sheet.hitPoints.total).toBe(7) // d6 + CON modifier +1
    expect(sheet.armorClass.total).toBe(13) // 10 + DEX modifier +3
    expect(sheet.spellcasting?.ability).toBe('INT')
    expect(sheet.spellcasting?.saveDC.total).toBe(12) // 8 + 2 proficiency + 2 INT modifier (halfling gives no INT bonus)
    expect(sheet.spellcasting?.attackBonus.total).toBe(4)
    expect(sheet.classFeatures).not.toContain('Arcane Tradition') // chosen at level 2, not here
    expect(sheet.ancestryTraits.some((t) => t.includes('Lucky'))).toBe(true)
  })

  it('resolves chosen spell ids to full Spell records for display (REQ-013/REQ-014)', () => {
    const draft = {
      ...createDefaultDraft(),
      chosenCantrips: ['mage-hand', 'light'],
      chosenSpells: ['healing-word', 'sleep', 'charm-person', 'cure-wounds'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.spellcasting?.cantrips.map((s) => s.id)).toEqual(['mage-hand', 'light'])
    expect(sheet.spellcasting?.spells.map((s) => s.id)).toEqual([
      'healing-word',
      'sleep',
      'charm-person',
      'cure-wounds',
    ])
  })

  it('reports empty spell lists for a non-caster, even if the draft somehow carries spell ids', () => {
    const draft = {
      ...createDefaultDraft(),
      classId: 'fighter',
      chosenCantrips: ['light'],
      chosenSpells: ['sleep'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.spellcasting).toBeNull()
  })
})

// PHASE-03 representative acceptance samples (TASK-025), covering the three
// spell-pool mechanisms unified under REQ-013: spellbook-style (Wizard),
// known-spells (Bard), and full-list-prepared (Cleric). Distinct from the
// PHASE-02 samples (Dragonborn Sorcerer, Elf Ranger, Halfling Wizard) except
// where noted.
describe('PHASE-03 representative acceptance samples (TASK-025)', () => {
  it('sample D: elf (high elf) wizard acolyte — spellbook-style caster', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'elf',
      classId: 'wizard',
      backgroundId: 'acolyte',
      baseAbilityScores: { STR: 8, DEX: 12, CON: 13, INT: 16, WIS: 10, CHA: 10 },
      chosenSkills: ['Arcana', 'Investigation'],
      chosenCantrips: ['fire-bolt', 'mage-hand', 'minor-illusion'],
      chosenSpells: ['magic-missile', 'mage-armor', 'shield', 'detect-magic'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.DEX.total).toBe(14) // elf +2 DEX
    expect(sheet.abilityScores.INT.total).toBe(17) // elf +1 INT
    expect(sheet.hitPoints.total).toBe(7) // d6 + CON modifier +1
    expect(sheet.armorClass.total).toBe(12) // 10 + DEX modifier +2
    expect(sheet.spellcasting?.ability).toBe('INT')
    expect(sheet.spellcasting?.saveDC.total).toBe(13) // 8 + 2 proficiency + 3 INT modifier
    expect(sheet.spellcasting?.attackBonus.total).toBe(5)
    expect(sheet.spellcasting?.cantrips.map((s) => s.id)).toEqual([
      'fire-bolt',
      'mage-hand',
      'minor-illusion',
    ])
    expect(sheet.spellcasting?.spells).toHaveLength(4)
    expect(sheet.skills.Insight.proficient).toBe(true) // acolyte background
    expect(sheet.skills.Arcana.proficient).toBe(true) // chosen by the player
  })

  it('sample E: dragonborn bard acolyte — known-spells caster', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'dragonborn',
      classId: 'bard',
      backgroundId: 'acolyte',
      baseAbilityScores: { STR: 10, DEX: 12, CON: 13, INT: 10, WIS: 10, CHA: 16 },
      chosenSkills: ['Performance', 'Persuasion', 'Deception'],
      chosenCantrips: ['vicious-mockery', 'dancing-lights'],
      chosenSpells: ['healing-word', 'charm-person', 'faerie-fire', 'sleep'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.STR.total).toBe(12) // dragonborn +2 STR
    expect(sheet.abilityScores.CHA.total).toBe(17) // dragonborn +1 CHA
    expect(sheet.hitPoints.total).toBe(9) // d8 + CON modifier +1
    expect(sheet.armorClass.total).toBe(11) // 10 + DEX modifier +1
    expect(sheet.spellcasting?.ability).toBe('CHA')
    expect(sheet.spellcasting?.saveDC.total).toBe(13) // 8 + 2 proficiency + 3 CHA modifier
    expect(sheet.spellcasting?.cantrips).toHaveLength(2) // fixed count, doesn't scale with modifier
    expect(sheet.spellcasting?.spells).toHaveLength(4) // fixed count
    expect(sheet.skills.Religion.proficient).toBe(true) // acolyte background
    expect(sheet.skills.Performance.proficient).toBe(true) // chosen by the player
  })

  it('sample F: dwarf (hill dwarf) cleric noble — full-list-prepared caster', () => {
    const draft = {
      ...createDefaultDraft(),
      ancestryId: 'dwarf',
      classId: 'cleric',
      backgroundId: 'noble',
      baseAbilityScores: { STR: 12, DEX: 10, CON: 13, INT: 10, WIS: 15, CHA: 10 },
      chosenSkills: ['Insight', 'Medicine'],
      chosenCantrips: ['sacred-flame', 'guidance', 'spare-the-dying'],
      chosenSpells: ['bless', 'cure-wounds', 'guiding-bolt', 'shield-of-faith'],
    }

    const sheet = deriveCharacterSheet(draft)

    expect(sheet.abilityScores.CON.total).toBe(15) // dwarf +2 CON
    expect(sheet.abilityScores.WIS.total).toBe(16) // dwarf +1 WIS
    expect(sheet.hitPoints.total).toBe(10) // d8 + CON modifier +2
    expect(sheet.armorClass.total).toBe(10) // 10 + DEX modifier +0
    expect(sheet.speed.total).toBe(25) // dwarf base speed
    expect(sheet.spellcasting?.ability).toBe('WIS')
    expect(sheet.spellcasting?.saveDC.total).toBe(13) // 8 + 2 proficiency + 3 WIS modifier
    expect(sheet.spellcasting?.cantrips).toHaveLength(3) // fixed count
    expect(sheet.spellcasting?.spells).toHaveLength(4) // base 1 + WIS modifier 3
    expect(sheet.skills.History.proficient).toBe(true) // noble background
    expect(sheet.skills.Insight.proficient).toBe(true) // chosen by the player
  })
})

describe('PHASE-04 level 2~5 class feature calculation range (REQ-018)', () => {
  it('shows only level-1 features at level 1, adding higher-level ones as level rises (barbarian)', () => {
    const level1 = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'barbarian', level: 1 })
    expect(level1.classFeatures).toEqual(['Rage', 'Unarmored Defense'])

    const level2 = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'barbarian', level: 2 })
    expect(level2.classFeatures).toEqual([
      'Rage',
      'Unarmored Defense',
      'Reckless Attack',
      'Danger Sense',
    ])

    const level5 = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'barbarian', level: 5 })
    expect(level5.classFeatures).toEqual([
      'Rage',
      'Unarmored Defense',
      'Reckless Attack',
      'Danger Sense',
      'Extra Attack',
    ])
  })

  it("adds Barbarian's Fast Movement (+10 ft) to speed from level 5, not before (automatic numeric feature)", () => {
    const level4 = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'barbarian', level: 4 })
    expect(level4.speed.total).toBe(30) // human base speed, no bonus yet
    expect(level4.speed.steps).toEqual([{ sourceKey: 'ancestrySpeed', value: 30 }])

    const level5 = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'barbarian', level: 5 })
    expect(level5.speed.total).toBe(40)
    expect(level5.speed.steps).toEqual([
      { sourceKey: 'ancestrySpeed', value: 30 },
      { sourceKey: 'fastMovement', value: 10 },
    ])
  })

  it("adds Monk's Unarmored Movement (+10 ft) to speed from level 2, and reports Ki points equal to level", () => {
    const level1 = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'monk', level: 1 })
    expect(level1.speed.total).toBe(30)
    expect(level1.classFeatures).not.toContain('Ki (2 points)')

    const level3 = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'monk', level: 3 })
    expect(level3.speed.total).toBe(40)
    expect(level3.classFeatures).toContain('Ki (3 points)')
    expect(level3.classFeatures).toContain('Deflect Missiles')
  })

  it("reports Rogue's Sneak Attack die scaling with level (1d6 at 1~2, 2d6 at 3~4, 3d6 at 5)", () => {
    const level2 = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'rogue', level: 2 })
    expect(level2.classFeatures).toContain('Sneak Attack (1d6)')

    const level3 = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'rogue', level: 3 })
    expect(level3.classFeatures).toContain('Sneak Attack (2d6)')

    const level5 = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'rogue', level: 5 })
    expect(level5.classFeatures).toContain('Sneak Attack (3d6)')
  })

  it("adds Bard's Jack of All Trades (half proficiency bonus) to non-proficient skill checks from level 2", () => {
    const level1 = deriveCharacterSheet({ ...createDefaultDraft(), level: 1 }) // default class is bard
    expect(level1.skills.Athletics.value.steps).toEqual([
      { sourceKey: 'abilityModifier', sourceParams: { ability: 'STR' }, value: 0 },
    ])

    const level2 = deriveCharacterSheet({ ...createDefaultDraft(), level: 2 })
    expect(level2.skills.Athletics.value.steps).toEqual([
      { sourceKey: 'abilityModifier', sourceParams: { ability: 'STR' }, value: 0 },
      { sourceKey: 'jackOfAllTrades', value: 1 },
    ])
  })

  it('does not apply Jack of All Trades to other classes', () => {
    const sheet = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'fighter', level: 5 })
    expect(sheet.skills.Athletics.value.steps).not.toContainEqual(
      expect.objectContaining({ sourceKey: 'jackOfAllTrades' }),
    )
  })
})

describe('PHASE-05 background details (REQ-020)', () => {
  it('resolves the default background (Noble) tool proficiencies, language count, equipment and feature', () => {
    const sheet = deriveCharacterSheet(createDefaultDraft())
    expect(sheet.backgroundDetails.toolProficiencies).toEqual(['one type of gaming set'])
    expect(sheet.backgroundDetails.languageCount).toBe(1)
    expect(sheet.backgroundDetails.equipment).toContain('a signet ring')
    expect(sheet.backgroundDetails.feature.name).toBe('Position of Privilege')
  })

  it('resolves a new background (Urchin) added in PHASE-05', () => {
    const sheet = deriveCharacterSheet({ ...createDefaultDraft(), backgroundId: 'urchin' })
    expect(sheet.backgroundDetails.toolProficiencies).toEqual(['disguise kit', "thieves' tools"])
    expect(sheet.backgroundDetails.languageCount).toBe(0)
    expect(sheet.backgroundDetails.feature.name).toBe('City Secrets')
  })

  it('resolves a background with no tool proficiencies (Sage) without throwing', () => {
    const sheet = deriveCharacterSheet({ ...createDefaultDraft(), backgroundId: 'sage' })
    expect(sheet.backgroundDetails.toolProficiencies).toEqual([])
    expect(sheet.backgroundDetails.languageCount).toBe(2)
  })
})

describe('PHASE-06 subclass feature merge (REQ-021/REQ-022)', () => {
  it('merges the chosen subclass features, level-gated the same way as the base class', () => {
    const level1 = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'cleric',
      subclassId: 'life-domain',
      level: 1,
    })
    expect(level1.classFeatures).toEqual([
      'Spellcasting',
      'Bonus Proficiency (heavy armor)',
      'Disciple of Life',
    ])

    const level2 = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'cleric',
      subclassId: 'life-domain',
      level: 2,
    })
    expect(level2.classFeatures).toEqual([
      'Spellcasting',
      'Channel Divinity',
      'Bonus Proficiency (heavy armor)',
      'Disciple of Life',
      'Preserve Life',
    ])
  })

  it('adds no subclass features when none is chosen yet', () => {
    const sheet = deriveCharacterSheet({ ...createDefaultDraft(), classId: 'cleric', level: 2 })
    expect(sheet.classFeatures).toEqual(['Spellcasting', 'Channel Divinity'])
  })
})

describe('TASK-040 spell-involving subclass mechanics (REQ-022)', () => {
  it("merges a Domain's always-prepared bonus spells alongside the player's own picks, growing with level", () => {
    const level1 = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'cleric',
      subclassId: 'knowledge-domain',
      chosenSpells: ['bless'],
      level: 1,
    })
    expect(level1.spellcasting?.spells.map((s) => s.id).sort()).toEqual(
      ['bless', 'command', 'identify'].sort(),
    )

    const level3 = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'cleric',
      subclassId: 'knowledge-domain',
      chosenSpells: ['bless'],
      level: 3,
    })
    expect(level3.spellcasting?.spells.map((s) => s.id).sort()).toEqual(
      ['bless', 'command', 'identify', 'augury', 'suggestion'].sort(),
    )
  })

  it('grafts third-caster spellcasting onto Fighter via Eldritch Knight, null below level 3', () => {
    const level2 = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'fighter',
      subclassId: 'eldritch-knight',
      level: 2,
    })
    expect(level2.spellcasting).toBeNull()

    const level3 = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'fighter',
      subclassId: 'eldritch-knight',
      baseAbilityScores: { STR: 15, DEX: 13, CON: 14, INT: 14, WIS: 10, CHA: 8 },
      level: 3,
    })
    expect(level3.spellcasting).not.toBeNull()
    expect(level3.spellcasting?.ability).toBe('INT')
  })

  it("adds Draconic Bloodline's +1 hit point per level, only once the subclass is chosen (TASK-041)", () => {
    const noSubclass = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'sorcerer',
      level: 3,
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    })
    const withSubclass = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'sorcerer',
      subclassId: 'draconic-bloodline',
      level: 3,
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    })
    expect(withSubclass.hitPoints.total).toBe(noSubclass.hitPoints.total + 3)
    expect(withSubclass.hitPoints.steps).toContainEqual({
      sourceKey: 'draconicResilience',
      value: 3,
    })
  })

  it('does not graft spellcasting onto Fighter via a non-spellcasting subclass (Champion)', () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'fighter',
      subclassId: 'champion',
      level: 5,
    })
    expect(sheet.spellcasting).toBeNull()
  })
})

describe('TASK-048 ancestry choice-type bonuses (REQ-025, closes BUG-001)', () => {
  it("applies the half-elf's chosen ability bonuses to the right abilities only", () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      ancestryId: 'half-elf',
      chosenAbilityBonuses: ['STR', 'DEX'],
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    })
    expect(sheet.abilityScores.STR.total).toBe(11) // 10 + 1 choice bonus
    expect(sheet.abilityScores.DEX.total).toBe(11) // 10 + 1 choice bonus
    expect(sheet.abilityScores.WIS.total).toBe(10) // not picked, unchanged
    expect(sheet.abilityScores.CHA.total).toBe(12) // 10 + guaranteed 2, no choice bonus
  })

  it("feeds the half-elf's chosen skills into the same proficiency set as background/class skills", () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      ancestryId: 'half-elf',
      chosenAncestrySkills: ['Athletics', 'Survival'],
    })
    expect(sheet.skills.Athletics.proficient).toBe(true)
    expect(sheet.skills.Survival.proficient).toBe(true)
  })

  it('does not apply any choice bonus for an ancestry without choiceAbilityBonus/skillChoice', () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      chosenAbilityBonuses: ['STR'],
      chosenAncestrySkills: ['Athletics'],
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    })
    expect(sheet.abilityScores.STR.total).toBe(11) // just human's +1, no choice bonus applies
    expect(sheet.skills.Athletics.proficient).toBe(false) // human has no skillChoice to grant it
  })
})

describe('TASK-049 Expertise (REQ-026, closes BUG-003)', () => {
  it('doubles the proficiency bonus on skills chosen for Expertise, once available', () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'rogue',
      level: 1,
      chosenSkills: ['Stealth', 'Acrobatics', 'Perception', 'Investigation'],
      chosenExpertiseSkills: ['Stealth', 'Perception'],
    })
    expect(sheet.skills.Stealth.value.steps).toContainEqual({
      sourceKey: 'expertise',
      value: 2,
    })
    expect(sheet.skills.Acrobatics.value.steps).not.toContainEqual(
      expect.objectContaining({ sourceKey: 'expertise' }),
    )
  })

  it('does not apply Expertise before the class reaches expertise.fromLevel (bard, level 3)', () => {
    const level2 = deriveCharacterSheet({
      ...createDefaultDraft(),
      level: 2,
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
      chosenExpertiseSkills: ['Performance'],
    })
    expect(level2.skills.Performance.value.steps).not.toContainEqual(
      expect.objectContaining({ sourceKey: 'expertise' }),
    )

    const level3 = deriveCharacterSheet({
      ...createDefaultDraft(),
      level: 3,
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
      chosenExpertiseSkills: ['Performance'],
    })
    expect(level3.skills.Performance.value.steps).toContainEqual({
      sourceKey: 'expertise',
      value: 2,
    })
  })
})

describe('TASK-050 Metamagic plain-text display (REQ-027, closes BUG-004)', () => {
  it('lists the chosen Metamagic options among classFeatures once available (sorcerer, level 3)', () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'sorcerer',
      subclassId: 'draconic-bloodline',
      level: 3,
      chosenMetamagicOptions: ['Quickened Spell', 'Subtle Spell'],
    })
    expect(sheet.classFeatures).toContain('Quickened Spell')
    expect(sheet.classFeatures).toContain('Subtle Spell')
  })

  it('does not list anything before the class reaches metamagic.fromLevel', () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'sorcerer',
      subclassId: 'draconic-bloodline',
      level: 2,
      chosenMetamagicOptions: ['Quickened Spell'],
    })
    expect(sheet.classFeatures).not.toContain('Quickened Spell')
  })
})

describe('TASK-051 Unarmored Defense (REQ-028)', () => {
  it("uses Monk's 10 + DEX + WIS when no armor is selected", () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'monk',
      baseAbilityScores: { STR: 10, DEX: 14, CON: 10, INT: 10, WIS: 16, CHA: 10 },
    })
    expect(sheet.armorClass.total).toBe(15) // 10 + DEX +2 + WIS +3
  })

  it("uses Barbarian's 10 + DEX + CON when no armor is selected, and keeps it with a shield", () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'barbarian',
      hasShield: true,
      baseAbilityScores: { STR: 10, DEX: 10, CON: 16, INT: 10, WIS: 10, CHA: 10 },
    })
    expect(sheet.armorClass.total).toBe(15) // 10 + DEX +0 + CON +3 + shield +2
  })

  it('falls back to the normal armor formula once armor is actually selected', () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'barbarian',
      armorId: 'chain-shirt',
      baseAbilityScores: { STR: 10, DEX: 10, CON: 16, INT: 10, WIS: 10, CHA: 10 },
    })
    expect(sheet.armorClass.total).toBe(13) // chain shirt 13 + DEX +0, no CON at all
  })

  it('does not apply Unarmored Defense for a class without unarmoredDefenseAbility', () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 16, CHA: 10 },
    })
    expect(sheet.armorClass.total).toBe(10) // just 10 + DEX +0, no WIS bonus for bard
  })
})

describe('TASK-046 armor class with armor/shield (REQ-023/REQ-024)', () => {
  it('uses the selected armor and shield instead of the unarmored default', () => {
    const unarmored = deriveCharacterSheet({
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 10, DEX: 16, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    })
    expect(unarmored.armorClass.total).toBe(13) // 10 + DEX modifier +3 (16 base + human's +1 -> 17)

    const armored = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'fighter',
      armorId: 'chain-mail',
      hasShield: true,
      baseAbilityScores: { STR: 10, DEX: 16, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    })
    expect(armored.armorClass.total).toBe(18) // 16 (chain mail, DEX ignored) + 2 (shield)
  })

  it('defaults to no armor/shield for a draft that never set them', () => {
    const sheet = deriveCharacterSheet(createDefaultDraft())
    expect(sheet.armorClass.steps).toEqual([
      { sourceKey: 'unarmoredBase', value: 10 },
      { sourceKey: 'abilityModifier', sourceParams: { ability: 'DEX' }, value: 0 },
    ])
  })
})

describe('TASK-056 proficiency bonus as its own field (REQ-029)', () => {
  it('reports the same proficiency bonus used internally by saving throws/skills', () => {
    const sheet = deriveCharacterSheet({ ...createDefaultDraft(), level: 9 })
    expect(sheet.proficiencyBonus.total).toBe(4) // ceil(9/4)+1
    expect(sheet.proficiencyBonus.steps).toEqual([
      { sourceKey: 'proficiencyBonusByLevel', sourceParams: { level: 9 }, value: 4 },
    ])
  })
})

describe('TASK-042 subclass name display (REQ-022)', () => {
  it('reports the chosen subclass name', () => {
    const sheet = deriveCharacterSheet({
      ...createDefaultDraft(),
      classId: 'cleric',
      subclassId: 'knowledge-domain',
    })
    expect(sheet.subclassName).toBe('Knowledge Domain')
  })

  it('reports null when no subclass is chosen yet', () => {
    const sheet = deriveCharacterSheet(createDefaultDraft())
    expect(sheet.subclassName).toBeNull()
  })
})
