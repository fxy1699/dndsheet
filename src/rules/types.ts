/**
 * Type definitions for D&D rule data.
 *
 * Per ADR-0001 (docs/architecture/decisions/0001-dnd-rule-content-sourcing.md,
 * see its Amendment), rule data is organized by content type (ancestries/
 * classes/backgrounds), not by license. Every piece of data carries a
 * RuleSource (license + reference) instead, the same way 5etools tags each
 * entry with its source book rather than splitting files by license.
 */
export type RuleLicense = 'CC-BY-4.0' | 'FAN-CONTENT-POLICY'

export interface RuleSource {
  license: RuleLicense
  /** e.g. "SRD 5.1" or "2014 Player's Handbook (used under the Fan Content Policy)" */
  reference: string
}

export type AbilityKey = 'STR' | 'DEX' | 'CON' | 'INT' | 'WIS' | 'CHA'

export interface Ancestry extends RuleSource {
  id: string
  name: string
  abilityScoreIncrease: Partial<Record<AbilityKey, number>>
  speed: number
  size: 'Small' | 'Medium'
  traits: string[]
  languages: string[]
  /**
   * A choice-type ability bonus (REQ-025, closes `BUG-001`): the player
   * picks `count` distinct abilities (other than any in `excludeKeys`, e.g.
   * Half-Elf's guaranteed +2 CHA) to each receive `amount`. This is a
   * generic field, not hardcoded to Half-Elf — any future ancestry with the
   * same shape of choice can reuse it instead of growing a new case.
   */
  choiceAbilityBonus?: { count: number; amount: number; excludeKeys?: AbilityKey[] }
  /**
   * A choice-type skill proficiency (REQ-025, closes `BUG-001`): the player
   * picks `count` skills from `options`. Reuses the same `SkillChoice`
   * shape as a class's skill choice, but `options` is typically every
   * skill (e.g. Half-Elf's Skill Versatility) rather than a narrow
   * class-specific list.
   */
  skillChoice?: SkillChoice
}

export interface SkillChoice {
  count: number
  options: string[]
}

/**
 * How many spells a class knows/prepares, and which spell ids it can pick
 * from (REQ-013/REQ-017). SRD 5.1 doesn't split "spells known/prepared"
 * by spell level — a 5th-level bard's 8 known spells can be any mix of 1st
 * through 3rd level, not a fixed number per tier — so `pool` spans every
 * spell level the class can reach within this Phase's 1~5 character level
 * range, and the UI filters it down to spells at or below the character's
 * current max spell level (see `maxSpellLevelAvailable`) before offering it.
 */
export interface SpellPoolRule {
  pool: string[]
  count: SpellCountRule
}

/**
 * Four shapes cover every class's known/prepared-spell math across the
 * 1~5 character level range (REQ-016's level input feeds all but `fixed`):
 * - `fixed`: a flat number, used for cantrips known; `levelFourBonus` adds
 *   itself once level reaches 4 (every casting class gains +1 cantrip then).
 * - `knownByLevel`: known-casters (Bard/Sorcerer/Warlock/Ranger) use a fixed
 *   SRD table per level rather than a formula — `byLevel[level - 1]`.
 * - `levelPlusAbilityModifier`: prepared-casters and the spellbook class
 *   (Cleric/Druid/Wizard) prepare (character level + ability modifier,
 *   minimum 1); this generalizes PHASE-03's level-1-only formula.
 * - `halfLevelPlusAbilityModifier`: the half-caster formula (Paladin: floor
 *   (level / 2) + ability modifier, minimum 1) — distinct from the full
 *   formula above, confirmed directly from the SRD text.
 */
export type SpellCountRule =
  | { kind: 'fixed'; base: number; levelFourBonus?: number }
  | { kind: 'knownByLevel'; byLevel: number[] }
  | { kind: 'levelPlusAbilityModifier' }
  | { kind: 'halfLevelPlusAbilityModifier' }

