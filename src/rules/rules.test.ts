import { describe, expect, it } from 'vitest'
import {
  acolyte,
  barbarian,
  bard,
  charlatan,
  cleric,
  criminal,
  dragonborn,
  druid,
  dwarf,
  elf,
  entertainer,
  fighter,
  folkHero,
  gnome,
  guildArtisan,
  halfElf,
  halfOrc,
  halfling,
  hermit,
  human,
  monk,
  noble,
  outlander,
  paladin,
  ranger,
  rogue,
  sage,
  sailor,
  soldier,
  sorcerer,
  tiefling,
  urchin,
  warlock,
  wizard,
  SUBCLASSES,
  ARMORS,
  armorCategoriesForClass,
  armorsForClass,
} from './index'
import { resolveCasterProfile } from './casterProfile'
import { maxSpellLevelAvailable, SPELL_BY_ID, resolveSpellCount } from './spells'

const allAncestries = [human, dragonborn, dwarf, elf, gnome, halfElf, halfOrc, halfling, tiefling]
const allClasses = [
  bard,
  barbarian,
  cleric,
  druid,
  fighter,
  monk,
  paladin,
  ranger,
  rogue,
  sorcerer,
  warlock,
  wizard,
]

describe('rule source tagging (ADR-0001)', () => {
  it('SRD-derived data is tagged CC-BY-4.0', () => {
    for (const item of [...allAncestries, ...allClasses]) {
      expect(item.license).toBe('CC-BY-4.0')
    }
  })

  it('non-SRD data is tagged Fan Content Policy', () => {
    expect(noble.license).toBe('FAN-CONTENT-POLICY')
  })

  it('every subclass is tagged CC-BY-4.0 or FAN-CONTENT-POLICY with a matching reference', () => {
    for (const subclass of SUBCLASSES) {
      expect(['CC-BY-4.0', 'FAN-CONTENT-POLICY']).toContain(subclass.license)
      if (subclass.license === 'FAN-CONTENT-POLICY') {
        expect(subclass.reference).toContain('Fan Content Policy')
      }
    }
  })
})

describe('PHASE-02 ancestry data (REQ-008)', () => {
  it('covers all 9 SRD 5.1 ancestries with a unique id', () => {
    const ids = allAncestries.map((item) => item.id)
    expect(ids).toHaveLength(9)
    expect(new Set(ids).size).toBe(9)
  })

  it('every ancestry has a positive speed and at least one language', () => {
    for (const item of allAncestries) {
      expect(item.speed).toBeGreaterThan(0)
      expect(item.languages.length).toBeGreaterThan(0)
    }
  })

  it('dragonborn gets +2 STR and +1 CHA', () => {
    expect(dragonborn.abilityScoreIncrease).toEqual({ STR: 2, CHA: 1 })
  })

  it('dwarf (hill) gets +2 CON and +1 WIS, and is slower than the other medium ancestries', () => {
    expect(dwarf.abilityScoreIncrease).toEqual({ CON: 2, WIS: 1 })
    expect(dwarf.speed).toBe(25)
  })

  it('elf (high) gets +2 DEX and +1 INT', () => {
    expect(elf.abilityScoreIncrease).toEqual({ DEX: 2, INT: 1 })
  })

  it('gnome (rock) gets +2 INT and +1 CON, and is Small', () => {
    expect(gnome.abilityScoreIncrease).toEqual({ INT: 2, CON: 1 })
    expect(gnome.size).toBe('Small')
  })

  it('half-elf gets a guaranteed +2 CHA, plus a choice-type +1/+1 (excluding CHA) and a 2-skill choice (REQ-025, closes BUG-001)', () => {
    expect(halfElf.abilityScoreIncrease).toEqual({ CHA: 2 })
    expect(halfElf.choiceAbilityBonus).toEqual({ count: 2, amount: 1, excludeKeys: ['CHA'] })
    expect(halfElf.skillChoice?.count).toBe(2)
    expect(halfElf.skillChoice?.options.length).toBeGreaterThan(2)
  })

  it('half-orc gets +2 STR and +1 CON', () => {
    expect(halfOrc.abilityScoreIncrease).toEqual({ STR: 2, CON: 1 })
  })

  it('halfling (lightfoot) gets +2 DEX and +1 CHA, and is Small', () => {
    expect(halfling.abilityScoreIncrease).toEqual({ DEX: 2, CHA: 1 })
    expect(halfling.size).toBe('Small')
  })

  it('tiefling gets +1 INT and +2 CHA', () => {
    expect(tiefling.abilityScoreIncrease).toEqual({ INT: 1, CHA: 2 })
  })
})

