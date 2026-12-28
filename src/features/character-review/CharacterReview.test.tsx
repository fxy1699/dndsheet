import { fireEvent, render, screen, within } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { createDefaultDraft, type CharacterDraft } from '../character-creation/types'
import { CharacterReview } from './CharacterReview'
import zhCNCommon from '../../i18n/locales/zh-CN/common.json'
import calculatedValueDisplayStyles from './CalculatedValueDisplay.module.css'
import reviewStyles from './CharacterReview.module.css'

function Harness({ initialDraft }: { initialDraft: CharacterDraft }) {
  const [draft, setDraft] = useState(initialDraft)
  return <CharacterReview draft={draft} onDraftChange={setDraft} />
}

const dexAbilityInputLabel = zhCNCommon.characterReview.abilityInputLabel.replace(
  '{{ability}}',
  'DEX',
)

describe('CharacterReview', () => {
  it('shows a calculated value together with its basis, not just the number', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
    }
    render(<Harness initialDraft={draft} />)

    // DEX final score is 15 (base 14 + human +1); its basis should be visible,
    // not just the final number. Ability scores render as boxes (TASK-055),
    // not table rows, so find the box via the editable input inside it.
    const dexBox = screen
      .getByLabelText(dexAbilityInputLabel)
      .closest(`.${reviewStyles.abilityBox}`)
    expect(dexBox?.textContent).toContain('基础值 +14')
    expect(dexBox?.textContent).toContain('人类 种族加成 +1')
  })

  it('marks proficient skills and saving throws', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
    }
    render(<Harness initialDraft={draft} />)

    const historyRow = screen.getByText(
      `${zhCNCommon.skillNames.History}${zhCNCommon.characterReview.proficientMarker}`,
    )
    expect(historyRow).toBeInTheDocument()
  })

  it('marks a manually overridden value and keeps the system result visible (REQ-007)', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
      chosenSkills: ['Performance', 'Insight', 'Arcana'],
    }
    render(<Harness initialDraft={draft} />)

    const dexInput = screen.getByLabelText(dexAbilityInputLabel) as HTMLInputElement
    expect(dexInput.value).toBe('15')

    fireEvent.change(dexInput, { target: { value: '18' } })

    const dexBox = dexInput.closest(`.${reviewStyles.abilityBox}`)
    expect(dexBox?.textContent).toContain('系统计算为 15')
  })

  it('clears the override and its marker when set back to the calculated value', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
    }
    render(<Harness initialDraft={draft} />)

    const dexInput = screen.getByLabelText(dexAbilityInputLabel) as HTMLInputElement
    fireEvent.change(dexInput, { target: { value: '18' } })
    fireEvent.change(dexInput, { target: { value: '15' } })

    const dexBox = dexInput.closest(`.${reviewStyles.abilityBox}`)
    expect(dexBox?.textContent).not.toContain('手动调整')
  })

  it('has a print-only plain-text duplicate of each value (REQ-005)', () => {
    // Printing a live <input> value is unreliable across browsers, so the
    // delivered sheet shows a plain-text duplicate that is only revealed by
    // the @media print rule, not by screen CSS.
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
    }
    render(<Harness initialDraft={draft} />)

    const dexInput = screen.getByLabelText(dexAbilityInputLabel)
    const dexBox = dexInput.closest(`.${reviewStyles.abilityBox}`)
    const printValue = dexBox?.querySelector(`.${calculatedValueDisplayStyles.printOnlyValue}`)
    expect(printValue?.textContent).toBe('15')
  })

  it('shows speed as a calculated value sourced from the selected ancestry (REQ-011)', () => {
    const draft: CharacterDraft = { ...createDefaultDraft(), ancestryId: 'dwarf' }
    render(<Harness initialDraft={draft} />)

    // Speed moved from a table row into a stat box (TASK-056), not a <tr>.
    const speedBox = screen
      .getByLabelText(zhCNCommon.characterReview.speedLabel)
      .closest(`.${reviewStyles.statBox}`)
    expect(speedBox?.textContent).toContain('25')
  })

  it('shows non-numeric ancestry traits and class features as plain Chinese text, not part of the calculation basis (REQ-011)', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      ancestryId: 'tiefling',
      classId: 'wizard',
    }
    render(<Harness initialDraft={draft} />)

    expect(
      screen.getByText(zhCNCommon.traitTexts['Hellish Resistance (resistance to fire damage)']),
    ).toBeInTheDocument()
    expect(screen.getByText(zhCNCommon.traitTexts['Arcane Recovery'])).toBeInTheDocument()
    // human (the default-sample ancestry) has no traits listed
    expect(
      screen.queryByText('Hellish Resistance (resistance to fire damage)'),
    ).not.toBeInTheDocument()
  })

  it('shows the spellcasting block with derived values for a caster class (REQ-009)', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      classId: 'wizard',
      baseAbilityScores: { STR: 10, DEX: 10, CON: 10, INT: 16, WIS: 10, CHA: 10 },
    }
    render(<Harness initialDraft={draft} />)

    const spellcastingTable = screen.getByRole('table', {
      name: zhCNCommon.characterReview.spellcastingTitle,
    })
    expect(spellcastingTable).toBeInTheDocument()
    const abilityRow = Array.from(spellcastingTable.querySelectorAll('tr')).find((row) =>
      row.textContent?.startsWith(zhCNCommon.characterReview.spellcastingAbilityLabel),
    )
    expect(abilityRow?.textContent).toContain('INT')
  })

  it('shows chosen cantrips and spells in the spellcasting block (REQ-013/REQ-014/REQ-017)', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      chosenCantrips: ['mage-hand', 'light'],
      chosenSpells: ['healing-word', 'sleep'],
    }
    render(<Harness initialDraft={draft} />)

    const spellcastingTable = screen.getByRole('table', {
      name: zhCNCommon.characterReview.spellcastingTitle,
    })
    expect(
      within(spellcastingTable).getByText(zhCNCommon.spellNames['Mage Hand']),
    ).toBeInTheDocument()
    expect(within(spellcastingTable).getByText(zhCNCommon.spellNames.Light)).toBeInTheDocument()
    // Non-cantrip spells show their level alongside the name (REQ-017: the
    // list can now mix 1st~3rd-level spells, unlike the cantrip-only list).
    expect(
      within(spellcastingTable).getByText(`${zhCNCommon.spellNames['Healing Word']}（1 环）`),
    ).toBeInTheDocument()
    expect(
      within(spellcastingTable).getByText(`${zhCNCommon.spellNames.Sleep}（1 环）`),
    ).toBeInTheDocument()
  })

  it('hides the spellcasting block for a non-caster and for paladin/ranger at level 1 (REQ-009)', () => {
    for (const classId of ['fighter', 'paladin', 'ranger']) {
      const draft: CharacterDraft = { ...createDefaultDraft(), classId }
      const { unmount } = render(<Harness initialDraft={draft} />)
      expect(
        screen.queryByRole('table', { name: zhCNCommon.characterReview.spellcastingTitle }),
      ).not.toBeInTheDocument()
      unmount()
    }
  })

  it('lays out ability scores, saving throws/skills, combat stats and features in separate zones (REQ-010)', () => {
    render(<Harness initialDraft={createDefaultDraft()} />)

    const sheet = document.querySelector(`.${reviewStyles.sheet}`)
    expect(sheet).toBeInTheDocument()
    const columns = sheet?.querySelectorAll(`.${reviewStyles.column}`) ?? []
    expect(columns).toHaveLength(4)

    // Ability scores render as a heading (TASK-055's box layout, no table),
    // the rest still render as table captions — both count as "the zone's
    // title" for this check.
    const titles = Array.from(
      sheet?.querySelectorAll(`caption, .${reviewStyles.sectionTitle}`) ?? [],
    ).map((element) => element.textContent)
    expect(titles).toEqual(
      expect.arrayContaining([
        zhCNCommon.characterReview.abilityScoresTitle,
        zhCNCommon.characterReview.savingThrowsTitle,
        zhCNCommon.characterReview.skillsTitle,
        zhCNCommon.characterReview.combatStatsTitle,
        zhCNCommon.characterReview.featuresTitle,
      ]),
    )
  })

  describe('header strip (TASK-055/REQ-029)', () => {
    it('shows class/level, background, race and alignment from the draft', () => {
      const draft: CharacterDraft = {
        ...createDefaultDraft(),
        level: 3,
        alignment: 'chaotic-good',
      }
      render(<Harness initialDraft={draft} />)

      expect(screen.getByText('吟游诗人·3 级')).toBeInTheDocument()
      expect(screen.getByText(zhCNCommon.contentNames.Noble)).toBeInTheDocument()
      expect(screen.getByText(zhCNCommon.contentNames.Human)).toBeInTheDocument()
      expect(screen.getByText(zhCNCommon.alignments['chaotic-good'])).toBeInTheDocument()
    })

    it('shows the unselected placeholder when no alignment is chosen', () => {
      render(<Harness initialDraft={createDefaultDraft()} />)
      expect(
        screen.getByText(zhCNCommon.characterReview.headerUnselectedPlaceholder),
      ).toBeInTheDocument()
    })

    it('renders character name/player name/experience points as disabled, always-empty fields', () => {
      render(<Harness initialDraft={createDefaultDraft()} />)

      const nameInput = screen.getByLabelText(
        zhCNCommon.characterReview.headerCharacterNameLabel,
      ) as HTMLInputElement
      const playerInput = screen.getByLabelText(
        zhCNCommon.characterReview.headerPlayerNameLabel,
      ) as HTMLInputElement
      const xpInput = screen.getByLabelText(
        zhCNCommon.characterReview.headerExperienceLabel,
      ) as HTMLInputElement

      for (const input of [nameInput, playerInput, xpInput]) {
        expect(input).toBeDisabled()
        expect(input.value).toBe('')
      }
    })
  })

  describe('combat stats column (TASK-056/REQ-029)', () => {
    it('shows proficiency bonus as its own calculated value', () => {
      const draft: CharacterDraft = { ...createDefaultDraft(), level: 5 }
      render(<Harness initialDraft={draft} />)

      const profBonusInput = screen.getByLabelText(
        zhCNCommon.characterReview.proficiencyBonusLabel,
      ) as HTMLInputElement
      // Level 5 -> ceil(5/4)+1 = 3.
      expect(profBonusInput.value).toBe('3')
    })

    it('shows hit dice derived from the class hit die and level', () => {
      const draft: CharacterDraft = { ...createDefaultDraft(), classId: 'fighter', level: 3 }
      render(<Harness initialDraft={draft} />)
      expect(screen.getByText('3d10')).toBeInTheDocument()
    })

    it('renders inspiration, current/temporary HP, death saves and equipment as disabled placeholders', () => {
      render(<Harness initialDraft={createDefaultDraft()} />)

      const inspiration = screen.getByLabelText(
        zhCNCommon.characterReview.inspirationLabel,
      ) as HTMLInputElement
      expect(inspiration).toBeDisabled()
      expect(inspiration.checked).toBe(false)

      const currentHP = screen.getByLabelText(
        zhCNCommon.characterReview.currentHPLabel,
      ) as HTMLInputElement
      const tempHP = screen.getByLabelText(
        zhCNCommon.characterReview.tempHPLabel,
      ) as HTMLInputElement
      expect(currentHP).toBeDisabled()
      expect(tempHP).toBeDisabled()

      expect(
        screen.getByRole('group', { name: zhCNCommon.characterReview.deathSavesLabel }),
      ).toBeInTheDocument()

      const equipmentTextarea = screen.getByLabelText(
        zhCNCommon.characterReview.equipmentBoxTitle,
      ) as HTMLTextAreaElement
      expect(equipmentTextarea).toBeDisabled()
    })

    it('renders an empty attacks & spellcasting table (no weapon data modeled)', () => {
      render(<Harness initialDraft={createDefaultDraft()} />)
      const attacksTable = screen.getByRole('table', {
        name: zhCNCommon.characterReview.attacksSpellcastingTitle,
      })
      expect(
        within(attacksTable).getByText(zhCNCommon.characterReview.attacksNameHeader),
      ).toBeInTheDocument()
      expect(
        within(attacksTable)
          .queryAllByRole('cell')
          .every((cell) => cell.textContent === ''),
      ).toBe(true)
    })
  })

  describe('personality block (TASK-057/REQ-029)', () => {
    it('shows the four personality fields filled in on the creation form', () => {
      const draft: CharacterDraft = {
        ...createDefaultDraft(),
        personalityTraits: '乐观开朗',
        ideals: '自由至上',
        bonds: '师父的教诲',
        flaws: '容易冲动',
      }
      render(<Harness initialDraft={draft} />)

      const personalityTable = screen.getByRole('table', {
        name: zhCNCommon.characterReview.personalityBlockTitle,
      })
      expect(within(personalityTable).getByText('乐观开朗')).toBeInTheDocument()
      expect(within(personalityTable).getByText('自由至上')).toBeInTheDocument()
      expect(within(personalityTable).getByText('师父的教诲')).toBeInTheDocument()
      expect(within(personalityTable).getByText('容易冲动')).toBeInTheDocument()
    })

    it('shows a placeholder for any of the four fields left blank', () => {
      render(<Harness initialDraft={createDefaultDraft()} />)

      const personalityTable = screen.getByRole('table', {
        name: zhCNCommon.characterReview.personalityBlockTitle,
      })
      expect(
        within(personalityTable).getAllByText(
          zhCNCommon.characterReview.personalityEmptyPlaceholder,
        ),
      ).toHaveLength(4)
    })
  })

  it('shows background details (tool proficiencies, languages, equipment, feature) for the default background (REQ-020)', () => {
    render(<Harness initialDraft={createDefaultDraft()} />) // default background is Noble

    const detailsTable = screen.getByRole('table', {
      name: zhCNCommon.characterReview.backgroundDetailsTitle,
    })
    expect(
      within(detailsTable).getByText(zhCNCommon.traitTexts['one type of gaming set']),
    ).toBeInTheDocument()
    expect(
      within(detailsTable).getByText(
        zhCNCommon.characterReview.languageCountValue.replace('{{count}}', '1'),
      ),
    ).toBeInTheDocument()
    expect(
      within(detailsTable).getByText(zhCNCommon.traitTexts['a signet ring']),
    ).toBeInTheDocument()
    expect(
      within(detailsTable).getByText(new RegExp(zhCNCommon.traitTexts['Position of Privilege'])),
    ).toBeInTheDocument()
  })

  it('shows background details for a new PHASE-05 background (Sage) with no tool proficiencies', () => {
    const draft: CharacterDraft = { ...createDefaultDraft(), backgroundId: 'sage' }
    render(<Harness initialDraft={draft} />)

    const detailsTable = screen.getByRole('table', {
      name: zhCNCommon.characterReview.backgroundDetailsTitle,
    })
    expect(within(detailsTable).getByText(zhCNCommon.characterReview.noTraits)).toBeInTheDocument()
    expect(
      within(detailsTable).getByText(
        zhCNCommon.characterReview.languageCountValue.replace('{{count}}', '2'),
      ),
    ).toBeInTheDocument()
  })

  it('shows the chosen subclass name in the features table (REQ-022)', () => {
    const draft: CharacterDraft = {
      ...createDefaultDraft(),
      classId: 'cleric',
      subclassId: 'knowledge-domain',
    }
    render(<Harness initialDraft={draft} />)

    const featuresTable = screen.getByRole('table', {
      name: zhCNCommon.characterReview.featuresTitle,
    })
    expect(
      within(featuresTable).getByText(zhCNCommon.contentNames['Knowledge Domain']),
    ).toBeInTheDocument()
  })

  it('shows "无" for the subclass row when none is chosen yet (REQ-022)', () => {
    render(<Harness initialDraft={createDefaultDraft()} />) // default class is bard, no subclass yet

    const subclassRow = screen
      .getAllByRole('row')
      .find((row) => row.textContent?.startsWith(zhCNCommon.characterReview.subclassLabel))
    expect(subclassRow?.textContent).toBe(
      zhCNCommon.characterReview.subclassLabel + zhCNCommon.characterReview.noTraits,
    )
  })

  it('has a visible print button that calls window.print()', () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => undefined)
    render(<Harness initialDraft={createDefaultDraft()} />)

    fireEvent.click(screen.getByRole('button', { name: zhCNCommon.characterReview.printButton }))

    expect(printSpy).toHaveBeenCalledOnce()
    printSpy.mockRestore()
  })
})
