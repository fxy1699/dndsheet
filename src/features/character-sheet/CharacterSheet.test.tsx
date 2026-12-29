import { fireEvent, render, screen, within } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { createDefaultDraft, type CharacterDraft } from '../character-creation/types'
import calculatedValueDisplayStyles from '../character-review/CalculatedValueDisplay.module.css'
import { CharacterSheet } from './CharacterSheet'
import reviewStyles from './CharacterSheet.sheet.module.css'
import zhCNCommon from '../../i18n/locales/zh-CN/common.json'

function Harness({ initialDraft }: { initialDraft?: CharacterDraft } = {}) {
  const [draft, setDraft] = useState<CharacterDraft>(initialDraft ?? createDefaultDraft())
  return <CharacterSheet value={draft} onChange={setDraft} />
}

const dexAbilityInputLabel = zhCNCommon.characterReview.abilityInputLabel.replace(
  '{{ability}}',
  'DEX',
)

// REQ-030 (PHASE-10, TASK-060): merged from the former
// CharacterCreationForm.test.tsx and CharacterReview.test.tsx — both now
// render on the same page via CharacterSheet. The "personality block" describe
// from the old CharacterReview.test.tsx is intentionally not carried over: the
// review-only readback table it tested was deleted as part of the merge (the
// personality textareas in the form section are themselves the final display,
// per TASK-059's design spec), so "updates the draft when the four
// personality text fields are filled in" below is the only remaining coverage
// for that data, and it's sufficient — there's nothing left to separately
// display.
describe('CharacterSheet', () => {
  describe('form controls', () => {
    it('defaults to the PHASE-01 sample combination and level 1', () => {
      render(<Harness />)
      expect(screen.getByRole('combobox', { name: '种族' })).toHaveValue('human')
      expect(screen.getByRole('combobox', { name: '职业' })).toHaveValue('bard')
      expect(screen.getByRole('combobox', { name: '背景' })).toHaveValue('noble')
      expect(screen.getByRole('combobox', { name: '等级' })).toHaveValue('1')
    })

    it('offers levels 1~5 as real choices (REQ-015)', () => {
      render(<Harness />)
      const levelSelect = screen.getByRole('combobox', { name: '等级' })
      const levelOptions = Array.from(levelSelect.querySelectorAll('option')).map(
        (option) => option.textContent,
      )
      expect(levelOptions).toEqual(['1', '2', '3', '4', '5'])

      fireEvent.change(levelSelect, { target: { value: '3' } })
      expect(levelSelect).toHaveValue('3')
    })

    it('hides the ASI section below level 4 (REQ-016)', () => {
      render(<Harness />)
      expect(screen.queryByRole('group', { name: '属性加值提升（ASI）' })).not.toBeInTheDocument()
    })

    it('shows two ASI point pickers at level 4 and lets each pick an ability', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '4' } })
      const asiGroup = screen.getByRole('group', { name: '属性加值提升（ASI）' })
      const pointSelects = within(asiGroup).getAllByRole('combobox')
      expect(pointSelects).toHaveLength(2)

      fireEvent.change(pointSelects[0], { target: { value: 'STR' } })
      fireEvent.change(pointSelects[1], { target: { value: 'STR' } }) // same ability twice = +2
      expect(pointSelects[0]).toHaveValue('STR')
      expect(pointSelects[1]).toHaveValue('STR')
    })

    it('shows and clears the "still need to pick" hint as ASI points are assigned', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '4' } })
      expect(screen.getByText('还需要分配 2 点属性加值')).toBeInTheDocument()

      const asiGroup = screen.getByRole('group', { name: '属性加值提升（ASI）' })
      const pointSelects = within(asiGroup).getAllByRole('combobox')
      fireEvent.change(pointSelects[0], { target: { value: 'STR' } })
      fireEvent.change(pointSelects[1], { target: { value: 'DEX' } })
      expect(screen.queryByText(/还需要分配/)).not.toBeInTheDocument()
    })

    it('disables an ability option in the other slot once picking it would exceed the 20 cap', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '4' } })
      // Human gives +1 to every ability; base 18 -> final 19 before ASI, so a
      // second +1 on top of a first would reach 20 (fine) but a third point
      // would exceed it. Push STR to 19 (base 18) so one ASI point is still
      // fine but using STR for *both* slots (+2) would reach 21 and must be
      // blocked on the second slot once the first already picked STR.
      fireEvent.change(screen.getByLabelText('STR'), { target: { value: '18' } })

      const asiGroup = screen.getByRole('group', { name: '属性加值提升（ASI）' })
      const pointSelects = within(asiGroup).getAllByRole('combobox')
      fireEvent.change(pointSelects[0], { target: { value: 'STR' } })

      const strOptionInSecondSelect = within(pointSelects[1]).getByRole('option', { name: 'STR' })
      expect(strOptionInSecondSelect).toBeDisabled()
    })

    it('resets ASI picks when the level drops back below 4', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '4' } })
      const firstSelects = within(
        screen.getByRole('group', { name: '属性加值提升（ASI）' }),
      ).getAllByRole('combobox')
      fireEvent.change(firstSelects[0], { target: { value: 'STR' } })

      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '2' } })
      expect(screen.queryByRole('group', { name: '属性加值提升（ASI）' })).not.toBeInTheDocument()

      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '4' } })
      const secondSelects = within(
        screen.getByRole('group', { name: '属性加值提升（ASI）' }),
      ).getAllByRole('combobox')
      expect(secondSelects[0]).toHaveValue('')
    })

    it('offers all 9 SRD ancestries and 12 SRD classes as real choices (REQ-008)', () => {
      render(<Harness />)
      const ancestryOptions = screen
        .getByRole('combobox', { name: '种族' })
        .querySelectorAll('option')
      const classOptions = screen.getByRole('combobox', { name: '职业' }).querySelectorAll('option')
      expect(ancestryOptions).toHaveLength(9)
      expect(classOptions).toHaveLength(12)
      expect(screen.getByText(zhCNCommon.contentNames.Dragonborn)).toBeInTheDocument()
      expect(screen.getByText(zhCNCommon.contentNames.Wizard)).toBeInTheDocument()
    })

    it('disables the 2024 rule version option (REQ-001/REQ-003)', () => {
      render(<Harness />)
      const option2024 = screen.getByRole('option', { name: /2024/ })
      expect(option2024).toBeDisabled()
    })

    it('caps the bard skill choice at 3', () => {
      render(<Harness />)
      const checkboxes = within(screen.getByRole('group', { name: '技能熟练' })).getAllByRole(
        'checkbox',
      )
      fireEvent.click(checkboxes[0])
      fireEvent.click(checkboxes[1])
      fireEvent.click(checkboxes[2])
      expect(screen.getByText(/3\/3/)).toBeInTheDocument()
      // a 4th choice should stay disabled rather than selectable
      expect(checkboxes[3]).toBeDisabled()
    })

    it('does not let the background-granted skills be chosen again', () => {
      render(<Harness />)
      expect(
        screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.History }),
      ).not.toBeInTheDocument()
      expect(
        screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.Persuasion }),
      ).not.toBeInTheDocument()
    })

    it('switching class resets the skill choice to fit the new class (REQ-008)', () => {
      render(<Harness />)
      const checkboxes = within(screen.getByRole('group', { name: '技能熟练' })).getAllByRole(
        'checkbox',
      )
      fireEvent.click(checkboxes[0])
      expect(screen.getByText(/1\/3/)).toBeInTheDocument()

      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'wizard' },
      })

      expect(screen.getByText(/0\/2/)).toBeInTheDocument()
    })

    it('switching background updates the granted skills and reopens background-granted options', () => {
      render(<Harness />)
      expect(
        screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.Religion }),
      ).toBeInTheDocument()

      fireEvent.change(screen.getByRole('combobox', { name: '背景' }), {
        target: { value: 'acolyte' },
      })

      expect(
        screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.History }),
      ).toBeInTheDocument()
      expect(
        screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.Religion }),
      ).not.toBeInTheDocument()
    })

    it('shows spell selection drawers for a spellcasting class with the expected counts (REQ-013/REQ-014)', () => {
      render(<Harness />)
      // default class/level is level 1 Bard: 2 cantrips, 4 known spells
      expect(screen.getByRole('button', { name: /选择戏法.*0\/2/ })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /选择法术.*0\/4/ })).toBeInTheDocument()
    })

    it('lets the player pick spells from the cantrip drawer up to the allowed count', () => {
      render(<Harness />)
      fireEvent.click(screen.getByRole('button', { name: /选择戏法/ }))
      const dialog = screen.getByRole('dialog', {
        name: zhCNCommon.characterCreation.cantripsLabel,
      })
      const checkboxes = within(dialog).getAllByRole('checkbox')
      fireEvent.click(checkboxes[0])
      fireEvent.click(checkboxes[1])
      expect(within(dialog).getByText(/2\/2/)).toBeInTheDocument()
      // a 3rd cantrip should stay disabled rather than selectable
      expect(checkboxes[2]).toBeDisabled()
    })

    it('does not show a spell section for a non-spellcasting class', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'fighter' },
      })
      expect(screen.queryByRole('button', { name: /选择戏法/ })).not.toBeInTheDocument()
    })

    it('switching class resets the spell choice to fit the new class (REQ-013)', () => {
      render(<Harness />)
      fireEvent.click(screen.getByRole('button', { name: /选择戏法/ }))
      const dialog = screen.getByRole('dialog', {
        name: zhCNCommon.characterCreation.cantripsLabel,
      })
      fireEvent.click(within(dialog).getAllByRole('checkbox')[0])
      fireEvent.click(
        within(dialog).getByRole('button', { name: zhCNCommon.characterCreation.spellDrawerClose }),
      )
      expect(screen.getByRole('button', { name: /选择戏法.*1\/2/ })).toBeInTheDocument()

      // sorcerer has a different cantrip count (4) from bard (2)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'sorcerer' },
      })

      expect(screen.getByRole('button', { name: /选择戏法.*0\/4/ })).toBeInTheDocument()
    })

    it('hides the spell section for a half-caster (Paladin) below character level 2 (REQ-017)', () => {
      const draft = { ...createDefaultDraft(), classId: 'paladin', level: 1 }
      render(<Harness initialDraft={draft} />)
      expect(screen.queryByRole('button', { name: /选择法术/ })).not.toBeInTheDocument()
    })

    it('shows the spell section for a half-caster (Paladin) once character level reaches 2 (REQ-017)', () => {
      const draft = { ...createDefaultDraft(), classId: 'paladin', level: 2 }
      render(<Harness initialDraft={draft} />)
      // Paladin has no cantrips at all, only the combined spells pool. Default
      // ability scores (10 + human's +1) give a CHA modifier of 0, so prepared
      // = floor(2 / 2) + 0 = 1.
      expect(screen.queryByRole('button', { name: /选择戏法/ })).not.toBeInTheDocument()
      expect(screen.getByRole('button', { name: /选择法术.*0\/1/ })).toBeInTheDocument()
    })

    it('increases a known-caster’s required spell count as character level rises (REQ-017)', () => {
      const draft = { ...createDefaultDraft(), level: 1 } // bard
      render(<Harness initialDraft={draft} />)
      expect(screen.getByRole('button', { name: /选择法术.*0\/4/ })).toBeInTheDocument()

      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '2' } })
      expect(screen.getByRole('button', { name: /选择法术.*0\/5/ })).toBeInTheDocument()
    })

    it('offers higher-level spells once character level opens them up, filtered out below that level (REQ-017)', () => {
      const draft = { ...createDefaultDraft(), classId: 'wizard', level: 1 }
      render(<Harness initialDraft={draft} />)
      fireEvent.click(screen.getByRole('button', { name: /选择法术/ }))
      const dialogAtLevel1 = screen.getByRole('dialog', {
        name: zhCNCommon.characterCreation.spellsLabel,
      })
      // Fireball is a 3rd-level spell, not selectable at character level 1.
      expect(
        within(dialogAtLevel1).queryByText(zhCNCommon.spellNames.Fireball),
      ).not.toBeInTheDocument()
      fireEvent.click(
        within(dialogAtLevel1).getByRole('button', {
          name: zhCNCommon.characterCreation.spellDrawerClose,
        }),
      )

      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '5' } })
      fireEvent.click(screen.getByRole('button', { name: /选择法术/ }))
      const dialogAtLevel5 = screen.getByRole('dialog', {
        name: zhCNCommon.characterCreation.spellsLabel,
      })
      expect(within(dialogAtLevel5).getByText(zhCNCommon.spellNames.Fireball)).toBeInTheDocument()
    })

    it('does not show a subclass selector at level 1 for a class chosen at level 3 (bard) (REQ-021)', () => {
      render(<Harness />)
      expect(screen.queryByRole('combobox', { name: '子职业' })).not.toBeInTheDocument()
    })

    it('shows a subclass selector offering all 7 Divine Domains for cleric (REQ-021/REQ-022)', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'cleric' },
      })
      const subclassSelect = screen.getByRole('combobox', { name: '子职业' })
      const options = Array.from(subclassSelect.querySelectorAll('option')).map(
        (option) => option.textContent,
      )
      expect(options).toHaveLength(8) // placeholder + 7 domains
      expect(options).toContain(zhCNCommon.contentNames['Life Domain'])
    })

    it('does not show the ancestry choice-bonus fields for the default ancestry (human) (REQ-025)', () => {
      render(<Harness />)
      expect(screen.queryByRole('group', { name: '种族选择类属性加成' })).not.toBeInTheDocument()
      expect(screen.queryByRole('group', { name: '种族选择类技能熟练' })).not.toBeInTheDocument()
    })

    it('shows the ability bonus and skill choice fields for half-elf, excluding CHA from the ability options (REQ-025, closes BUG-001)', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '种族' }), {
        target: { value: 'half-elf' },
      })
      const abilityGroup = screen.getByRole('group', { name: '种族选择类属性加成' })
      const slots = within(abilityGroup).getAllByRole('combobox')
      expect(slots).toHaveLength(2)
      expect(within(slots[0]).queryByRole('option', { name: 'CHA' })).not.toBeInTheDocument()

      expect(screen.getByRole('group', { name: '种族选择类技能熟练' })).toBeInTheDocument()
    })

    it('enforces distinct ability picks across the two half-elf bonus slots', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '种族' }), {
        target: { value: 'half-elf' },
      })
      const abilityGroup = screen.getByRole('group', { name: '种族选择类属性加成' })
      const slots = within(abilityGroup).getAllByRole('combobox')
      fireEvent.change(slots[0], { target: { value: 'STR' } })
      const strOptionInSecondSlot = within(slots[1]).getByRole('option', { name: 'STR' })
      expect(strOptionInSecondSlot).toBeDisabled()
    })

    it('caps the half-elf skill choice at 2 and excludes background-granted skills', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '种族' }), {
        target: { value: 'half-elf' },
      })
      // default background is Noble (History/Persuasion already granted)
      expect(
        screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.History }),
      ).not.toBeInTheDocument()

      const skillGroup = screen.getByRole('group', { name: '种族选择类技能熟练' })
      const checkboxes = within(skillGroup).getAllByRole('checkbox')
      fireEvent.click(checkboxes[0])
      fireEvent.click(checkboxes[1])
      expect(within(skillGroup).getByText(/2\/2/)).toBeInTheDocument()
      expect(checkboxes[2]).toBeDisabled()
    })

    it('resets the ancestry choice-bonus picks when switching ancestry (REQ-025)', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '种族' }), {
        target: { value: 'half-elf' },
      })
      const abilityGroup = screen.getByRole('group', { name: '种族选择类属性加成' })
      fireEvent.change(within(abilityGroup).getAllByRole('combobox')[0], {
        target: { value: 'STR' },
      })

      fireEvent.change(screen.getByRole('combobox', { name: '种族' }), {
        target: { value: 'human' },
      })
      expect(screen.queryByRole('group', { name: '种族选择类属性加成' })).not.toBeInTheDocument()

      fireEvent.change(screen.getByRole('combobox', { name: '种族' }), {
        target: { value: 'half-elf' },
      })
      const freshSlots = within(
        screen.getByRole('group', { name: '种族选择类属性加成' }),
      ).getAllByRole('combobox')
      expect(freshSlots[0]).toHaveValue('')
    })

    it('does not show the Expertise section for the default class/level (bard at level 1) (REQ-026)', () => {
      render(<Harness />)
      expect(screen.queryByRole('group', { name: '专精' })).not.toBeInTheDocument()
    })

    it('shows the Expertise section for rogue (available from level 1), offering only proficient skills', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'rogue' },
      })
      // default background (Noble) already grants History/Persuasion, so the
      // section is visible immediately, offering just those two skills.
      const expertiseGroup = screen.getByRole('group', { name: '专精' })
      expect(
        within(expertiseGroup).getByRole('checkbox', { name: zhCNCommon.skillNames.History }),
      ).toBeInTheDocument()
      expect(
        within(expertiseGroup).queryByRole('checkbox', { name: zhCNCommon.skillNames.Stealth }),
      ).not.toBeInTheDocument()

      const skillsFieldset = screen.getByRole('group', { name: '技能熟练' })
      fireEvent.click(
        within(skillsFieldset).getByRole('checkbox', { name: zhCNCommon.skillNames.Stealth }),
      )
      expect(
        within(screen.getByRole('group', { name: '专精' })).getByRole('checkbox', {
          name: zhCNCommon.skillNames.Stealth,
        }),
      ).toBeInTheDocument()
    })

    it('caps Expertise at 2 picks and prunes a pick that is no longer proficient', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'rogue' },
      })
      const skillsFieldset = screen.getByRole('group', { name: '技能熟练' })
      const stealthClassCheckbox = within(skillsFieldset).getByRole('checkbox', {
        name: zhCNCommon.skillNames.Stealth,
      })
      const acrobaticsClassCheckbox = within(skillsFieldset).getByRole('checkbox', {
        name: zhCNCommon.skillNames.Acrobatics,
      })
      fireEvent.click(stealthClassCheckbox)
      fireEvent.click(acrobaticsClassCheckbox)

      const expertiseGroup = screen.getByRole('group', { name: '专精' })
      const stealthExpertiseCheckbox = within(expertiseGroup).getByRole('checkbox', {
        name: zhCNCommon.skillNames.Stealth,
      })
      const acrobaticsExpertiseCheckbox = within(expertiseGroup).getByRole('checkbox', {
        name: zhCNCommon.skillNames.Acrobatics,
      })
      fireEvent.click(stealthExpertiseCheckbox)
      fireEvent.click(acrobaticsExpertiseCheckbox)
      expect(within(expertiseGroup).getByText(/2\/2/)).toBeInTheDocument()

      // uncheck the class skill backing one Expertise pick — it should
      // disappear from Expertise too, not linger as an invisible used-up slot
      fireEvent.click(stealthClassCheckbox)
      expect(
        within(screen.getByRole('group', { name: '专精' })).getByText(/1\/2/),
      ).toBeInTheDocument()
    })

    it('does not show the Metamagic section for the default class/level (bard) (REQ-027)', () => {
      render(<Harness />)
      expect(screen.queryByRole('group', { name: '超魔法' })).not.toBeInTheDocument()
    })

    it('shows the Metamagic section only once sorcerer reaches level 3, offering all 8 options', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'sorcerer' },
      })
      expect(screen.queryByRole('group', { name: '超魔法' })).not.toBeInTheDocument()

      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '3' } })
      const metamagicGroup = screen.getByRole('group', { name: '超魔法' })
      expect(within(metamagicGroup).getAllByRole('checkbox')).toHaveLength(8)
    })

    it('caps Metamagic at 2 picks and shows/clears the incomplete hint', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'sorcerer' },
      })
      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '3' } })
      const metamagicGroup = screen.getByRole('group', { name: '超魔法' })
      expect(screen.getByText('还需选择 2 项超魔法选项')).toBeInTheDocument()

      const checkboxes = within(metamagicGroup).getAllByRole('checkbox')
      fireEvent.click(checkboxes[0])
      fireEvent.click(checkboxes[1])
      expect(within(metamagicGroup).getByText(/2\/2/)).toBeInTheDocument()
      expect(checkboxes[2]).toBeDisabled()
      expect(screen.queryByText('还需选择 2 项超魔法选项')).not.toBeInTheDocument()
    })

    it('resets Metamagic picks when switching class or dropping below level 3', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'sorcerer' },
      })
      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '3' } })
      fireEvent.click(
        within(screen.getByRole('group', { name: '超魔法' })).getAllByRole('checkbox')[0],
      )

      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '2' } })
      expect(screen.queryByRole('group', { name: '超魔法' })).not.toBeInTheDocument()

      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '3' } })
      const freshCheckboxes = within(screen.getByRole('group', { name: '超魔法' })).getAllByRole(
        'checkbox',
      )
      expect(freshCheckboxes.every((box) => !(box as HTMLInputElement).checked)).toBe(true)
    })

    it('resets the subclass choice when switching class (REQ-021)', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'cleric' },
      })
      fireEvent.change(screen.getByRole('combobox', { name: '子职业' }), {
        target: { value: 'life-domain' },
      })
      expect(screen.getByRole('combobox', { name: '子职业' })).toHaveValue('life-domain')

      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'sorcerer' },
      })
      expect(screen.getByRole('combobox', { name: '子职业' })).toHaveValue('')
    })

    it('shows and clears the "pick a subclass" hint as the selection is made (REQ-021)', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'cleric' },
      })
      expect(screen.getByText('请选择子职业')).toBeInTheDocument()

      fireEvent.change(screen.getByRole('combobox', { name: '子职业' }), {
        target: { value: 'life-domain' },
      })
      expect(screen.queryByText('请选择子职业')).not.toBeInTheDocument()
    })

    it('offers only the armor the class is proficient with, plus "无护甲" always (REQ-023)', () => {
      render(<Harness />) // default class is bard: light armor only
      const armorSelect = screen.getByRole('combobox', { name: '护甲' })
      const options = Array.from(armorSelect.querySelectorAll('option')).map(
        (option) => option.textContent,
      )
      expect(options).toEqual([
        '无护甲',
        zhCNCommon.contentNames.Padded,
        zhCNCommon.contentNames.Leather,
        zhCNCommon.contentNames['Studded Leather'],
      ])
    })

    it('offers no armor options for a class with no armor proficiency (wizard), only "无护甲" (REQ-023)', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'wizard' },
      })
      const armorSelect = screen.getByRole('combobox', { name: '护甲' })
      const options = Array.from(armorSelect.querySelectorAll('option')).map(
        (option) => option.textContent,
      )
      expect(options).toEqual(['无护甲'])
    })

    it('shows the shield checkbox only for a class proficient with shields (REQ-023)', () => {
      render(<Harness />) // default class is bard: not proficient with shields
      expect(screen.queryByRole('checkbox', { name: '持盾' })).not.toBeInTheDocument()

      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'cleric' },
      })
      expect(screen.getByRole('checkbox', { name: '持盾' })).toBeInTheDocument()
    })

    it('resets the armor/shield choice when switching class (REQ-023)', () => {
      render(<Harness />)
      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'cleric' },
      })
      fireEvent.change(screen.getByRole('combobox', { name: '护甲' }), {
        target: { value: 'chain-shirt' },
      })
      fireEvent.click(screen.getByRole('checkbox', { name: '持盾' }))
      expect(screen.getByRole('combobox', { name: '护甲' })).toHaveValue('chain-shirt')
      expect(screen.getByRole('checkbox', { name: '持盾' })).toBeChecked()

      fireEvent.change(screen.getByRole('combobox', { name: '职业' }), {
        target: { value: 'wizard' },
      })
      expect(screen.getByRole('combobox', { name: '护甲' })).toHaveValue('')
      expect(screen.queryByRole('checkbox', { name: '持盾' })).not.toBeInTheDocument()
    })

    it('prunes a chosen spell that is no longer available after the level drops (REQ-017)', () => {
      const draft = {
        ...createDefaultDraft(),
        classId: 'wizard',
        level: 5,
        chosenSpells: ['fireball'],
      }
      render(<Harness initialDraft={draft} />)
      expect(screen.getByRole('button', { name: /选择法术.*1\// })).toBeInTheDocument()

      fireEvent.change(screen.getByRole('combobox', { name: '等级' }), { target: { value: '1' } })
      expect(screen.getByRole('button', { name: /选择法术.*0\// })).toBeInTheDocument()
    })

    describe('alignment and personality block (TASK-054/REQ-029)', () => {
      it('defaults alignment to unselected and offers all 9 options', () => {
        render(<Harness />)
        const alignmentSelect = screen.getByRole('combobox', { name: '阵营' })
        expect(alignmentSelect).toHaveValue('')
        expect(within(alignmentSelect).getAllByRole('option')).toHaveLength(10)
      })

      it('updates the draft when an alignment is picked', () => {
        render(<Harness />)
        fireEvent.change(screen.getByRole('combobox', { name: '阵营' }), {
          target: { value: 'chaotic-good' },
        })
        expect(screen.getByRole('combobox', { name: '阵营' })).toHaveValue('chaotic-good')
      })

      it('updates the draft when the four personality text fields are filled in', () => {
        render(<Harness />)
        fireEvent.change(screen.getByLabelText('性格特质'), { target: { value: '乐观' } })
        fireEvent.change(screen.getByLabelText('理想'), { target: { value: '自由' } })
        fireEvent.change(screen.getByLabelText('羁绊'), { target: { value: '师父' } })
        fireEvent.change(screen.getByLabelText('缺点'), { target: { value: '冲动' } })
        expect(screen.getByLabelText('性格特质')).toHaveValue('乐观')
        expect(screen.getByLabelText('理想')).toHaveValue('自由')
        expect(screen.getByLabelText('羁绊')).toHaveValue('师父')
        expect(screen.getByLabelText('缺点')).toHaveValue('冲动')
      })
    })
  })

  describe('calculated sheet section', () => {
    it('shows a calculated value together with its basis, not just the number', () => {
      const draft: CharacterDraft = {
        ...createDefaultDraft(),
        baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
        chosenSkills: ['Performance', 'Insight', 'Arcana'],
      }
      render(<Harness initialDraft={draft} />)

      // DEX final score is 15 (base 14 + human +1); its basis should be visible,
      // not just the final number. Ability scores render as boxes, not table
      // rows, so find the box via the editable input inside it.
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

      // Ability scores render as a heading (no table), the rest still render
      // as table captions — both count as "the zone's title" for this check.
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

    describe('header strip (REQ-029/REQ-031)', () => {
      it('shows class/level/background/race/alignment as selects with the draft values (TASK-061)', () => {
        const draft: CharacterDraft = {
          ...createDefaultDraft(),
          level: 3,
          alignment: 'chaotic-good',
        }
        render(<Harness initialDraft={draft} />)

        // REQ-031: these are now the same selects the "form controls" tests
        // exercise, relocated into the header strip — not read-only spans.
        expect(screen.getByRole('combobox', { name: '等级' })).toHaveValue('3')
        expect(screen.getByRole('combobox', { name: '职业' })).toHaveValue('bard')
        expect(screen.getByRole('combobox', { name: '背景' })).toHaveValue('noble')
        expect(screen.getByRole('combobox', { name: '种族' })).toHaveValue('human')
        expect(screen.getByRole('combobox', { name: '阵营' })).toHaveValue('chaotic-good')
      })

      it('shows the unselected placeholder option when no alignment is chosen', () => {
        render(<Harness initialDraft={createDefaultDraft()} />)
        expect(screen.getByRole('combobox', { name: '阵营' })).toHaveValue('')
        expect(
          screen.getByRole('option', { name: zhCNCommon.characterCreation.alignmentPlaceholder }),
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

    describe('combat stats column (REQ-029)', () => {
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
      expect(
        within(detailsTable).getByText(zhCNCommon.characterReview.noTraits),
      ).toBeInTheDocument()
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

    it('shows the print button only after entering preview mode, and it calls window.print()', () => {
      const printSpy = vi.spyOn(window, 'print').mockImplementation(() => undefined)
      render(<Harness initialDraft={createDefaultDraft()} />)

      expect(
        screen.queryByRole('button', { name: zhCNCommon.characterReview.printButton }),
      ).not.toBeInTheDocument()
      fireEvent.click(
        screen.getByRole('button', { name: zhCNCommon.characterCreation.enterPreviewButton }),
      )
      fireEvent.click(screen.getByRole('button', { name: zhCNCommon.characterReview.printButton }))

      expect(printSpy).toHaveBeenCalledOnce()
      printSpy.mockRestore()
    })

    describe('delivery/preview mode (TASK-063/REQ-030)', () => {
      it('replaces selects, checkboxes and text inputs with plain text once in preview mode', () => {
        const draft: CharacterDraft = {
          ...createDefaultDraft(),
          classId: 'fighter',
          chosenSkills: ['Athletics', 'Intimidation'],
          personalityTraits: '沉默寡言',
        }
        render(<Harness initialDraft={draft} />)

        fireEvent.click(
          screen.getByRole('button', { name: zhCNCommon.characterCreation.enterPreviewButton }),
        )

        expect(screen.queryByRole('combobox', { name: '职业' })).not.toBeInTheDocument()
        expect(screen.getByText(zhCNCommon.contentNames.Fighter)).toBeInTheDocument()
        expect(screen.queryByLabelText('STR', { exact: true })).not.toBeInTheDocument()
        expect(
          screen.queryByRole('checkbox', { name: zhCNCommon.skillNames.Athletics }),
        ).not.toBeInTheDocument()
        expect(
          screen.getByText(
            `${zhCNCommon.skillNames.Athletics}、${zhCNCommon.skillNames.Intimidation}`,
          ),
        ).toBeInTheDocument()
        expect(screen.queryByLabelText('性格特质')).not.toBeInTheDocument()
        expect(screen.getByText(/沉默寡言/)).toBeInTheDocument()
      })

      it('restores every control when returning to edit mode', () => {
        render(<Harness />)
        fireEvent.click(
          screen.getByRole('button', { name: zhCNCommon.characterCreation.enterPreviewButton }),
        )
        fireEvent.click(
          screen.getByRole('button', { name: zhCNCommon.characterCreation.exitPreviewButton }),
        )

        expect(screen.getByRole('combobox', { name: '职业' })).toBeInTheDocument()
        expect(screen.getByLabelText('STR', { exact: true })).toBeInTheDocument()
        expect(
          screen.queryByRole('button', { name: zhCNCommon.characterReview.printButton }),
        ).not.toBeInTheDocument()
      })

      it('keeps the calculated values and overrides visible as read-only text in preview mode', () => {
        const draft: CharacterDraft = {
          ...createDefaultDraft(),
          baseAbilityScores: { STR: 12, DEX: 14, CON: 13, INT: 10, WIS: 8, CHA: 15 },
        }
        render(<Harness initialDraft={draft} />)
        fireEvent.click(
          screen.getByRole('button', { name: zhCNCommon.characterCreation.enterPreviewButton }),
        )

        expect(
          screen.queryByLabelText(
            zhCNCommon.characterReview.abilityInputLabel.replace('{{ability}}', 'DEX'),
          ),
        ).not.toBeInTheDocument()
        const dexBreakdown = screen.getByText(/基础值 \+14/)
        expect(dexBreakdown.parentElement?.textContent).toContain('15')
      })
    })

    describe('completeness no longer blocks any action (REQ-032)', () => {
      it('keeps the print button enabled and clickable on a completely blank draft', () => {
        const blankDraft: CharacterDraft = {
          ...createDefaultDraft(),
          baseAbilityScores: { STR: NaN, DEX: NaN, CON: NaN, INT: NaN, WIS: NaN, CHA: NaN },
        }
        const printSpy = vi.spyOn(window, 'print').mockImplementation(() => undefined)
        render(<Harness initialDraft={blankDraft} />)

        fireEvent.click(
          screen.getByRole('button', { name: zhCNCommon.characterCreation.enterPreviewButton }),
        )
        const printButton = screen.getByRole('button', {
          name: zhCNCommon.characterReview.printButton,
        })
        expect(printButton).toBeEnabled()
        fireEvent.click(printButton)
        expect(printSpy).toHaveBeenCalledOnce()
        printSpy.mockRestore()
      })

      it('shows a placeholder instead of NaN everywhere once every ability score is cleared', () => {
        render(<Harness />)
        for (const key of ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']) {
          fireEvent.change(screen.getByLabelText(key, { exact: true }), { target: { value: '' } })
        }

        expect(screen.queryByText(/NaN/)).not.toBeInTheDocument()
        const modifierBadges = Array.from(
          document.querySelectorAll(`.${reviewStyles.abilityBoxModifier}`),
        ).map((el) => el.textContent)
        expect(modifierBadges).toEqual(
          Array(6).fill(zhCNCommon.characterReview.missingValuePlaceholder),
        )
      })
    })
  })
})