describe('PHASE-02 class data (REQ-008)', () => {
  it('covers all 12 SRD 5.1 classes with a unique id', () => {
    const ids = allClasses.map((item) => item.id)
    expect(ids).toHaveLength(12)
    expect(new Set(ids).size).toBe(12)
  })

  it('every class has a positive hit die and at least one skill choice', () => {
    for (const item of allClasses) {
      expect(item.hitDie).toBeGreaterThan(0)
      expect(item.skillChoices.count).toBeGreaterThan(0)
      expect(item.skillChoices.options.length).toBeGreaterThanOrEqual(item.skillChoices.count)
    }
  })

  it('barbarian has a d12 hit die and STR/CON saves', () => {
    expect(barbarian.hitDie).toBe(12)
    expect(barbarian.savingThrowProficiencies).toEqual(['STR', 'CON'])
  })

  it('rogue gets Expertise from level 1, bard from level 3 (REQ-026, closes BUG-003)', () => {
    expect(rogue.expertise).toEqual({ fromLevel: 1, count: 2 })
    expect(bard.expertise).toEqual({ fromLevel: 3, count: 2 })
  })

  it('monk and barbarian get Unarmored Defense with different secondary abilities (REQ-028)', () => {
    expect(monk.unarmoredDefenseAbility).toBe('WIS')
    expect(barbarian.unarmoredDefenseAbility).toBe('CON')
  })

  it('sorcerer gets Metamagic from level 3, choosing 2 of 8 options (REQ-027, closes BUG-004)', () => {
    expect(sorcerer.metamagic?.fromLevel).toBe(3)
    expect(sorcerer.metamagic?.count).toBe(2)
    expect(sorcerer.metamagic?.options).toHaveLength(8)
  })

  it('wizard has a d6 hit die and no armor proficiencies', () => {
    expect(wizard.hitDie).toBe(6)
    expect(wizard.armorProficiencies).toEqual([])
  })
})

describe('PHASE-06 subclass data (REQ-021)', () => {
  it('every subclass has a unique id and points at a real class', () => {
    const classIds = new Set(allClasses.map((item) => item.id))
    const ids = SUBCLASSES.map((item) => item.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const subclass of SUBCLASSES) {
      expect(classIds.has(subclass.classId)).toBe(true)
    }
  })

  it('only features at or below level 5 are collected', () => {
    for (const subclass of SUBCLASSES) {
      for (const entry of subclass.featuresByLevel) {
        expect(entry.level).toBeGreaterThanOrEqual(subclass.chosenAtLevel)
        expect(entry.level).toBeLessThanOrEqual(5)
      }
    }
  })

  it('Cleric and Warlock each have their level-1 subclasses, all chosen at level 1', () => {
    for (const classId of ['cleric', 'warlock']) {
      const subclasses = SUBCLASSES.filter((item) => item.classId === classId)
      expect(subclasses.length).toBeGreaterThan(0)
      for (const subclass of subclasses) {
        expect(subclass.chosenAtLevel).toBe(1)
      }
    }
  })

  it('Sorcerer has two level-1 subclasses after TASK-039 (Draconic Bloodline, Wild Magic)', () => {
    const subclasses = SUBCLASSES.filter((item) => item.classId === 'sorcerer')
    expect(subclasses.map((item) => item.id).sort()).toEqual(['draconic-bloodline', 'wild-magic'])
    for (const subclass of subclasses) {
      expect(subclass.chosenAtLevel).toBe(1)
    }
  })

  it('cleric no longer bakes Life Domain text into its own feature lists', () => {
    expect(cleric.level1Features).toEqual(['Spellcasting'])
    const lifeDomain = SUBCLASSES.find((item) => item.id === 'life-domain')
    expect(lifeDomain?.featuresByLevel).toEqual([
      { level: 1, features: ['Bonus Proficiency (heavy armor)', 'Disciple of Life'] },
      { level: 2, features: ['Preserve Life'] },
    ])
  })

  it('sorcerer no longer bakes Draconic Bloodline text into its own feature lists', () => {
    expect(sorcerer.level1Features).toEqual(['Spellcasting'])
    const draconicBloodline = SUBCLASSES.find((item) => item.id === 'draconic-bloodline')
    expect(draconicBloodline?.featuresByLevel).toEqual([
      { level: 1, features: ['Dragon Ancestor', 'Draconic Resilience'] },
    ])
  })

  it('warlock no longer bakes The Fiend text into its own feature lists', () => {
    expect(warlock.level1Features).toEqual(['Pact Magic'])
    const theFiend = SUBCLASSES.find((item) => item.id === 'the-fiend')
    expect(theFiend?.featuresByLevel).toEqual([{ level: 1, features: ["Dark One's Blessing"] }])
  })
})

