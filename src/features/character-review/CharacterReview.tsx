import { useTranslation } from 'react-i18next'
import { SKILL_ABILITY } from '../../rules/skills'
import type { CharacterDraft } from '../character-creation/types'
import { CalculatedValueDisplay } from './CalculatedValueDisplay'
import styles from './CharacterReview.module.css'
import { deriveCharacterSheet } from './deriveCharacterSheet'

interface CharacterReviewProps {
  draft: CharacterDraft
}

export function CharacterReview({ draft }: CharacterReviewProps) {
  const { t } = useTranslation()
  const sheet = deriveCharacterSheet(draft)
  const abilityKeys = Object.keys(sheet.abilityScores) as (keyof typeof sheet.abilityScores)[]
  const skillNames = Object.keys(SKILL_ABILITY)

  return (
    <section className={styles.review} aria-label={t('characterReview.title')}>
      <table className={styles.table}>
        <caption>{t('characterReview.abilityScoresTitle')}</caption>
        <tbody>
          {abilityKeys.map((ability) => (
            <tr key={ability}>
              <th>{ability}</th>
              <td>
                <CalculatedValueDisplay value={sheet.abilityScores[ability]} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <table className={styles.table}>
        <caption>{t('characterReview.savingThrowsTitle')}</caption>
        <tbody>
          {abilityKeys.map((ability) => {
            const { value, proficient } = sheet.savingThrows[ability]
            return (
              <tr key={ability}>
                <th className={proficient ? styles.proficient : undefined}>
                  {ability}
                  {proficient ? t('characterReview.proficientMarker') : null}
                </th>
                <td>
                  <CalculatedValueDisplay value={value} />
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
            return (
              <tr key={skill}>
                <th className={proficient ? styles.proficient : undefined}>
                  {t(`skillNames.${skill}`)}
                  {proficient ? t('characterReview.proficientMarker') : null}
                </th>
                <td>
                  <CalculatedValueDisplay value={value} />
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
              <CalculatedValueDisplay value={sheet.hitPoints} />
            </td>
          </tr>
          <tr>
            <th>{t('characterReview.armorClassLabel')}</th>
            <td>
              <CalculatedValueDisplay value={sheet.armorClass} />
            </td>
          </tr>
          <tr>
            <th>{t('characterReview.initiativeLabel')}</th>
            <td>
              <CalculatedValueDisplay value={sheet.initiative} />
            </td>
          </tr>
          <tr>
            <th>{t('characterReview.passivePerceptionLabel')}</th>
            <td>
              <CalculatedValueDisplay value={sheet.passivePerception} />
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  )
}