export interface CharacterClass extends RuleSource {
  id: string
  name: string
  hitDie: number
  primaryAbility: AbilityKey[]
  savingThrowProficiencies: AbilityKey[]
  armorProficiencies: string[]
  weaponProficiencies: string[]
  skillChoices: SkillChoice
  /** e.g. Bard's "three musical instruments of your choice" */
  toolChoices?: SkillChoice
  level1Features: string[]
  /**
   * Core-class (non-subclass) features unlocked at 2~5 (REQ-018), shown
   * alongside `level1Features` once the character reaches that level.
   * Subclass features live in `Subclass.featuresByLevel` instead (REQ-021),
   * resolved through a separate player choice rather than baked in here.
   * Ability Score Improvement isn't listed here either; it has its own
   * dedicated UI (REQ-016) instead of a text mention.
   */
  higherLevelFeatures?: { level: number; features: string[] }[]
  /**
   * An automatic (no player choice), numeric class feature that adds to
   * speed from a given level on — e.g. Monk's Unarmored Movement, Barbarian's
   * Fast Movement (REQ-018). Feeds `calculateSpeed`'s basis directly instead
   * of only appearing as text.
   */
  speedBonus?: { fromLevel: number; amount: number; sourceKey: string }
  /**
   * Bard's Jack of All Trades (REQ-018): from level 2, adds half the
   * proficiency bonus (rounded down) to ability checks that aren't already
   * proficient. Feeds `calculateSkillCheck`'s basis for non-proficient
   * skills directly instead of only appearing as text.
   */
  jackOfAllTrades?: { fromLevel: number }
  /**
   * Expertise (REQ-026, closes `BUG-003`): from a given level, the player
   * picks `count` skills they're already proficient in to double their
   * proficiency bonus. Feeds `calculateSkillCheck`'s basis directly instead
   * of only appearing as text.
   */
  expertise?: { fromLevel: number; count: number }
  /**
   * Metamagic (REQ-027, closes `BUG-004`): from a given level, the player
   * picks `count` options from `options`. Purely descriptive — none of
   * these options change any value this project currently tracks (no
   * spell-slot cost or cast-time effect modifiers are modeled at all), so
   * the chosen names are shown as plain text rather than fed into any
   * calculation.
   */
  metamagic?: { fromLevel: number; count: number; options: string[] }
  /**
   * Unarmored Defense (REQ-028): when the character has no armor selected
   * (`CharacterDraft.armorId` is empty), AC uses this ability's modifier
   * alongside DEX's instead of the generic "10 + DEX" default (Monk: WIS,
   * Barbarian: CON, who also keeps this while using a shield). Ignored
   * entirely once any armor is selected — `calculateArmorClass` then uses
   * that armor's own formula instead.
   */
  unarmoredDefenseAbility?: AbilityKey
  /**
   * The ability used for spell save DC and spell attack bonus (REQ-009).
   * Undefined for non-spellcasting classes. PHASE-02 only derives this flag
   * and its two numeric values — no spell slots or spell list management.
   */
  spellcastingAbility?: AbilityKey
  /**
   * `full` casters (and Warlock, whose Pact Magic slot structure differs but
   * happens to share the same max-spell-level-by-character-level curve
   * within levels 1~5) reach 2nd level at character level 3 and 3rd level at
   * 5; `half` casters (Paladin/Ranger) reach 1st level at character level 2
   * and 2nd level at 5. Drives `maxSpellLevelAvailable`. Undefined for
   * non-spellcasting classes.
   */
  spellcasterType?: 'full' | 'half'
  /**
   * Which spells this class can pick, and how many (REQ-013/REQ-017).
   * Undefined for non-spellcasting classes.
   */
  spellSelection?: {
    /** Undefined for Paladin/Ranger (half-casters get no cantrips). */
    cantrips?: SpellPoolRule
    spells: SpellPoolRule
  }
}

export type SpellSchool =
  | 'Abjuration'
  | 'Conjuration'
  | 'Divination'
  | 'Enchantment'
  | 'Evocation'
  | 'Illusion'
  | 'Necromancy'
  | 'Transmutation'

/**
 * A single spell. PHASE-03 modeled cantrips (0) and 1st-level (1) spells;
 * PHASE-04 (REQ-017) extends this to 2nd- and 3rd-level spells to match the
 * 2~5 character level range it opens up (REQ-015). Levels above 3 aren't
 * reachable within that range, so there's no field for them yet.
 */