describe('TASK-039 non-spell subclass data (REQ-021)', () => {
  // Every class whose SRD-assigned subclass was never actually modeled as
  // data before this Phase (only referenced in code comments, since it's
  // chosen later than level 1) — this task adds that SRD default alongside
  // a new Fan Content Policy option, for the 8 classes whose subclasses
  // don't grant any bonus spells. Paladin (all 3 oaths grant oath spells)
  // and the spell-granting subclasses of Monk/Fighter/Rogue/Cleric/Warlock
  // are deferred to TASK-040.
  const srdDefaultByClass: Record<string, string> = {
    barbarian: 'path-of-the-berserker',
    bard: 'college-of-lore',
    druid: 'circle-of-the-land',
    fighter: 'champion',
    monk: 'way-of-the-open-hand',
    ranger: 'hunter',
    rogue: 'thief',
    wizard: 'evocation',
  }

  it('gives each of those 8 classes its SRD default subclass, tagged CC-BY-4.0', () => {
    for (const [classId, subclassId] of Object.entries(srdDefaultByClass)) {
      const subclass = SUBCLASSES.find((item) => item.id === subclassId)
      expect(subclass).toBeDefined()
      expect(subclass?.classId).toBe(classId)
      expect(subclass?.license).toBe('CC-BY-4.0')
    }
  })

  it('gives each of those 8 classes at least one new Fan Content Policy subclass', () => {
    for (const classId of Object.keys(srdDefaultByClass)) {
      const newSubclasses = SUBCLASSES.filter(
        (item) => item.classId === classId && item.license === 'FAN-CONTENT-POLICY',
      )
      expect(newSubclasses.length).toBeGreaterThan(0)
    }
  })

  it('wizard has all 8 Arcane Traditions (schools), each chosen at level 2', () => {
    const wizardSubclasses = SUBCLASSES.filter((item) => item.classId === 'wizard')
    expect(wizardSubclasses.map((item) => item.id).sort()).toEqual([
      'abjuration',
      'conjuration',
      'divination',
      'enchantment',
      'evocation',
      'illusion',
      'necromancy',
      'transmutation',
    ])
    for (const subclass of wizardSubclasses) {
      expect(subclass.chosenAtLevel).toBe(2)
    }
  })
})

