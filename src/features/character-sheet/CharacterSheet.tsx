import { useTranslation } from 'react-i18next'
import { abilityModifier, calculateAbilityScore } from '../../calculator'
import { translateTrait } from '../../i18n/translateTrait'
import {
  ANCESTRIES,
  ANCESTRY_BY_ID,
  BACKGROUNDS,
  BACKGROUND_BY_ID,
  CLASSES,
  CLASS_BY_ID,
  SUBCLASS_BY_ID,
  armorCategoriesForClass,
  armorsForClass,
  bard,
  human,
  noble,
  subclassesForClass,
} from '../../rules'
import { resolveCasterProfile } from '../../rules/casterProfile'
import { SKILL_ABILITY } from '../../rules/skills'
import { SPELL_BY_ID, maxSpellLevelAvailable, resolveSpellCount } from '../../rules/spells'
import type { AbilityKey } from '../../rules/types'
import { SpellDrawer } from '../character-creation/SpellDrawer'
import {
  ABILITY_KEYS,
  ALIGNMENTS,
  LEVELS,
  asiBonusFor,
  type CharacterDraft,
} from '../character-creation/types'
import { validateDraft } from '../character-creation/validation'
import { CalculatedValueDisplay } from '../character-review/CalculatedValueDisplay'
import { deriveCharacterSheet } from '../character-review/deriveCharacterSheet'
import formStyles from './CharacterSheet.form.module.css'
import reviewStyles from './CharacterSheet.sheet.module.css'

interface CharacterSheetProps {
  value: CharacterDraft
  onChange: (next: CharacterDraft) => void
}

// REQ-030 (PHASE-10, TASK-060): this component is the basic merge of the
// former CharacterCreationForm (input controls) and CharacterReview
// (calculated results) into a single page — the page itself is now the
// final character sheet, with no separate "go review" step. TASK-061 will
// move each calculated value to sit directly next to its input control;
// this first pass keeps the two sections stacked (controls, then results)
// to establish the single-page architecture without redesigning the layout
// yet.
async function printWhenFontsReady(): Promise<void> {
  // Printing before the web font (Noto Sans SC, see index.html) finishes
  // loading can reproduce the same missing-Chinese-glyph failure the web
  // font was meant to avoid (REQ-005).
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready
    } catch {
      // Fall through and print anyway rather than blocking delivery.
    }
  }
  window.print()
}