export interface Spell extends RuleSource {
  id: string
  name: string
  level: 0 | 1 | 2 | 3
  /**
   * Ids into CLASS_BY_ID for every class whose own (non-subclass) spell list
   * includes this spell (closes `BUG-002`): the source of truth for "which
   * classes can pick this spell" now lives here, on the spell, instead of
   * being hand-copied into every eligible class's `spellSelection.pool`
   * array. `spellsForClass()` (`src/rules/spells/index.ts`) derives each
   * class's pool by filtering on this field. Subclass-only grants
   * (`Subclass.bonusSpells`/`spellPoolExtension`, and third-caster
   * subclasses' own filtered pools) are a separate, narrower concern and
   * aren't represented here.
   */
  classes: string[]
  school: SpellSchool
  castingTime: string
  range: string
  components: string
  duration: string
  description: string
}

/**
 * A player-selectable subclass (REQ-021/REQ-022): Cleric/Sorcerer/Warlock
 * choose theirs at level 1 (the SRD 5.1 subclass already baked into those
 * three classes before this Phase); the other 9 classes choose at level 2
 * or 3. `featuresByLevel` only lists features unlocked at or below level 5
 * (REQ-015's level cap) — a subclass's 6th-level-and-up features aren't
 * collected at all, not even as unused data.
 */
export interface Subclass extends RuleSource {
  id: string
  name: string
  /** Id into CLASS_BY_ID. */
  classId: string
  /** The character level at which this class's subclass choice is made. */
  chosenAtLevel: number
  featuresByLevel: { level: number; features: string[] }[]
  /**
   * An automatic (no player choice), numeric subclass feature that adds to
   * hit point maximum every level from the level it's chosen on (REQ-022) —
   * e.g. Draconic Bloodline's Draconic Resilience ("+1 per level in this
   * class"). Feeds `calculateHitPoints`'s basis directly instead of only
   * appearing as text, the same way `CharacterClass.speedBonus` does for
   * speed (REQ-018).
   */
  hitPointBonusPerLevel?: { amount: number; sourceKey: string }
  /**
   * Always-prepared bonus spells this subclass grants on top of the class's
   * normal spell selection (REQ-022): Cleric Domain spells, Warlock Patron
   * spells, Paladin Oath spells. Not chosen by the player — fixed per
   * subclass and level, shown alongside the chosen spells rather than
   * counted against `spellSelection`'s count. Undefined for subclasses that
   * don't grant any (most of them).
   */
  bonusSpells?: { level: number; spellIds: string[] }[]
  /**
   * Extra spell ids added to the class's own spell pool (REQ-022): Warlock's
   * Otherworldly Patron "expanded spell list" just widens which spells can
   * be chosen as known spells — unlike `bonusSpells`, these aren't
   * automatically known/prepared for free, so they merge into
   * `spellSelection.spells.pool` instead of being added on top of it.
   */
  spellPoolExtension?: string[]
  /**
   * Grafts real spellcasting onto a class that otherwise has none (Fighter's
   * Eldritch Knight, Rogue's Arcane Trickster): same shape as
   * `CharacterClass`'s own spellcasting fields, scoped to the subclass.
   * `'third'` is the Eldritch Knight/Arcane Trickster caster progression —
   * within this Phase's level 1~5 range it only ever reaches 1st-level
   * spells (2nd level needs character level 7, out of range), unlike
   * `'full'`/`'half'`. Undefined for every subclass that doesn't grant
   * spellcasting at all.
   */
  spellcasting?: {
    ability: AbilityKey
    casterType: 'third'
    cantrips?: SpellPoolRule
    spells: SpellPoolRule
  }
}

/**
 * A wearable armor (REQ-023/REQ-024), SRD 5.1's light/medium/heavy armor
 * table. `dexModifierCap` controls how a Dexterity modifier contributes to
 * AC (`calculateArmorClass`): `undefined` adds it in full (light armor);
 * a number caps a *positive* modifier at that maximum while still
 * subtracting a negative one in full (medium armor, capped at +2); `null`
 * means it never applies at all, not even to subtract a negative modifier
 * (heavy armor — distinct from a cap of 0, which would still subtract).
 * Shields aren't modeled as Armor: they're a separate, stackable +2 AC
 * bonus that doesn't touch Dexterity at all (see `SHIELD_AC_BONUS`).
 */
export interface Armor extends RuleSource {
  id: string
  name: string
  category: 'light' | 'medium' | 'heavy'
  baseAC: number
  dexModifierCap?: number | null
}

export interface Background extends RuleSource {
  id: string
  name: string
  skillProficiencies: string[]
  toolProficiencies: string[]
  languageCount: number
  equipment: string[]
  feature: {
    name: string
    description: string
  }
}