describe('TASK-040 spell-involving subclass data (REQ-021/REQ-022)', () => {
  it('cleric has all 7 Divine Domains, each chosen at level 1 with bonus spells at 1/3/5', () => {
    const clericSubclasses = SUBCLASSES.filter((item) => item.classId === 'cleric')
    expect(clericSubclasses.map((item) => item.id).sort()).toEqual([
      'knowledge-domain',
      'life-domain',
      'light-domain',
      'nature-domain',
      'tempest-domain',
      'trickery-domain',
      'war-domain',
    ])
    for (const subclass of clericSubclasses) {
      expect(subclass.chosenAtLevel).toBe(1)
    }
    const newDomains = clericSubclasses.filter((item) => item.id !== 'life-domain')
    for (const domain of newDomains) {
      expect(domain.bonusSpells?.map((entry) => entry.level)).toEqual([1, 3, 5])
    }
  })

  it('warlock has all 3 Otherworldly Patrons, each extending the spell pool instead of granting bonus spells', () => {
    const warlockSubclasses = SUBCLASSES.filter((item) => item.classId === 'warlock')
    expect(warlockSubclasses.map((item) => item.id).sort()).toEqual([
      'the-archfey',
      'the-fiend',
      'the-great-old-one',
    ])
    const newPatrons = warlockSubclasses.filter((item) => item.id !== 'the-fiend')
    for (const patron of newPatrons) {
      expect(patron.spellPoolExtension?.length).toBeGreaterThan(0)
      expect(patron.bonusSpells).toBeUndefined()
    }
  })

  it('paladin has all 3 Sacred Oaths, each chosen at level 3 with oath spells at 3/5', () => {
    const paladinSubclasses = SUBCLASSES.filter((item) => item.classId === 'paladin')
    expect(paladinSubclasses.map((item) => item.id).sort()).toEqual([
      'oath-of-devotion',
      'oath-of-the-ancients',
      'oath-of-vengeance',
    ])
    for (const oath of paladinSubclasses) {
      expect(oath.chosenAtLevel).toBe(3)
      expect(oath.bonusSpells?.map((entry) => entry.level)).toEqual([3, 5])
    }
  })

  it('fighter Eldritch Knight and rogue Arcane Trickster each graft third-caster spellcasting', () => {
    const eldritchKnight = SUBCLASSES.find((item) => item.id === 'eldritch-knight')
    const arcaneTrickster = SUBCLASSES.find((item) => item.id === 'arcane-trickster')
    expect(eldritchKnight?.classId).toBe('fighter')
    expect(arcaneTrickster?.classId).toBe('rogue')
    for (const subclass of [eldritchKnight, arcaneTrickster]) {
      expect(subclass?.spellcasting?.ability).toBe('INT')
      expect(subclass?.spellcasting?.casterType).toBe('third')
      expect(subclass?.spellcasting?.spells.pool.length).toBeGreaterThan(0)
    }
  })

  it('every third-caster cantrip/spell pool is large enough to actually satisfy its own count at every level 1~5 (TASK-043 regression)', () => {
    for (const subclass of SUBCLASSES) {
      if (!subclass.spellcasting) continue
      for (let level = 1; level <= 5; level++) {
        const maxSpellLevel = maxSpellLevelAvailable(subclass.spellcasting.casterType, level)
        if (maxSpellLevel <= 0) continue
        if (subclass.spellcasting.cantrips) {
          const needed = resolveSpellCount(subclass.spellcasting.cantrips.count, level, 0)
          expect(subclass.spellcasting.cantrips.pool.length).toBeGreaterThanOrEqual(needed)
        }
        const spellsNeeded = resolveSpellCount(subclass.spellcasting.spells.count, level, 0)
        const availableSpells = subclass.spellcasting.spells.pool.filter(
          (id) => SPELL_BY_ID[id].level <= maxSpellLevel,
        ).length
        expect(availableSpells).toBeGreaterThanOrEqual(spellsNeeded)
      }
    }
  })

  it('covers 40 subclasses in total after TASK-038 + TASK-039 + TASK-040', () => {
    expect(SUBCLASSES).toHaveLength(40)
    const ids = SUBCLASSES.map((item) => item.id)
    expect(new Set(ids).size).toBe(40)
  })

  it("a Patron's spell pool extension widens the warlock's own pool rather than granting bonus spells", () => {
    const theArchfey = SUBCLASSES.find((item) => item.id === 'the-archfey')
    const profile = resolveCasterProfile(warlock, theArchfey)
    for (const spellId of theArchfey?.spellPoolExtension ?? []) {
      expect(profile?.spells.pool).toContain(spellId)
    }
    // the base pool (not just the extension) is still present
    expect(profile?.spells.pool).toContain('hellish-rebuke')
  })
})

describe('PHASE-02/PHASE-04 spellcasting flag (REQ-009/REQ-017)', () => {
  it('only classes with a Spellcasting/Pact Magic feature at some level 1~5 carry a spellcastingAbility', () => {
    const casters = [bard, cleric, druid, sorcerer, warlock, wizard, paladin, ranger]
    const nonCasters = [barbarian, fighter, monk, rogue]

    for (const item of casters) {
      expect(item.spellcastingAbility).toBeDefined()
    }
    for (const item of nonCasters) {
      expect(item.spellcastingAbility).toBeUndefined()
    }
  })

  it('paladin and ranger carry a spellcastingAbility (PHASE-04 opens their level-2+ Spellcasting feature), but no actual spell access below character level 2 — see maxSpellLevelAvailable', () => {
    expect(paladin.spellcastingAbility).toBe('CHA')
    expect(ranger.spellcastingAbility).toBe('WIS')
    expect(maxSpellLevelAvailable(paladin.spellcasterType, 1)).toBe(0)
    expect(maxSpellLevelAvailable(ranger.spellcasterType, 1)).toBe(0)
  })

  it('each caster uses the SRD 5.1 spellcasting ability for its class', () => {
    expect(bard.spellcastingAbility).toBe('CHA')
    expect(cleric.spellcastingAbility).toBe('WIS')
    expect(druid.spellcastingAbility).toBe('WIS')
    expect(sorcerer.spellcastingAbility).toBe('CHA')
    expect(warlock.spellcastingAbility).toBe('CHA')
    expect(wizard.spellcastingAbility).toBe('INT')
  })
})

