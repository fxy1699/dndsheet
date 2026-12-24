import { useTranslation } from 'react-i18next'
import zhCNCommon from '../../i18n/locales/zh-CN/common.json'
import { SKILL_ABILITY } from '../../rules/skills'
import type { CharacterDraft } from '../character-creation/types'
import { CalculatedValueDisplay } from './CalculatedValueDisplay'
import styles from './CharacterReview.module.css'
import { deriveCharacterSheet } from './deriveCharacterSheet'

// Trait/feature text is freeform English sentences (from SRD 5.1 rule data),
// not a fixed enum like contentNames/skillNames, and some of it contains
// literal "." characters (e.g. "Darkvision (60 ft.)") that would break
// i18next's dot-based nested-key lookup if looked up via t(`traitTexts.${text}`).
// The resource JSON is read directly instead, matching the app's current
// zh-CN-only scope (see src/i18n/index.ts).
const TRAIT_TEXTS: Record<string, string> = zhCNCommon.traitTexts
function translateTrait(text: string): string {
  return TRAIT_TEXTS[text] ?? text
}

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
      {/* REQ-010: four zones mirroring the official character sheet's first
          page layout — ability scores, saving throws & skills, AC/HP/combat
          stats, and features/proficiencies — instead of one long list. */}
      <div className={styles.sheet}>
        <div className={styles.column}>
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
        </div>

        <div className={styles.column}>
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
        </div>

        <div className={styles.column}>
          <table className={styles.table}>
            <caption>{t('characterReview.combatStatsTitle')}</caption>
            <tbody>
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
                <th>{t('characterReview.speedLabel')}</th>
                <td>
                  <CalculatedValueDisplay
                    value={sheet.speed}
                    label={t('characterReview.speedLabel')}
                    override={overrides.speed}
                    onOverrideChange={(next) => setOverride('speed', next)}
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

          {sheet.spellcasting ? (
            <table className={styles.table}>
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

        <div className={styles.column}>
          {/* REQ-011: non-numeric traits are plain text, not part of the
              calculation basis above, so they are not editable/overridable. */}
          <table className={styles.table}>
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
              ancestry/class features above — never shown before PHASE-05
              even for the existing Acolyte/Noble backgrounds. */}
          <table className={styles.table}>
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
  )
}
