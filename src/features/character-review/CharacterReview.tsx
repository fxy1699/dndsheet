import { useTranslation } from 'react-i18next'
import { SKILL_ABILITY } from '../../rules/skills'
import type { CharacterDraft } from '../character-creation/types'
import { CalculatedValueDisplay } from './CalculatedValueDisplay'
import styles from './CharacterReview.module.css'
import { deriveCharacterSheet } from './deriveCharacterSheet'

interface CharacterReviewProps {
  draft: CharacterDraft
  onDraftChange: (next: CharacterDraft) => void
}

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

export function CharacterReview({ draft, onDraftChange }: CharacterReviewProps) {
  const { t } = useTranslation()
  const sheet = deriveCharacterSheet(draft)
  const abilityKeys = Object.keys(sheet.abilityScores) as (keyof typeof sheet.abilityScores)[]
  const skillNames = Object.keys(SKILL_ABILITY)
  const overrides = draft.overrides ?? {}

  function setOverride(fieldKey: string, next: number | undefined) {
    const nextOverrides = { ...overrides }
    if (next === undefined) {
      delete nextOverrides[fieldKey]
    } else {
      nextOverrides[fieldKey] = next
    }
    onDraftChange({ ...draft, overrides: nextOverrides })
  }

  return (
    <section className={styles.review} aria-label={t('characterReview.title')}>
      <table className={styles.table}>
        <caption>{t('characterReview.abilityScoresTitle')}</caption>
        <tbody>
          {abilityKeys.map((ability) => {
            const fieldKey = `ability.${ability}`
            return (
              <tr key={ability}>
                <th>{ability}</th>
                <td>
                  <CalculatedValueDisplay
                    value={sheet.abilityScores[ability]}
                    label={t('characterReview.abilityInputLabel', { ability })}
                    override={overrides[fieldKey]}
                    onOverrideChange={(next) => setOverride(fieldKey, next)}
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <table className={styles.table}>
        <caption>{t('characterReview.savingThrowsTitle')}</caption>
        <tbody>
          {abilityKeys.map((ability) => {
            const { value, proficient } = sheet.savingThrows[ability]
            const fieldKey = `savingThrow.${ability}`
            return (
              <tr key={ability}>
                <th className={proficient ? styles.proficient : undefined}>
                  {ability}
                  {proficient ? t('characterReview.proficientMarker') : null}
                </th>
                <td>
                  <CalculatedValueDisplay
                    value={value}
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

      <table className={styles.table}>
        <caption>{t('characterReview.skillsTitle')}</caption>
        <tbody>
          {skillNames.map((skill) => {
            const { value, proficient } = sheet.skills[skill]
            const skillLabel = t(`skillNames.${skill}`)
            const fieldKey = `skill.${skill}`
            return (
              <tr key={skill}>
                <th className={proficient ? styles.proficient : undefined}>
                  {skillLabel}
                  {proficient ? t('characterReview.proficientMarker') : null}
                </th>
                <td>
                  <CalculatedValueDisplay
                    value={value}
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

      <table className={styles.table}>
        <tbody>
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
            <th>{t('characterReview.armorClassLabel')}</th>
            <td>
              <CalculatedValueDisplay
                value={sheet.armorClass}
                label={t('characterReview.armorClassLabel')}
                override={overrides.armorClass}
                onOverrideChange={(next) => setOverride('armorClass', next)}
              />
            </td>
          </tr>
          <tr>
            <th>{t('characterReview.initiativeLabel')}</th>
            <td>
              <CalculatedValueDisplay
                value={sheet.initiative}
                label={t('characterReview.initiativeLabel')}
                override={overrides.initiative}
                onOverrideChange={(next) => setOverride('initiative', next)}
              />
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

      <button type="button" onClick={() => void printWhenFontsReady()}>
        {t('characterReview.printButton')}
      </button>
    </section>
  )
}