describe('first acceptance sample data (human bard noble, level 1)', () => {
  it('human grants +1 to all six ability scores', () => {
    const total = Object.values(human.abilityScoreIncrease).reduce((sum, n) => sum + n, 0)
    expect(total).toBe(6)
  })

  it('bard has a d8 hit die and chooses 3 skills', () => {
    expect(bard.hitDie).toBe(8)
    expect(bard.skillChoices.count).toBe(3)
  })

  it('noble grants History and Persuasion proficiency', () => {
    expect(noble.skillProficiencies).toEqual(['History', 'Persuasion'])
  })
})

describe('PHASE-03/PHASE-04 spell selection data (REQ-013/REQ-017)', () => {
  const sixOriginalCasters = [bard, cleric, druid, sorcerer, warlock, wizard]
  const halfCasters = [paladin, ranger]

  it('every original caster has a spellSelection with non-empty cantrip and spells pools, every id resolving to a real spell', () => {
    for (const item of sixOriginalCasters) {
      expect(item.spellSelection).toBeDefined()
      const { cantrips, spells } = item.spellSelection!
      expect(cantrips!.pool.length).toBeGreaterThan(0)
      expect(spells.pool.length).toBeGreaterThan(0)
      for (const id of [...cantrips!.pool, ...spells.pool]) {
        expect(SPELL_BY_ID[id]).toBeDefined()
      }
    }
  })

  it('cantrip pool sizes match the SRD 5.1 per-class counts (unchanged by PHASE-04)', () => {
    expect(bard.spellSelection!.cantrips!.pool).toHaveLength(9)
    expect(cleric.spellSelection!.cantrips!.pool).toHaveLength(7)
    expect(druid.spellSelection!.cantrips!.pool).toHaveLength(7)
    expect(sorcerer.spellSelection!.cantrips!.pool).toHaveLength(14)
    expect(warlock.spellSelection!.cantrips!.pool).toHaveLength(7)
    expect(wizard.spellSelection!.cantrips!.pool).toHaveLength(14)
  })

  it('combined 1st~3rd-level spells pool sizes match the deduplicated per-class totals (REQ-017)', () => {
    expect(bard.spellSelection!.spells.pool).toHaveLength(54) // 20 + 19 + 15
    expect(cleric.spellSelection!.spells.pool).toHaveLength(51) // 15 + 17 + 19
    expect(druid.spellSelection!.spells.pool).toHaveLength(45) // 16 + 17 + 12
    expect(sorcerer.spellSelection!.spells.pool).toHaveLength(58) // 17 + 21 + 20
    expect(warlock.spellSelection!.spells.pool).toHaveLength(28) // 7 + 10 + 11
    expect(wizard.spellSelection!.spells.pool).toHaveLength(86) // 27 + 31 + 28
  })

  it('cantrips known use a fixed count with a +1 bonus at level 4', () => {
    expect(resolveSpellCount(bard.spellSelection!.cantrips!.count, 1, 0)).toBe(2)
    expect(resolveSpellCount(bard.spellSelection!.cantrips!.count, 4, 0)).toBe(3)
    expect(resolveSpellCount(sorcerer.spellSelection!.cantrips!.count, 1, 0)).toBe(4)
    expect(resolveSpellCount(sorcerer.spellSelection!.cantrips!.count, 4, 0)).toBe(5)
    expect(resolveSpellCount(warlock.spellSelection!.cantrips!.count, 1, 0)).toBe(2)
    expect(resolveSpellCount(warlock.spellSelection!.cantrips!.count, 4, 0)).toBe(3)
    expect(resolveSpellCount(wizard.spellSelection!.cantrips!.count, 1, 0)).toBe(3)
    expect(resolveSpellCount(wizard.spellSelection!.cantrips!.count, 4, 0)).toBe(4)
  })

  it('known-casters (bard/sorcerer/warlock) use the SRD "Spells Known" table by level, ignoring ability modifier', () => {
    expect(resolveSpellCount(bard.spellSelection!.spells.count, 1, 5)).toBe(4)
    expect(resolveSpellCount(bard.spellSelection!.spells.count, 5, 5)).toBe(8)
    expect(resolveSpellCount(sorcerer.spellSelection!.spells.count, 3, 5)).toBe(4)
    expect(resolveSpellCount(warlock.spellSelection!.spells.count, 3, 5)).toBe(4)
  })

  it('prepared-casters and the spellbook class (cleric/druid/wizard) prepare (character level + ability modifier), minimum 1', () => {
    for (const item of [cleric, druid, wizard]) {
      const rule = item.spellSelection!.spells.count
      expect(rule.kind).toBe('levelPlusAbilityModifier')
      expect(resolveSpellCount(rule, 1, -1)).toBe(1) // clamped to a minimum of 1
      expect(resolveSpellCount(rule, 1, 3)).toBe(4) // level 1 + modifier 3
      expect(resolveSpellCount(rule, 5, 3)).toBe(8) // level 5 + modifier 3
    }
  })

  it('paladin and ranger have a spellSelection with no cantrips (half-casters get none)', () => {
    for (const item of halfCasters) {
      expect(item.spellSelection).toBeDefined()
      expect(item.spellSelection!.cantrips).toBeUndefined()
      expect(item.spellSelection!.spells.pool.length).toBeGreaterThan(0)
      for (const id of item.spellSelection!.spells.pool) {
        expect(SPELL_BY_ID[id]).toBeDefined()
      }
    }
  })

  it('paladin prepares (floor(level / 2) + CHA modifier), minimum 1 — distinct from the full-caster formula', () => {
    const rule = paladin.spellSelection!.spells.count
    expect(rule.kind).toBe('halfLevelPlusAbilityModifier')
    expect(resolveSpellCount(rule, 2, -1)).toBe(1) // floor(2/2)=1, 1-1=0, clamped to 1
    expect(resolveSpellCount(rule, 5, 2)).toBe(4) // floor(5/2)=2, 2+2=4
  })

  it('ranger known spells follow the SRD table by level, starting at 0 before level 2', () => {
    const rule = ranger.spellSelection!.spells.count
    expect(resolveSpellCount(rule, 1, 5)).toBe(0)
    expect(resolveSpellCount(rule, 2, 5)).toBe(2)
    expect(resolveSpellCount(rule, 5, 5)).toBe(4)
  })

  it('all full casters (and Warlock) use the same full-caster max-spell-level curve, half-casters a different one', () => {
    for (const level of [1, 2, 3, 4, 5]) {
      expect(maxSpellLevelAvailable(bard.spellcasterType, level)).toBe(
        maxSpellLevelAvailable(warlock.spellcasterType, level),
      )
    }
    expect(maxSpellLevelAvailable('full', 1)).toBe(1)
    expect(maxSpellLevelAvailable('full', 3)).toBe(2)
    expect(maxSpellLevelAvailable('full', 5)).toBe(3)
    expect(maxSpellLevelAvailable('half', 1)).toBe(0)
    expect(maxSpellLevelAvailable('half', 2)).toBe(1)
    expect(maxSpellLevelAvailable('half', 5)).toBe(2)
  })
})

