import { useTranslation } from 'react-i18next'
import {
  ANCESTRIES,
  BACKGROUNDS,
  BACKGROUND_BY_ID,
  CLASSES,
  CLASS_BY_ID,
  bard,
  noble,
} from '../../rules'
import styles from './CharacterCreationForm.module.css'
import { ABILITY_KEYS, type CharacterDraft } from './types'
import { validateDraft } from './validation'

interface CharacterCreationFormProps {
  value: CharacterDraft
  onChange: (next: CharacterDraft) => void
}

export function CharacterCreationForm({ value, onChange }: CharacterCreationFormProps) {
  const { t } = useTranslation()
  const selectedClass = CLASS_BY_ID[value.classId] ?? bard
  const selectedBackground = BACKGROUND_BY_ID[value.backgroundId] ?? noble
  const chosenSkillOptions = selectedClass.skillChoices.options.filter(
    (skill) => !selectedBackground.skillProficiencies.includes(skill),
  )
  const validation = validateDraft(value)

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
    onChange({ ...value, ancestryId })
  }

  function setCharacterClass(classId: string) {
    // The previous skill selection may no longer fit the new class's
    // skillChoices (different count, different options), so it resets
    // rather than carrying over a now-invalid partial selection.
    onChange({ ...value, classId, chosenSkills: [] })
  }

  function setBackground(backgroundId: string) {
    onChange({ ...value, backgroundId, chosenSkills: [] })
  }

  function toggleSkill(skill: string) {
    const isChosen = value.chosenSkills.includes(skill)
    if (isChosen) {
      onChange({ ...value, chosenSkills: value.chosenSkills.filter((s) => s !== skill) })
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
        <span>{t('characterCreation.levelLabel')}</span>
        <span className={styles.fixedValue}>1</span>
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
    </form>
  )
}
