import { useTranslation } from 'react-i18next'
import { abilityModifier } from '../../calculator'
import { translateTrait } from '../../i18n/translateTrait'
import { ANCESTRY_BY_ID, BACKGROUND_BY_ID, CLASS_BY_ID, bard, human, noble } from '../../rules'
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
  const selectedAncestry = ANCESTRY_BY_ID[draft.ancestryId] ?? human
  const selectedClass = CLASS_BY_ID[draft.classId] ?? bard
  const selectedBackground = BACKGROUND_BY_ID[draft.backgroundId] ?? noble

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
      {/* REQ-029: the official sheet's top info strip. Character name/player
          name/experience points have no corresponding data anywhere in this
          project (it isn't tracked), so those three render as disabled,
          always-empty boxes rather than real inputs — visually present, not
          functional, same treatment as Inspiration/Death Saves below. */}
      <div className={styles.headerStrip}>
        <div className={styles.headerField}>
          <span className={styles.headerLabel}>
            {t('characterReview.headerCharacterNameLabel')}
          </span>
          <input
            className={styles.headerBlankInput}
            disabled
            aria-label={t('characterReview.headerCharacterNameLabel')}
            placeholder={t('characterReview.headerNotTrackedPlaceholder')}
          />
        </div>
        <div className={styles.headerField}>
          <span className={styles.headerLabel}>{t('characterReview.headerClassLevelLabel')}</span>
          <span className={styles.headerValue}>
            {t('characterReview.headerClassLevelValue', {
              className: t(`contentNames.${selectedClass.name}`),
              level: draft.level,
            })}
          </span>
        </div>
        <div className={styles.headerField}>
          <span className={styles.headerLabel}>{t('characterReview.headerBackgroundLabel')}</span>
          <span className={styles.headerValue}>{t(`contentNames.${selectedBackground.name}`)}</span>
        </div>
        <div className={styles.headerField}>
          <span className={styles.headerLabel}>{t('characterReview.headerPlayerNameLabel')}</span>
          <input
            className={styles.headerBlankInput}
            disabled
            aria-label={t('characterReview.headerPlayerNameLabel')}
            placeholder={t('characterReview.headerNotTrackedPlaceholder')}
          />
        </div>
        <div className={styles.headerField}>
          <span className={styles.headerLabel}>{t('characterReview.headerRaceLabel')}</span>
          <span className={styles.headerValue}>{t(`contentNames.${selectedAncestry.name}`)}</span>
        </div>
        <div className={styles.headerField}>
          <span className={styles.headerLabel}>{t('characterReview.headerAlignmentLabel')}</span>
          <span className={styles.headerValue}>
            {draft.alignment
              ? t(`alignments.${draft.alignment}`)
              : t('characterReview.headerUnselectedPlaceholder')}
          </span>
        </div>
        <div className={styles.headerField}>
          <span className={styles.headerLabel}>{t('characterReview.headerExperienceLabel')}</span>
          <input
            className={styles.headerBlankInput}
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
      <div className={styles.sheet}>
        <div className={styles.column}>
          <h2 className={styles.sectionTitle}>{t('characterReview.abilityScoresTitle')}</h2>
          <div className={styles.abilityBoxGrid}>
            {abilityKeys.map((ability) => {
              const fieldKey = `ability.${ability}`
              const total = sheet.abilityScores[ability].total
              const modifier = Number.isNaN(total) ? 0 : abilityModifier(total)
              return (
                <div className={styles.abilityBox} key={ability}>
                  <span className={styles.abilityBoxLabel}>{ability}</span>
                  <span className={styles.abilityBoxModifier}>
                    {modifier >= 0 ? `+${modifier}` : modifier}
                  </span>
                  <div className={styles.abilityBoxScore}>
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

        <div className={styles.column}>
          {/* REQ-029: Inspiration has no corresponding tracked state in this
              project (it's a session-state toggle, not a build-time choice),
              so it renders as a disabled, always-unchecked checkbox — same
              treatment as Death Saves below. Proficiency Bonus was already
              being computed and folded into every saving-throw/skill
              breakdown since PHASE-01, but TASK-055 missed surfacing it as
              its own field; added here as part of TASK-056's pass over this
              column. */}
          <div className={styles.combatTopRow}>
            <div className={styles.statBox}>
              <span className={styles.statBoxLabel}>{t('characterReview.inspirationLabel')}</span>
              <input
                type="checkbox"
                disabled
                checked={false}
                aria-label={t('characterReview.inspirationLabel')}
              />
            </div>
            <div className={styles.statBox}>
              <span className={styles.statBoxLabel}>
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

          <table className={styles.table}>
            <caption>{t('characterReview.savingThrowsTitle')}</caption>
            <tbody>
              {abilityKeys.map((ability) => {
                const { value, proficient } = sheet.savingThrows[ability]
                const fieldKey = `savingThrow.${ability}`
                return (
                  <tr key={ability}>
                    <th
                      className={`${styles.profRow} ${proficient ? styles.proficient : ''}`.trim()}
                    >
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
                    <th
                      className={`${styles.profRow} ${proficient ? styles.proficient : ''}`.trim()}
                    >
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
          <h2 className={styles.sectionTitle}>{t('characterReview.combatStatsTitle')}</h2>

          <div className={styles.combatTopRow}>
            <div className={styles.statBox}>
              <span className={styles.statBoxLabel}>{t('characterReview.armorClassLabel')}</span>
              <CalculatedValueDisplay
                value={sheet.armorClass}
                label={t('characterReview.armorClassLabel')}
                override={overrides.armorClass}
                onOverrideChange={(next) => setOverride('armorClass', next)}
              />
            </div>
            <div className={styles.statBox}>
              <span className={styles.statBoxLabel}>{t('characterReview.initiativeLabel')}</span>
              <CalculatedValueDisplay
                value={sheet.initiative}
                label={t('characterReview.initiativeLabel')}
                override={overrides.initiative}
                onOverrideChange={(next) => setOverride('initiative', next)}
              />
            </div>
            <div className={styles.statBox}>
              <span className={styles.statBoxLabel}>{t('characterReview.speedLabel')}</span>
              <CalculatedValueDisplay
                value={sheet.speed}
                label={t('characterReview.speedLabel')}
                override={overrides.speed}
                onOverrideChange={(next) => setOverride('speed', next)}
              />
            </div>
          </div>

          <table className={styles.table}>
            <tbody>
              {/* REQ-029: only the maximum is ever calculated by this
                  project (it's a build-time tool, not a play-time HP
                  tracker) — current/temporary HP render as disabled, always-
                  empty boxes, same treatment as the header's blank fields. */}
              <tr>
                <th>{t('characterReview.currentHPLabel')}</th>
                <td>
                  <input
                    className={styles.headerBlankInput}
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
                    className={styles.headerBlankInput}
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
                    count: draft.level,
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
          <fieldset className={styles.deathSaves}>
            <legend>{t('characterReview.deathSavesLabel')}</legend>
            <div className={styles.deathSavesRow}>
              <span>{t('characterReview.deathSavesSuccessLabel')}</span>
              {[0, 1, 2].map((i) => (
                <span key={i} className={styles.deathSaveCircle} aria-hidden="true" />
              ))}
            </div>
            <div className={styles.deathSavesRow}>
              <span>{t('characterReview.deathSavesFailureLabel')}</span>
              {[0, 1, 2].map((i) => (
                <span key={i} className={styles.deathSaveCircle} aria-hidden="true" />
              ))}
            </div>
          </fieldset>

          {/* REQ-029: attacks/weapon data is out of this project's scope
              (REQ-024/PHASE-07's "no combat actions" boundary) — the table
              renders its header and empty rows only, never real data, same
              treatment as the blank header fields above. */}
          <table className={styles.table}>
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
          <fieldset className={styles.equipmentBox}>
            <legend>{t('characterReview.equipmentBoxTitle')}</legend>
            <textarea
              className={styles.equipmentTextarea}
              disabled
              aria-label={t('characterReview.equipmentBoxTitle')}
              placeholder={t('characterReview.headerNotTrackedPlaceholder')}
            />
            <div className={styles.currencyRow}>
              {(
                [
                  'currencyCPLabel',
                  'currencySPLabel',
                  'currencyEPLabel',
                  'currencyGPLabel',
                  'currencyPPLabel',
                ] as const
              ).map((key) => (
                <label key={key} className={styles.currencyField}>
                  {t(`characterReview.${key}`)}
                  <input
                    className={styles.headerBlankInput}
                    disabled
                    aria-label={t(`characterReview.${key}`)}
                  />
                </label>
              ))}
            </div>
          </fieldset>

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

          {/* REQ-029: TASK-054's four open-text fields, shown here for the
              first time — the creation form collected them but nothing
              displayed them before this task. Plain text like the features/
              background tables above: never part of the calculation basis,
              never overridable. */}
          <table className={styles.table}>
            <caption>{t('characterReview.personalityBlockTitle')}</caption>
            <tbody>
              <tr>
                <th>{t('characterReview.personalityTraitsLabel')}</th>
                <td>
                  {draft.personalityTraits || t('characterReview.personalityEmptyPlaceholder')}
                </td>
              </tr>
              <tr>
                <th>{t('characterReview.idealsLabel')}</th>
                <td>{draft.ideals || t('characterReview.personalityEmptyPlaceholder')}</td>
              </tr>
              <tr>
                <th>{t('characterReview.bondsLabel')}</th>
                <td>{draft.bonds || t('characterReview.personalityEmptyPlaceholder')}</td>
              </tr>
              <tr>
                <th>{t('characterReview.flawsLabel')}</th>
                <td>{draft.flaws || t('characterReview.personalityEmptyPlaceholder')}</td>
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
