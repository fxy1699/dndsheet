import { useTranslation } from 'react-i18next'
import { abilityModifier, calculateAbilityScore } from '../../calculator'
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
import { SPELL_BY_ID, maxSpellLevelAvailable, resolveSpellCount } from '../../rules/spells'
import type { AbilityKey } from '../../rules/types'
import { translateTrait } from '../../i18n/translateTrait'
import { SpellDrawer } from './SpellDrawer'
import styles from './CharacterCreationForm.module.css'
import { ABILITY_KEYS, ALIGNMENTS, LEVELS, asiBonusFor, type CharacterDraft } from './types'
import { validateDraft } from './validation'

interface CharacterCreationFormProps {
  value: CharacterDraft
  onChange: (next: CharacterDraft) => void
}

export function CharacterCreationForm({ value, onChange }: CharacterCreationFormProps) {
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

  return (
    <form className={styles.form} aria-label={t('characterCreation.title')}>
      <div className={styles.field}>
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

      <div className={styles.field}>
        <label htmlFor="level">{t('characterCreation.levelLabel')}</label>
        <select id="level" value={value.level} onChange={(event) => setLevel(event.target.value)}>
          {LEVELS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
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
        <fieldset className={styles.field}>
          <legend>{t('characterCreation.ancestryAbilityBonusTitle')}</legend>
          {validation.missingAncestryAbilityBonusCount > 0 ? (
            <p className={styles.fieldError}>
              {t('characterCreation.ancestryAbilityBonusIncomplete', {
                count: validation.missingAncestryAbilityBonusCount,
              })}
            </p>
          ) : null}
          <div className={styles.abilityGrid}>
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
        <fieldset className={styles.field}>
          <legend>{t('characterCreation.ancestrySkillsTitle')}</legend>
          <p>
            {t('characterCreation.ancestrySkillsChooseHint', {
              ancestryName: t(`contentNames.${selectedAncestry.name}`),
              total: selectedAncestry.skillChoice.count,
              count: value.chosenAncestrySkills.length,
            })}
          </p>
          {validation.missingAncestrySkillCount > 0 ? (
            <p className={styles.fieldError}>
              {t('characterCreation.skillSelectionIncomplete', {
                count: validation.missingAncestrySkillCount,
              })}
            </p>
          ) : null}
          <div className={styles.skillList}>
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
      <div className={styles.field}>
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
        <div className={styles.field}>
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
            <span className={styles.fieldError}>
              {t('characterCreation.subclassSelectionIncomplete')}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className={styles.field}>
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
      <div className={styles.field}>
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
      <div className={styles.field}>
        <label htmlFor="armor">{t('characterCreation.armorLabel')}</label>
        <select id="armor" value={value.armorId} onChange={(event) => setArmor(event.target.value)}>
          <option value="">{t('characterCreation.noArmorOption')}</option>
          {availableArmors.map((armor) => (
            <option key={armor.id} value={armor.id}>
              {t(`contentNames.${armor.name}`)}
            </option>
          ))}
        </select>
      </div>
      {canUseShield ? (
        <div className={styles.field}>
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

      <fieldset className={styles.field}>
        <legend>{t('characterCreation.abilityScoresTitle')}</legend>
        <div className={styles.abilityGrid}>
          {ABILITY_KEYS.map((key) => {
            const score = value.baseAbilityScores[key]
            const isMissing = validation.missingAbilityScores.includes(key)
            return (
              <label key={key}>
                {key}
                <input
                  className={styles.abilityInput}
                  type="number"
                  value={Number.isNaN(score) ? '' : score}
                  onChange={(event) => setAbilityScore(key, event.target.value)}
                />
                {isMissing ? (
                  <span className={styles.fieldError}>
                    {t('characterCreation.abilityScoreRequired')}
                  </span>
                ) : null}
              </label>
            )
          })}
        </div>
      </fieldset>

      <fieldset className={styles.field}>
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
          <p className={styles.fieldError}>
            {t('characterCreation.skillSelectionIncomplete', {
              count: validation.missingSkillCount,
            })}
          </p>
        ) : null}
        <div className={styles.skillList}>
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
        <fieldset className={styles.field}>
          <legend>{t('characterCreation.expertiseTitle')}</legend>
          <p>
            {t('characterCreation.expertiseChooseHint', {
              total: selectedClass.expertise?.count ?? 0,
              count: value.chosenExpertiseSkills.length,
            })}
          </p>
          {validation.missingExpertiseCount > 0 ? (
            <p className={styles.fieldError}>
              {t('characterCreation.skillSelectionIncomplete', {
                count: validation.missingExpertiseCount,
              })}
            </p>
          ) : null}
          <div className={styles.skillList}>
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
        <fieldset className={styles.field}>
          <legend>{t('characterCreation.metamagicTitle')}</legend>
          <p>
            {t('characterCreation.metamagicChooseHint', {
              total: selectedClass.metamagic?.count ?? 0,
              count: value.chosenMetamagicOptions.length,
            })}
          </p>
          {validation.missingMetamagicCount > 0 ? (
            <p className={styles.fieldError}>
              {t('characterCreation.metamagicSelectionIncomplete', {
                count: validation.missingMetamagicCount,
              })}
            </p>
          ) : null}
          <div className={styles.skillList}>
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
        <fieldset className={styles.field}>
          <legend>{t('characterCreation.asiTitle')}</legend>
          <p>{t('characterCreation.asiHint')}</p>
          {validation.missingASICount > 0 ? (
            <p className={styles.fieldError}>
              {t('characterCreation.asiIncomplete', { count: validation.missingASICount })}
            </p>
          ) : null}
          <div className={styles.abilityGrid}>
            {[0, 1].map((slotIndex) => (
              <label key={slotIndex}>
                {t('characterCreation.asiPointLabel', { index: slotIndex + 1 })}
                <select
                  value={value.abilityScoreImprovement[slotIndex] ?? ''}
                  onChange={(event) => setASISlot(slotIndex, event.target.value as AbilityKey | '')}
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
        <fieldset className={styles.field}>
          <legend>{t('characterCreation.spellsTitle')}</legend>
          {casterProfile.cantrips ? (
            <>
              {validation.missingCantripCount > 0 ? (
                <p className={styles.fieldError}>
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
            <p className={styles.fieldError}>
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
            count={resolveSpellCount(casterProfile.spells.count, value.level, spellAbilityModifier)}
            selected={value.chosenSpells}
            onChange={(next) => onChange({ ...value, chosenSpells: next })}
          />
        </fieldset>
      ) : null}

      <fieldset className={styles.field}>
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
  )
}