describe('PHASE-05 background data (REQ-019)', () => {
  const allBackgrounds = [
    acolyte,
    charlatan,
    criminal,
    entertainer,
    folkHero,
    guildArtisan,
    hermit,
    noble,
    outlander,
    sage,
    sailor,
    soldier,
    urchin,
  ]

  it('covers all 13 2014 PHB standard backgrounds with a unique id', () => {
    const ids = allBackgrounds.map((item) => item.id)
    expect(ids).toHaveLength(13)
    expect(new Set(ids).size).toBe(13)
  })

  it('only Acolyte is tagged SRD 5.1 CC-BY-4.0; the other 12 are Fan Content Policy', () => {
    expect(acolyte.license).toBe('CC-BY-4.0')
    const others = allBackgrounds.filter((item) => item.id !== 'acolyte')
    for (const item of others) {
      expect(item.license).toBe('FAN-CONTENT-POLICY')
    }
  })

  it('every background has non-empty skill proficiencies, equipment and a feature', () => {
    for (const item of allBackgrounds) {
      expect(item.skillProficiencies).toHaveLength(2)
      expect(item.equipment.length).toBeGreaterThan(0)
      expect(item.feature.name.length).toBeGreaterThan(0)
      expect(item.feature.description.length).toBeGreaterThan(0)
    }
  })

  it('matches the 2014 PHB skill proficiency table for each new background', () => {
    expect(charlatan.skillProficiencies).toEqual(['Deception', 'Sleight of Hand'])
    expect(criminal.skillProficiencies).toEqual(['Deception', 'Stealth'])
    expect(entertainer.skillProficiencies).toEqual(['Acrobatics', 'Performance'])
    expect(folkHero.skillProficiencies).toEqual(['Animal Handling', 'Survival'])
    expect(guildArtisan.skillProficiencies).toEqual(['Insight', 'Persuasion'])
    expect(hermit.skillProficiencies).toEqual(['Medicine', 'Religion'])
    expect(outlander.skillProficiencies).toEqual(['Athletics', 'Survival'])
    expect(sage.skillProficiencies).toEqual(['Arcana', 'History'])
    expect(sailor.skillProficiencies).toEqual(['Athletics', 'Perception'])
    expect(soldier.skillProficiencies).toEqual(['Athletics', 'Intimidation'])
    expect(urchin.skillProficiencies).toEqual(['Sleight of Hand', 'Stealth'])
  })
})

