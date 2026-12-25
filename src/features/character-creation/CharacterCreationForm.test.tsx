import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useState } from 'react'
import { CharacterCreationForm } from './CharacterCreationForm'
import { createDefaultDraft, type CharacterDraft } from './types'
import zhCNCommon from '../../i18n/locales/zh-CN/common.json'

function Harness({ initialDraft }: { initialDraft?: CharacterDraft } = {}) {
  const [draft, setDraft] = useState<CharacterDraft>(initialDraft ?? createDefaultDraft())
  return <CharacterCreationForm value={draft} onChange={setDraft} />
}

describe('CharacterCreationForm', () => {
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
    const checkboxes = screen.getAllByRole('checkbox')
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
    const checkboxes = screen.getAllByRole('checkbox')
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
    const dialog = screen.getByRole('dialog', { name: zhCNCommon.characterCreation.cantripsLabel })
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
    const dialog = screen.getByRole('dialog', { name: zhCNCommon.characterCreation.cantripsLabel })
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