export function CharacterSheet({ value, onChange }: CharacterSheetProps) {
  const { t } = useTranslation()
  const selectedAncestry = ANCESTRY_BY_ID[value.ancestryId] ?? human
  const selectedClass = CLASS_BY_ID[value.classId] ?? bard
  const selectedBackground = BACKGROUND_BY_ID[value.backgroundId] ?? noble
  const chosenSkillOptions = selectedClass.skillChoices.options.filter(
    (skill) => !selectedBackground.skillProficiencies.includes(skill),
  )
  // REQ-025 (closes BUG-001): the ancestry's own choice-type skill pool
  // (e.g. Half-Elf's Skill Versatility), excluding skills already granted
  // by the background or the class's own skill choice — same "don't offer
  // a skill the player already has" rule as `chosenSkillOptions` above.
  const ancestrySkillOptions = (selectedAncestry.skillChoice?.options ?? []).filter(
    (skill) =>
      !selectedBackground.skillProficiencies.includes(skill) && !value.chosenSkills.includes(skill),
  )
  // REQ-021: only subclasses whose chosen-at level has already been reached
  // are offered — a class whose subclass is picked at level 3 shows nothing
  // here until the character is at least level 3.
  const availableSubclasses = subclassesForClass(value.classId).filter(
    (subclass) => value.level >= subclass.chosenAtLevel,
  )
  const selectedSubclass = SUBCLASS_BY_ID[value.subclassId]
  // REQ-022: a subclass that grafts on its own spellcasting (Eldritch
  // Knight, Arcane Trickster) takes over from the class's own fields, which
  // are otherwise undefined for Fighter/Rogue.
  const casterProfile = resolveCasterProfile(selectedClass, selectedSubclass)
  // REQ-023: only armor the current class is proficient with is offered;
  // "no armor" is always valid regardless of proficiency.
  const availableArmors = armorsForClass(selectedClass)
  const canUseShield = armorCategoriesForClass(selectedClass).shield
  // REQ-026 (closes BUG-003): Expertise picks come from the character's
  // currently-proficient skills (background + class choice + ancestry
  // choice), not a fixed list — same "compute the option domain from
  // current draft state" approach as `ancestrySkillOptions` above.
  const currentProficientSkills = new Set([
    ...selectedBackground.skillProficiencies,
    ...value.chosenSkills,
    ...(selectedAncestry.skillChoice ? value.chosenAncestrySkills : []),
  ])
  const hasExpertiseAvailable =
    selectedClass.expertise && value.level >= selectedClass.expertise.fromLevel
  // REQ-027 (closes BUG-004): Metamagic's options are a fixed list from the
  // class data, not derived from current draft state like Expertise's.
  const hasMetamagicAvailable =
    selectedClass.metamagic && value.level >= selectedClass.metamagic.fromLevel
  const validation = validateDraft(value)

  // REQ-013/REQ-016: the spellcasting ability modifier (including any level-4
  // ASI points on it) drives the "N" in prepared-caster/spellbook classes'
  // "choose N spells" count (see resolveSpellCount). Falls back to +0 while
  // that ability score is still missing/invalid, rather than showing
  // "选择 NaN 个法术" until the player fills it in.
  const spellAbilityScore = casterProfile ? value.baseAbilityScores[casterProfile.ability] : 0
  const spellAbilityModifier =
    casterProfile && !Number.isNaN(spellAbilityScore)
      ? abilityModifier(
          calculateAbilityScore(
            casterProfile.ability,
            spellAbilityScore,
            selectedAncestry,
            asiBonusFor(value.abilityScoreImprovement, casterProfile.ability),
          ).total,
        )
      : 0

  // REQ-017/REQ-022: the highest spell level currently available gates both
  // which spells from the pool (levels 1~3) can be picked and whether a
  // half-/third-caster has any spell access yet at all.
  const maxSpellLevel = maxSpellLevelAvailable(casterProfile?.casterType, value.level)

  // REQ-026 (closes BUG-003): re-derives which Expertise picks are still
  // valid for a hypothetical next draft state — still within the class's
  // level threshold, and still an actually-proficient skill. Called from
  // every setter that can change the proficient-skill domain or Expertise's
  // own availability, so a stale pick never lingers invisibly (it would
  // otherwise disappear from the rendered options but keep consuming a
  // "slot" in `chosenExpertiseSkills.length`).
  function pruneExpertiseSkills(next: CharacterDraft): string[] {
    const nextClass = CLASS_BY_ID[next.classId] ?? bard
    const nextAncestry = ANCESTRY_BY_ID[next.ancestryId] ?? human
    const nextBackground = BACKGROUND_BY_ID[next.backgroundId] ?? noble
    if (!nextClass.expertise || next.level < nextClass.expertise.fromLevel) {
      return []
    }
    const proficient = new Set([
      ...nextBackground.skillProficiencies,
      ...next.chosenSkills,
      ...(nextAncestry.skillChoice ? next.chosenAncestrySkills : []),
    ])
    return next.chosenExpertiseSkills.filter((skill) => proficient.has(skill))
  }

  function toggleExpertiseSkill(skill: string) {
    const isChosen = value.chosenExpertiseSkills.includes(skill)
    const count = selectedClass.expertise?.count ?? 0
    if (isChosen) {
      onChange({
        ...value,
        chosenExpertiseSkills: value.chosenExpertiseSkills.filter((s) => s !== skill),
      })
      return
    }
    if (value.chosenExpertiseSkills.length >= count) {
      return
    }
    onChange({ ...value, chosenExpertiseSkills: [...value.chosenExpertiseSkills, skill] })
  }

  function toggleMetamagicOption(option: string) {
    const isChosen = value.chosenMetamagicOptions.includes(option)
    const count = selectedClass.metamagic?.count ?? 0
    if (isChosen) {
      onChange({
        ...value,
        chosenMetamagicOptions: value.chosenMetamagicOptions.filter((o) => o !== option),
      })
      return
    }
    if (value.chosenMetamagicOptions.length >= count) {
      return
    }
    onChange({ ...value, chosenMetamagicOptions: [...value.chosenMetamagicOptions, option] })
  }

  function setAbilityScore(key: (typeof ABILITY_KEYS)[number], rawValue: string) {
    // An empty field is a missing required value (NaN), not 0 — clearing the
    // input must not silently turn into a valid-looking score.
    const score = rawValue === '' ? NaN : Number(rawValue)
    onChange({
      ...value,
      baseAbilityScores: { ...value.baseAbilityScores, [key]: score },
    })
  }

  function setAncestry(ancestryId: string) {
    // REQ-025: a different ancestry's choice-type bonus (if any) has a
    // different shape (or none at all), so previous picks reset rather
    // than carrying over a now-invalid partial selection.
    onChange({ ...value, ancestryId, chosenAbilityBonuses: [], chosenAncestrySkills: [] })
  }

  function setAbilityBonusSlot(slotIndex: number, ability: AbilityKey | '') {
    const chosenAbilityBonuses = [...value.chosenAbilityBonuses]
    chosenAbilityBonuses[slotIndex] = ability === '' ? null : ability
    onChange({ ...value, chosenAbilityBonuses })
  }

  function toggleAncestrySkill(skill: string) {
    const isChosen = value.chosenAncestrySkills.includes(skill)
    const count = selectedAncestry.skillChoice?.count ?? 0
    if (isChosen) {
      const next = {
        ...value,
        chosenAncestrySkills: value.chosenAncestrySkills.filter((s) => s !== skill),
      }
      onChange({ ...next, chosenExpertiseSkills: pruneExpertiseSkills(next) })
      return
    }
    if (value.chosenAncestrySkills.length >= count) {
      return
    }
    onChange({ ...value, chosenAncestrySkills: [...value.chosenAncestrySkills, skill] })
  }

  function setLevel(rawLevel: string) {
    const level = Number(rawLevel)
    // Dropping below level 4 makes any chosen ASI points irrelevant, so they
    // reset rather than silently staying applied at a level that no longer
    // grants them.
    const abilityScoreImprovement = level >= 4 ? value.abilityScoreImprovement : [null, null]
    // REQ-021: dropping below the chosen subclass's chosen-at level makes
    // that pick no longer reachable (the character hasn't gotten there yet),
    // so it resets rather than keeping a selection that couldn't have been
    // made from scratch at the new level.
    const chosenSubclass = subclassesForClass(value.classId).find(
      (subclass) => subclass.id === value.subclassId,
    )
    const subclassId =
      chosenSubclass && level < chosenSubclass.chosenAtLevel ? '' : value.subclassId
    // REQ-017/REQ-022: dropping to a level with a lower max spell level can
    // leave previously chosen spells above that cap (e.g. a 3rd-level pick
    // made at level 5, then the level drops to 2), or a subclass-granted
    // caster (Eldritch Knight/Arcane Trickster) can lose its spellcasting
    // entirely if its subclass just got reset above — prune in either case
    // rather than keeping a selection the player could no longer have made
    // from scratch.
    const newCasterProfile = resolveCasterProfile(selectedClass, SUBCLASS_BY_ID[subclassId])
    const newMaxSpellLevel = maxSpellLevelAvailable(newCasterProfile?.casterType, level)
    const chosenSpells = value.chosenSpells.filter(
      (id) => (SPELL_BY_ID[id]?.level ?? 0) <= newMaxSpellLevel,
    )
    // REQ-027: dropping below `metamagic.fromLevel` makes a previous
    // Metamagic pick no longer reachable, same reasoning as the subclass
    // reset above.
    const chosenMetamagicOptions =
      selectedClass.metamagic && level < selectedClass.metamagic.fromLevel
        ? []
        : value.chosenMetamagicOptions
    const next = {
      ...value,
      level,
      abilityScoreImprovement,
      chosenSpells,
      subclassId,
      chosenMetamagicOptions,
    }
    onChange({ ...next, chosenExpertiseSkills: pruneExpertiseSkills(next) })
  }

  function setASISlot(slotIndex: number, ability: AbilityKey | '') {
    const abilityScoreImprovement = [...value.abilityScoreImprovement]
    abilityScoreImprovement[slotIndex] = ability === '' ? null : ability
    onChange({ ...value, abilityScoreImprovement })
  }

  function setCharacterClass(classId: string) {
    // The previous skill/spell/subclass/armor selections may no longer fit
    // the new class (different skillChoices/spellSelection/armor
    // proficiency, and subclasses are scoped to one class), so they reset
    // rather than carrying over a now-invalid partial selection.
    const next = {
      ...value,
      classId,
      subclassId: '',
      chosenSkills: [],
      chosenCantrips: [],
      chosenSpells: [],
      armorId: '',
      hasShield: false,
      chosenMetamagicOptions: [],
    }
    onChange({ ...next, chosenExpertiseSkills: pruneExpertiseSkills(next) })
  }

  function setArmor(armorId: string) {
    onChange({ ...value, armorId })
  }

  function setShield(hasShield: boolean) {
    onChange({ ...value, hasShield })
  }

  function setSubclass(subclassId: string) {
    // REQ-022: switching between subclasses of the same class can change
    // whether (and from which pool) spells are available at all — e.g. Rogue
    // Thief/Assassin grant none, but Arcane Trickster does — so previously
    // chosen cantrips/spells reset rather than carrying over a selection
    // that may no longer fit.
    onChange({ ...value, subclassId, chosenCantrips: [], chosenSpells: [] })
  }

  function setBackground(backgroundId: string) {
    // REQ-025: a skill already picked for the ancestry's own skill choice
    // might now be granted by the new background too — prune it rather
    // than keeping a now-redundant pick that would also disappear from the
    // ancestry skill list (which excludes background-granted skills).
    const newBackground = BACKGROUND_BY_ID[backgroundId] ?? noble
    const chosenAncestrySkills = value.chosenAncestrySkills.filter(
      (skill) => !newBackground.skillProficiencies.includes(skill),
    )
    const next = { ...value, backgroundId, chosenSkills: [], chosenAncestrySkills }
    onChange({ ...next, chosenExpertiseSkills: pruneExpertiseSkills(next) })
  }

  function toggleSkill(skill: string) {
    const isChosen = value.chosenSkills.includes(skill)
    if (isChosen) {
      const next = { ...value, chosenSkills: value.chosenSkills.filter((s) => s !== skill) }
      onChange({ ...next, chosenExpertiseSkills: pruneExpertiseSkills(next) })
      return
    }
    if (value.chosenSkills.length >= selectedClass.skillChoices.count) {
      return
    }
    onChange({ ...value, chosenSkills: [...value.chosenSkills, skill] })
  }

  const sheet = deriveCharacterSheet(value)
  const abilityKeys = Object.keys(sheet.abilityScores) as (keyof typeof sheet.abilityScores)[]
  const skillNames = Object.keys(SKILL_ABILITY)
  const overrides = value.overrides ?? {}

  function setOverride(fieldKey: string, next: number | undefined) {
    const nextOverrides = { ...overrides }
    if (next === undefined) {
      delete nextOverrides[fieldKey]
    } else {
      nextOverrides[fieldKey] = next
    }
    onChange({ ...value, overrides: nextOverrides })
  }

  return (
    <div>
      <form className={formStyles.form} aria-label={t('characterCreation.title')}>
        <div className={formStyles.field}>
          <label htmlFor="rule-version">{t('characterCreation.ruleVersionLabel')}</label>
          <select
            id="rule-version"
            value={value.ruleVersion}
            onChange={(event) => onChange({ ...value, ruleVersion: event.target.value as '2014' })}
          >
            <option value="2014">{t('characterCreation.ruleVersion2014')}</option>
            <option value="2024" disabled>
              {t('characterCreation.ruleVersion2024')}
            </option>
          </select>
        </div>

        <div className={formStyles.field}>
          <label htmlFor="level">{t('characterCreation.levelLabel')}</label>
          <select id="level" value={value.level} onChange={(event) => setLevel(event.target.value)}>
            {LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
        <div className={formStyles.field}>
          <label htmlFor="ancestry">{t('characterCreation.ancestryLabel')}</label>
          <select
            id="ancestry"
            value={value.ancestryId}
            onChange={(event) => setAncestry(event.target.value)}
          >
            {ANCESTRIES.map((ancestry) => (
              <option key={ancestry.id} value={ancestry.id}>
                {t(`contentNames.${ancestry.name}`)}
              </option>
            ))}
          </select>
        </div>
        {selectedAncestry.choiceAbilityBonus ? (
          <fieldset className={formStyles.field}>
            <legend>{t('characterCreation.ancestryAbilityBonusTitle')}</legend>
            {validation.missingAncestryAbilityBonusCount > 0 ? (
              <p className={formStyles.fieldError}>
                {t('characterCreation.ancestryAbilityBonusIncomplete', {
                  count: validation.missingAncestryAbilityBonusCount,
                })}
              </p>
            ) : null}
            <div className={formStyles.abilityGrid}>
              {Array.from({ length: selectedAncestry.choiceAbilityBonus.count }, (_, slotIndex) => (
                <label key={slotIndex}>
                  {t('characterCreation.ancestryAbilityBonusPointLabel', { index: slotIndex + 1 })}
                  <select
                    value={value.chosenAbilityBonuses[slotIndex] ?? ''}
                    onChange={(event) =>
                      setAbilityBonusSlot(slotIndex, event.target.value as AbilityKey | '')
                    }
                  >
                    <option value="">{t('characterCreation.asiPointPlaceholder')}</option>
                    {ABILITY_KEYS.filter(
                      (ability) =>
                        !selectedAncestry.choiceAbilityBonus?.excludeKeys?.includes(ability),
                    ).map((ability) => {
                      const pickedElsewhere = value.chosenAbilityBonuses.some(
                        (picked, index) => index !== slotIndex && picked === ability,
                      )
                      return (
                        <option key={ability} value={ability} disabled={pickedElsewhere}>
                          {ability}
                        </option>
                      )
                    })}
                  </select>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
        {selectedAncestry.skillChoice ? (
          <fieldset className={formStyles.field}>
            <legend>{t('characterCreation.ancestrySkillsTitle')}</legend>
            <p>
              {t('characterCreation.ancestrySkillsChooseHint', {
                ancestryName: t(`contentNames.${selectedAncestry.name}`),
                total: selectedAncestry.skillChoice.count,
                count: value.chosenAncestrySkills.length,
              })}
            </p>
            {validation.missingAncestrySkillCount > 0 ? (
              <p className={formStyles.fieldError}>
                {t('characterCreation.skillSelectionIncomplete', {
                  count: validation.missingAncestrySkillCount,
                })}
              </p>
            ) : null}
            <div className={formStyles.skillList}>
              {ancestrySkillOptions.map((skill) => {
                const checked = value.chosenAncestrySkills.includes(skill)
                const disabled =
                  !checked &&
                  value.chosenAncestrySkills.length >= (selectedAncestry.skillChoice?.count ?? 0)
                return (
                  <label key={skill}>
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => toggleAncestrySkill(skill)}
                    />
                    {t(`skillNames.${skill}`)}
                  </label>
                )
              })}
            </div>
          </fieldset>
        ) : null}
        <div className={formStyles.field}>
          <label htmlFor="class">{t('characterCreation.classLabel')}</label>
          <select
            id="class"
            value={value.classId}
            onChange={(event) => setCharacterClass(event.target.value)}
          >
            {CLASSES.map((characterClass) => (
              <option key={characterClass.id} value={characterClass.id}>
                {t(`contentNames.${characterClass.name}`)}
              </option>
            ))}
          </select>
        </div>
        {availableSubclasses.length > 0 ? (
          <div className={formStyles.field}>
            <label htmlFor="subclass">{t('characterCreation.subclassLabel')}</label>
            <select
              id="subclass"
              value={value.subclassId}
              onChange={(event) => setSubclass(event.target.value)}
            >
              <option value="">{t('characterCreation.subclassPlaceholder')}</option>
              {availableSubclasses.map((subclass) => (
                <option key={subclass.id} value={subclass.id}>
                  {t(`contentNames.${subclass.name}`)}
                </option>
              ))}
            </select>
            {validation.missingSubclass ? (
              <span className={formStyles.fieldError}>
                {t('characterCreation.subclassSelectionIncomplete')}
              </span>
            ) : null}
          </div>
        ) : null}
        <div className={formStyles.field}>
          <label htmlFor="background">{t('characterCreation.backgroundLabel')}</label>
          <select
            id="background"
            value={value.backgroundId}
            onChange={(event) => setBackground(event.target.value)}
          >
            {BACKGROUNDS.map((background) => (
              <option key={background.id} value={background.id}>
                {t(`contentNames.${background.name}`)}
              </option>
            ))}
          </select>
        </div>
        <div className={formStyles.field}>
          <label htmlFor="alignment">{t('characterCreation.alignmentLabel')}</label>
          <select
            id="alignment"
            value={value.alignment}
            onChange={(event) => onChange({ ...value, alignment: event.target.value })}
          >
            <option value="">{t('characterCreation.alignmentPlaceholder')}</option>
            {ALIGNMENTS.map((alignment) => (
              <option key={alignment} value={alignment}>
                {t(`alignments.${alignment}`)}
              </option>
            ))}
          </select>
        </div>
        <div className={formStyles.field}>
          <label htmlFor="armor">{t('characterCreation.armorLabel')}</label>
          <select
            id="armor"
            value={value.armorId}
            onChange={(event) => setArmor(event.target.value)}
          >
            <option value="">{t('characterCreation.noArmorOption')}</option>
            {availableArmors.map((armor) => (
              <option key={armor.id} value={armor.id}>
                {t(`contentNames.${armor.name}`)}
              </option>
            ))}
          </select>
        </div>
        {canUseShield ? (
          <div className={formStyles.field}>
            <label>
              <input
                type="checkbox"
                checked={value.hasShield}
                onChange={(event) => setShield(event.target.checked)}
              />
              {t('characterCreation.shieldLabel')}
            </label>
          </div>
        ) : null}

        <fieldset className={formStyles.field}>
          <legend>{t('characterCreation.abilityScoresTitle')}</legend>
          <div className={formStyles.abilityGrid}>
            {ABILITY_KEYS.map((key) => {
              const score = value.baseAbilityScores[key]
              const isMissing = validation.missingAbilityScores.includes(key)
              return (
                <label key={key}>
                  {key}
                  <input
                    className={formStyles.abilityInput}
                    type="number"
                    value={Number.isNaN(score) ? '' : score}
                    onChange={(event) => setAbilityScore(key, event.target.value)}
                  />
                  {isMissing ? (
                    <span className={formStyles.fieldError}>
                      {t('characterCreation.abilityScoreRequired')}
                    </span>
                  ) : null}
                </label>
              )
            })}
          </div>
        </fieldset>

        <fieldset className={formStyles.field}>
          <legend>{t('characterCreation.skillsTitle')}</legend>
          <p>
            {t('characterCreation.skillsGrantedByBackground', {
              skills: selectedBackground.skillProficiencies
                .map((skill) => t(`skillNames.${skill}`))
                .join('、'),
            })}
          </p>
          <p>
            {t('characterCreation.skillsChooseHint', {
              className: t(`contentNames.${selectedClass.name}`),
              total: selectedClass.skillChoices.count,
              count: value.chosenSkills.length,
            })}
          </p>
          {validation.missingSkillCount > 0 ? (
            <p className={formStyles.fieldError}>
              {t('characterCreation.skillSelectionIncomplete', {
                count: validation.missingSkillCount,
              })}
            </p>
          ) : null}
          <div className={formStyles.skillList}>
            {chosenSkillOptions.map((skill) => {
              const checked = value.chosenSkills.includes(skill)
              const disabled =
                !checked && value.chosenSkills.length >= selectedClass.skillChoices.count
              return (
                <label key={skill}>
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={() => toggleSkill(skill)}
                  />
                  {t(`skillNames.${skill}`)}
                </label>
              )
            })}
          </div>
        </fieldset>

        {hasExpertiseAvailable ? (
          <fieldset className={formStyles.field}>
            <legend>{t('characterCreation.expertiseTitle')}</legend>
            <p>
              {t('characterCreation.expertiseChooseHint', {
                total: selectedClass.expertise?.count ?? 0,
                count: value.chosenExpertiseSkills.length,
              })}
            </p>
            {validation.missingExpertiseCount > 0 ? (
              <p className={formStyles.fieldError}>
                {t('characterCreation.skillSelectionIncomplete', {
                  count: validation.missingExpertiseCount,
                })}
              </p>
            ) : null}
            <div className={formStyles.skillList}>
              {Array.from(currentProficientSkills).map((skill) => {
                const checked = value.chosenExpertiseSkills.includes(skill)
                const disabled =
                  !checked &&
                  value.chosenExpertiseSkills.length >= (selectedClass.expertise?.count ?? 0)
                return (
                  <label key={skill}>
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => toggleExpertiseSkill(skill)}
                    />
                    {t(`skillNames.${skill}`)}
                  </label>
                )
              })}
            </div>
          </fieldset>
        ) : null}

        {hasMetamagicAvailable ? (
          <fieldset className={formStyles.field}>
            <legend>{t('characterCreation.metamagicTitle')}</legend>
            <p>
              {t('characterCreation.metamagicChooseHint', {
                total: selectedClass.metamagic?.count ?? 0,
                count: value.chosenMetamagicOptions.length,
              })}
            </p>
            {validation.missingMetamagicCount > 0 ? (
              <p className={formStyles.fieldError}>
                {t('characterCreation.metamagicSelectionIncomplete', {
                  count: validation.missingMetamagicCount,
                })}
              </p>
            ) : null}
            <div className={formStyles.skillList}>
              {(selectedClass.metamagic?.options ?? []).map((option) => {
                const checked = value.chosenMetamagicOptions.includes(option)
                const disabled =
                  !checked &&
                  value.chosenMetamagicOptions.length >= (selectedClass.metamagic?.count ?? 0)
                return (
                  <label key={option}>
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => toggleMetamagicOption(option)}
                    />
                    {translateTrait(option)}
                  </label>
                )
              })}
            </div>
          </fieldset>
        ) : null}

        {value.level >= 4 ? (
          <fieldset className={formStyles.field}>
            <legend>{t('characterCreation.asiTitle')}</legend>
            <p>{t('characterCreation.asiHint')}</p>
            {validation.missingASICount > 0 ? (
              <p className={formStyles.fieldError}>
                {t('characterCreation.asiIncomplete', { count: validation.missingASICount })}
              </p>
            ) : null}
            <div className={formStyles.abilityGrid}>
              {[0, 1].map((slotIndex) => (
                <label key={slotIndex}>
                  {t('characterCreation.asiPointLabel', { index: slotIndex + 1 })}
                  <select
                    value={value.abilityScoreImprovement[slotIndex] ?? ''}
                    onChange={(event) =>
                      setASISlot(slotIndex, event.target.value as AbilityKey | '')
                    }
                  >
                    <option value="">{t('characterCreation.asiPointPlaceholder')}</option>
                    {ABILITY_KEYS.map((ability) => {
                      const otherSlotCount = value.abilityScoreImprovement.filter(
                        (picked, index) => index !== slotIndex && picked === ability,
                      ).length
                      const scoreBeforeASI = calculateAbilityScore(
                        ability,
                        value.baseAbilityScores[ability],
                        selectedAncestry,
                        0,
                        value.chosenAbilityBonuses,
                      ).total
                      // REQ-016: no ability's final score (base + ancestry + ASI)
                      // can exceed 20, so an option that would push past it is
                      // disabled rather than allowed and flagged afterward.
                      const disabled =
                        !Number.isNaN(scoreBeforeASI) && scoreBeforeASI + otherSlotCount + 1 > 20
                      return (
                        <option key={ability} value={ability} disabled={disabled}>
                          {ability}
                        </option>
                      )
                    })}
                  </select>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {casterProfile && maxSpellLevel > 0 ? (
          <fieldset className={formStyles.field}>
            <legend>{t('characterCreation.spellsTitle')}</legend>
            {casterProfile.cantrips ? (
              <>
                {validation.missingCantripCount > 0 ? (
                  <p className={formStyles.fieldError}>
                    {t('characterCreation.spellSelectionIncomplete', {
                      count: validation.missingCantripCount,
                    })}
                  </p>
                ) : null}
                <SpellDrawer
                  title={t('characterCreation.cantripsLabel')}
                  spells={casterProfile.cantrips.pool.map((id) => SPELL_BY_ID[id])}
                  count={resolveSpellCount(
                    casterProfile.cantrips.count,
                    value.level,
                    spellAbilityModifier,
                  )}
                  selected={value.chosenCantrips}
                  onChange={(next) => onChange({ ...value, chosenCantrips: next })}
                />
              </>
            ) : null}
            {validation.missingSpellCount > 0 ? (
              <p className={formStyles.fieldError}>
                {t('characterCreation.spellSelectionIncomplete', {
                  count: validation.missingSpellCount,
                })}
              </p>
            ) : null}
            <SpellDrawer
              title={t('characterCreation.spellsLabel')}
              spells={casterProfile.spells.pool
                .map((id) => SPELL_BY_ID[id])
                .filter((spell) => spell.level <= maxSpellLevel)}
              count={resolveSpellCount(
                casterProfile.spells.count,
                value.level,
                spellAbilityModifier,
              )}
              selected={value.chosenSpells}
              onChange={(next) => onChange({ ...value, chosenSpells: next })}
            />
          </fieldset>
        ) : null}

        <fieldset className={formStyles.field}>
          <legend>{t('characterCreation.personalityTitle')}</legend>
          <label>
            {t('characterCreation.personalityTraitsLabel')}
            <textarea
              value={value.personalityTraits}
              onChange={(event) => onChange({ ...value, personalityTraits: event.target.value })}
            />
          </label>
          <label>
            {t('characterCreation.idealsLabel')}
            <textarea
              value={value.ideals}
              onChange={(event) => onChange({ ...value, ideals: event.target.value })}
            />
          </label>
          <label>
            {t('characterCreation.bondsLabel')}
            <textarea
              value={value.bonds}
              onChange={(event) => onChange({ ...value, bonds: event.target.value })}
            />
          </label>
          <label>
            {t('characterCreation.flawsLabel')}
            <textarea
              value={value.flaws}
              onChange={(event) => onChange({ ...value, flaws: event.target.value })}
            />
          </label>
        </fieldset>
      </form>

      <section className={reviewStyles.review} aria-label={t('characterReview.title')}>
        {/* REQ-029: the official sheet's top info strip. Character name/player
            name/experience points have no corresponding data anywhere in this
            project (it isn't tracked), so those three render as disabled,
            always-empty boxes rather than real inputs — visually present, not
            functional, same treatment as Inspiration/Death Saves below. */}
        <div className={reviewStyles.headerStrip}>
          <div className={reviewStyles.headerField}>
            <span className={reviewStyles.headerLabel}>
              {t('characterReview.headerCharacterNameLabel')}
            </span>
            <input
              className={reviewStyles.headerBlankInput}
              disabled
              aria-label={t('characterReview.headerCharacterNameLabel')}
              placeholder={t('characterReview.headerNotTrackedPlaceholder')}
            />
          </div>
          <div className={reviewStyles.headerField}>
            <span className={reviewStyles.headerLabel}>
              {t('characterReview.headerClassLevelLabel')}
            </span>
            <span className={reviewStyles.headerValue}>
              {t('characterReview.headerClassLevelValue', {
                className: t(`contentNames.${selectedClass.name}`),
                level: value.level,
              })}
            </span>
          </div>
          <div className={reviewStyles.headerField}>
            <span className={reviewStyles.headerLabel}>
              {t('characterReview.headerBackgroundLabel')}
            </span>
            <span className={reviewStyles.headerValue}>
              {t(`contentNames.${selectedBackground.name}`)}
            </span>
          </div>
          <div className={reviewStyles.headerField}>
            <span className={reviewStyles.headerLabel}>
              {t('characterReview.headerPlayerNameLabel')}
            </span>
            <input
              className={reviewStyles.headerBlankInput}
              disabled
              aria-label={t('characterReview.headerPlayerNameLabel')}
              placeholder={t('characterReview.headerNotTrackedPlaceholder')}
            />
          </div>
          <div className={reviewStyles.headerField}>
            <span className={reviewStyles.headerLabel}>{t('characterReview.headerRaceLabel')}</span>
            <span className={reviewStyles.headerValue}>
              {t(`contentNames.${selectedAncestry.name}`)}
            </span>
          </div>
          <div className={reviewStyles.headerField}>
            <span className={reviewStyles.headerLabel}>
              {t('characterReview.headerAlignmentLabel')}
            </span>
            <span className={reviewStyles.headerValue}>
              {value.alignment
                ? t(`alignments.${value.alignment}`)
                : t('characterReview.headerUnselectedPlaceholder')}
            </span>
          </div>
          <div className={reviewStyles.headerField}>
            <span className={reviewStyles.headerLabel}>
              {t('characterReview.headerExperienceLabel')}
            </span>
            <input
              className={reviewStyles.headerBlankInput}
              disabled
              aria-label={t('characterReview.headerExperienceLabel')}
              placeholder={t('characterReview.headerNotTrackedPlaceholder')}
            />
          </div>
        </div>

        {/* REQ-010/REQ-029: four zones mirroring the official character sheet's
            first page layout — ability scores, saving throws & skills, AC/HP/
            combat stats, and features/proficiencies — instead of one long
            list. */}
        <div className={reviewStyles.sheet}>
          <div className={reviewStyles.column}>
            <h2 className={reviewStyles.sectionTitle}>{t('characterReview.abilityScoresTitle')}</h2>
            <div className={reviewStyles.abilityBoxGrid}>
              {abilityKeys.map((ability) => {
                const fieldKey = `ability.${ability}`
                const total = sheet.abilityScores[ability].total
                const modifier = Number.isNaN(total) ? 0 : abilityModifier(total)
                return (
                  <div className={reviewStyles.abilityBox} key={ability}>
                    <span className={reviewStyles.abilityBoxLabel}>{ability}</span>
                    <span className={reviewStyles.abilityBoxModifier}>
                      {modifier >= 0 ? `+${modifier}` : modifier}
                    </span>
                    <div className={reviewStyles.abilityBoxScore}>
                      <CalculatedValueDisplay
                        value={sheet.abilityScores[ability]}
                        label={t('characterReview.abilityInputLabel', { ability })}
                        override={overrides[fieldKey]}
                        onOverrideChange={(next) => setOverride(fieldKey, next)}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className={reviewStyles.column}>
            {/* REQ-029: Inspiration has no corresponding tracked state in this
                project (it's a session-state toggle, not a build-time choice),
                so it renders as a disabled, always-unchecked checkbox — same
                treatment as Death Saves below. */}
            <div className={reviewStyles.combatTopRow}>
              <div className={reviewStyles.statBox}>
                <span className={reviewStyles.statBoxLabel}>
                  {t('characterReview.inspirationLabel')}
                </span>
                <input
                  type="checkbox"
                  disabled
                  checked={false}
                  aria-label={t('characterReview.inspirationLabel')}
                />
              </div>
              <div className={reviewStyles.statBox}>
                <span className={reviewStyles.statBoxLabel}>
                  {t('characterReview.proficiencyBonusLabel')}
                </span>
                <CalculatedValueDisplay
                  value={sheet.proficiencyBonus}
                  label={t('characterReview.proficiencyBonusLabel')}
                  override={overrides.proficiencyBonus}
                  onOverrideChange={(next) => setOverride('proficiencyBonus', next)}
                />
              </div>
            </div>

            <table className={reviewStyles.table}>
              <caption>{t('characterReview.savingThrowsTitle')}</caption>
              <tbody>
                {abilityKeys.map((ability) => {
                  const { value: throwValue, proficient } = sheet.savingThrows[ability]
                  const fieldKey = `savingThrow.${ability}`
                  return (
                    <tr key={ability}>
                      <th
                        className={`${reviewStyles.profRow} ${proficient ? reviewStyles.proficient : ''}`.trim()}
                      >
                        {ability}
                        {proficient ? t('characterReview.proficientMarker') : null}
                      </th>
                      <td>
                        <CalculatedValueDisplay
                          value={throwValue}
                          label={t('characterReview.savingThrowInputLabel', { ability })}
                          override={overrides[fieldKey]}
                          onOverrideChange={(next) => setOverride(fieldKey, next)}
                        />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>

            <table className={reviewStyles.table}>
              <caption>{t('characterReview.skillsTitle')}</caption>
              <tbody>
                {skillNames.map((skill) => {
                  const { value: skillValue, proficient } = sheet.skills[skill]
                  const skillLabel = t(`skillNames.${skill}`)
                  const fieldKey = `skill.${skill}`
                  return (
                    <tr key={skill}>
                      <th
                        className={`${reviewStyles.profRow} ${proficient ? reviewStyles.proficient : ''}`.trim()}
                      >
                        {skillLabel}
                        {proficient ? t('characterReview.proficientMarker') : null}
                      </th>
                      <td>
                        <CalculatedValueDisplay
                          value={skillValue}
                          label={skillLabel}
                          override={overrides[fieldKey]}
                          onOverrideChange={(next) => setOverride(fieldKey, next)}
                        />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className={reviewStyles.column}>
            <h2 className={reviewStyles.sectionTitle}>{t('characterReview.combatStatsTitle')}</h2>

            <div className={reviewStyles.combatTopRow}>
              <div className={reviewStyles.statBox}>
                <span className={reviewStyles.statBoxLabel}>
                  {t('characterReview.armorClassLabel')}
                </span>
                <CalculatedValueDisplay
                  value={sheet.armorClass}
                  label={t('characterReview.armorClassLabel')}
                  override={overrides.armorClass}
                  onOverrideChange={(next) => setOverride('armorClass', next)}
                />
              </div>
              <div className={reviewStyles.statBox}>
                <span className={reviewStyles.statBoxLabel}>
                  {t('characterReview.initiativeLabel')}
                </span>
                <CalculatedValueDisplay
                  value={sheet.initiative}
                  label={t('characterReview.initiativeLabel')}
                  override={overrides.initiative}
                  onOverrideChange={(next) => setOverride('initiative', next)}
                />
              </div>
              <div className={reviewStyles.statBox}>
                <span className={reviewStyles.statBoxLabel}>{t('characterReview.speedLabel')}</span>
                <CalculatedValueDisplay
                  value={sheet.speed}
                  label={t('characterReview.speedLabel')}
                  override={overrides.speed}
                  onOverrideChange={(next) => setOverride('speed', next)}
                />
              </div>
            </div>

            <table className={reviewStyles.table}>
              <tbody>
                {/* REQ-029: only the maximum is ever calculated by this
                    project (it's a build-time tool, not a play-time HP
                    tracker) — current/temporary HP render as disabled, always-
                    empty boxes, same treatment as the header's blank fields. */}
                <tr>
                  <th>{t('characterReview.currentHPLabel')}</th>
                  <td>
                    <input
                      className={reviewStyles.headerBlankInput}
                      disabled
                      aria-label={t('characterReview.currentHPLabel')}
                      placeholder={t('characterReview.headerNotTrackedPlaceholder')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>{t('characterReview.hitPointsLabel')}</th>
                  <td>
                    <CalculatedValueDisplay
                      value={sheet.hitPoints}
                      label={t('characterReview.hitPointsLabel')}
                      override={overrides.hitPoints}
                      onOverrideChange={(next) => setOverride('hitPoints', next)}
                    />
                  </td>
                </tr>
                <tr>
                  <th>{t('characterReview.tempHPLabel')}</th>
                  <td>
                    <input
                      className={reviewStyles.headerBlankInput}
                      disabled
                      aria-label={t('characterReview.tempHPLabel')}
                      placeholder={t('characterReview.headerNotTrackedPlaceholder')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>{t('characterReview.hitDiceLabel')}</th>
                  <td>
                    {t('characterReview.hitDiceValue', {
                      count: value.level,
                      die: selectedClass.hitDie,
                    })}
                  </td>
                </tr>
                <tr>
                  <th>{t('characterReview.passivePerceptionLabel')}</th>
                  <td>
                    <CalculatedValueDisplay
                      value={sheet.passivePerception}
                      label={t('characterReview.passivePerceptionLabel')}
                      override={overrides.passivePerception}
                      onOverrideChange={(next) => setOverride('passivePerception', next)}
                    />
                  </td>
                </tr>
              </tbody>
            </table>

            {/* REQ-029: Death Saves track in-session state this build-time tool
                never tracks (no combat/HP-loss simulation); the six circles are
                decorative placeholders, not interactive. */}
            <fieldset className={reviewStyles.deathSaves}>
              <legend>{t('characterReview.deathSavesLabel')}</legend>
              <div className={reviewStyles.deathSavesRow}>
                <span>{t('characterReview.deathSavesSuccessLabel')}</span>
                {[0, 1, 2].map((i) => (
                  <span key={i} className={reviewStyles.deathSaveCircle} aria-hidden="true" />
                ))}
              </div>
              <div className={reviewStyles.deathSavesRow}>
                <span>{t('characterReview.deathSavesFailureLabel')}</span>
                {[0, 1, 2].map((i) => (
                  <span key={i} className={reviewStyles.deathSaveCircle} aria-hidden="true" />
                ))}
              </div>
            </fieldset>

            {/* REQ-029: attacks/weapon data is out of this project's scope
                (REQ-024/PHASE-07's "no combat actions" boundary) — the table
                renders its header and empty rows only, never real data, same
                treatment as the blank header fields above. */}
            <table className={reviewStyles.table}>
              <caption>{t('characterReview.attacksSpellcastingTitle')}</caption>
              <thead>
                <tr>
                  <th>{t('characterReview.attacksNameHeader')}</th>
                  <th>{t('characterReview.attacksAtkBonusHeader')}</th>
                  <th>{t('characterReview.attacksDamageHeader')}</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2].map((i) => (
                  <tr key={i}>
                    <td />
                    <td />
                    <td />
                  </tr>
                ))}
              </tbody>
            </table>

            {/* REQ-029: equipment/currency tracking needs an item/currency
                system this project doesn't have — blank framework only. */}
            <fieldset className={reviewStyles.equipmentBox}>
              <legend>{t('characterReview.equipmentBoxTitle')}</legend>
              <textarea
                className={reviewStyles.equipmentTextarea}
                disabled
                aria-label={t('characterReview.equipmentBoxTitle')}
                placeholder={t('characterReview.headerNotTrackedPlaceholder')}
              />
              <div className={reviewStyles.currencyRow}>
                {(
                  [
                    'currencyCPLabel',
                    'currencySPLabel',
                    'currencyEPLabel',
                    'currencyGPLabel',
                    'currencyPPLabel',
                  ] as const
                ).map((key) => (
                  <label key={key} className={reviewStyles.currencyField}>
                    {t(`characterReview.${key}`)}
                    <input
                      className={reviewStyles.headerBlankInput}
                      disabled
                      aria-label={t(`characterReview.${key}`)}
                    />
                  </label>
                ))}
              </div>
            </fieldset>

            {sheet.spellcasting ? (
              <table className={reviewStyles.table}>
                <caption>{t('characterReview.spellcastingTitle')}</caption>
                <tbody>
                  <tr>
                    <th>{t('characterReview.spellcastingAbilityLabel')}</th>
                    <td>{sheet.spellcasting.ability}</td>
                  </tr>
                  <tr>
                    <th>{t('characterReview.spellSaveDCLabel')}</th>
                    <td>
                      <CalculatedValueDisplay
                        value={sheet.spellcasting.saveDC}
                        label={t('characterReview.spellSaveDCLabel')}
                        override={overrides['spellcasting.saveDC']}
                        onOverrideChange={(next) => setOverride('spellcasting.saveDC', next)}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>{t('characterReview.spellAttackBonusLabel')}</th>
                    <td>
                      <CalculatedValueDisplay
                        value={sheet.spellcasting.attackBonus}
                        label={t('characterReview.spellAttackBonusLabel')}
                        override={overrides['spellcasting.attackBonus']}
                        onOverrideChange={(next) => setOverride('spellcasting.attackBonus', next)}
                      />
                    </td>
                  </tr>
                  {/* REQ-014: chosen spells are plain text, like the features
                      list below — not part of the calculation basis above. */}
                  <tr>
                    <th>{t('characterReview.cantripsKnownLabel')}</th>
                    <td>
                      <ul>
                        {sheet.spellcasting.cantrips.map((spell) => (
                          <li key={spell.id}>{t(`spellNames.${spell.name}`)}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                  <tr>
                    <th>{t('characterReview.spellsKnownLabel')}</th>
                    <td>
                      <ul>
                        {sheet.spellcasting.spells.map((spell) => (
                          <li key={spell.id}>
                            {t(`spellNames.${spell.name}`) +
                              t('characterReview.spellLevelSuffix', { level: spell.level })}
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            ) : null}
          </div>

          <div className={reviewStyles.column}>
            {/* REQ-011: non-numeric traits are plain text, not part of the
                calculation basis above, so they are not editable/overridable. */}
            <table className={reviewStyles.table}>
              <caption>{t('characterReview.featuresTitle')}</caption>
              <tbody>
                <tr>
                  <th>{t('characterReview.ancestryTraitsLabel')}</th>
                  <td>
                    <ul>
                      {sheet.ancestryTraits.length === 0 ? (
                        <li>{t('characterReview.noTraits')}</li>
                      ) : (
                        sheet.ancestryTraits.map((trait) => (
                          <li key={trait}>{translateTrait(trait)}</li>
                        ))
                      )}
                    </ul>
                  </td>
                </tr>
                <tr>
                  <th>{t('characterReview.subclassLabel')}</th>
                  <td>
                    {sheet.subclassName
                      ? t(`contentNames.${sheet.subclassName}`)
                      : t('characterReview.noTraits')}
                  </td>
                </tr>
                <tr>
                  <th>{t('characterReview.classFeaturesLabel')}</th>
                  <td>
                    <ul>
                      {sheet.classFeatures.map((feature) => (
                        <li key={feature}>{translateTrait(feature)}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>

            {/* REQ-020: background flavor fields, plain text like the
                ancestry/class features above. */}
            <table className={reviewStyles.table}>
              <caption>{t('characterReview.backgroundDetailsTitle')}</caption>
              <tbody>
                <tr>
                  <th>{t('characterReview.toolProficienciesLabel')}</th>
                  <td>
                    <ul>
                      {sheet.backgroundDetails.toolProficiencies.length === 0 ? (
                        <li>{t('characterReview.noTraits')}</li>
                      ) : (
                        sheet.backgroundDetails.toolProficiencies.map((tool) => (
                          <li key={tool}>{translateTrait(tool)}</li>
                        ))
                      )}
                    </ul>
                  </td>
                </tr>
                <tr>
                  <th>{t('characterReview.languageCountLabel')}</th>
                  <td>
                    {sheet.backgroundDetails.languageCount === 0
                      ? t('characterReview.noLanguages')
                      : t('characterReview.languageCountValue', {
                          count: sheet.backgroundDetails.languageCount,
                        })}
                  </td>
                </tr>
                <tr>
                  <th>{t('characterReview.equipmentLabel')}</th>
                  <td>
                    <ul>
                      {sheet.backgroundDetails.equipment.map((item) => (
                        <li key={item}>{translateTrait(item)}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
                <tr>
                  <th>{t('characterReview.backgroundFeatureLabel')}</th>
                  <td>
                    {translateTrait(sheet.backgroundDetails.feature.name) +
                      '：' +
                      translateTrait(sheet.backgroundDetails.feature.description)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <button type="button" onClick={() => void printWhenFontsReady()}>
          {t('characterReview.printButton')}
        </button>
      </section>
    </div>
  )
}