describe('TASK-044 armor data (REQ-023)', () => {
  it('covers all 12 SRD 5.1 light/medium/heavy armor with a unique id, tagged CC-BY-4.0', () => {
    const ids = ARMORS.map((item) => item.id)
    expect(ids).toHaveLength(12)
    expect(new Set(ids).size).toBe(12)
    for (const armor of ARMORS) {
      expect(armor.license).toBe('CC-BY-4.0')
      expect(armor.baseAC).toBeGreaterThan(0)
    }
  })

  it('light armor has no DEX cap, medium armor caps at +2, heavy armor ignores DEX entirely', () => {
    const byCategory = (category: 'light' | 'medium' | 'heavy') =>
      ARMORS.filter((item) => item.category === category)

    for (const armor of byCategory('light')) {
      expect(armor.dexModifierCap).toBeUndefined()
    }
    for (const armor of byCategory('medium')) {
      expect(armor.dexModifierCap).toBe(2)
    }
    for (const armor of byCategory('heavy')) {
      expect(armor.dexModifierCap).toBeNull()
    }
  })

  it('matches the SRD 5.1 armor table AC values', () => {
    const acById = Object.fromEntries(ARMORS.map((item) => [item.id, item.baseAC]))
    expect(acById).toEqual({
      padded: 11,
      leather: 11,
      'studded-leather': 12,
      hide: 12,
      'chain-shirt': 13,
      'scale-mail': 14,
      breastplate: 14,
      'half-plate': 15,
      'ring-mail': 14,
      'chain-mail': 16,
      splint: 17,
      plate: 18,
    })
  })

  it("resolves a class's armor/shield proficiency from its free-text armorProficiencies", () => {
    expect(armorCategoriesForClass(fighter)).toEqual({
      light: true,
      medium: true,
      heavy: true,
      shield: true,
    })
    expect(armorCategoriesForClass(cleric)).toEqual({
      light: true,
      medium: true,
      heavy: false,
      shield: true,
    })
    expect(armorCategoriesForClass(bard)).toEqual({
      light: true,
      medium: false,
      heavy: false,
      shield: false,
    })
    expect(armorCategoriesForClass(wizard)).toEqual({
      light: false,
      medium: false,
      heavy: false,
      shield: false,
    })
  })

  it('filters the armor list down to what a class can wear, matching its proficiency', () => {
    expect(armorsForClass(wizard)).toHaveLength(0)
    expect(armorsForClass(bard).every((armor) => armor.category === 'light')).toBe(true)
    expect(armorsForClass(fighter)).toHaveLength(12) // all armor
    const clericArmors = armorsForClass(cleric)
    expect(clericArmors.some((armor) => armor.category === 'heavy')).toBe(false)
    expect(clericArmors.some((armor) => armor.category === 'medium')).toBe(true)
  })
})
