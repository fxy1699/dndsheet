import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Spell } from '../../rules/types'
import styles from './SpellDrawer.module.css'

interface SpellDrawerProps {
  title: string
  spells: Spell[]
  count: number
  selected: string[]
  onChange: (next: string[]) => void
}

// REQ-014: spell selection uses a centered modal overlay (filter buttons + a
// checkbox list, no free-text search), the first overlay UI in this project
// — every other selection (ancestry/class/background/skills) is laid out
// directly on the page instead. Originally a bottom-anchored drawer
// (modeled after Daggerheart's card drawer); switched to a centered dialog
// after trying both — the component/file name kept its original "Drawer"
// name to avoid an unrelated rename.
export function SpellDrawer({ title, spells, count, selected, onChange }: SpellDrawerProps) {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [schoolFilter, setSchoolFilter] = useState<string>('all')

  const schools = Array.from(new Set(spells.map((spell) => spell.school))).sort()
  const visibleSpells =
    schoolFilter === 'all' ? spells : spells.filter((spell) => spell.school === schoolFilter)

  function toggle(id: string) {
    const isSelected = selected.includes(id)
    if (isSelected) {
      onChange(selected.filter((s) => s !== id))
      return
    }
    if (selected.length >= count) {
      return
    }
    onChange([...selected, id])
  }

  return (
    <div className={styles.container}>
      <button type="button" onClick={() => setIsOpen(true)}>
        {title} ({selected.length}/{count})
      </button>

      {isOpen ? (
        <div className={styles.overlay}>
          <div className={styles.drawer} role="dialog" aria-label={title}>
            <div className={styles.header}>
              <span>
                {title} ({selected.length}/{count})
              </span>
              <button type="button" onClick={() => setIsOpen(false)}>
                {t('characterCreation.spellDrawerClose')}
              </button>
            </div>

            <div className={styles.filterRow}>
              <button
                type="button"
                className={schoolFilter === 'all' ? styles.filterActive : undefined}
                onClick={() => setSchoolFilter('all')}
              >
                {t('characterCreation.spellFilterAll')} ({spells.length})
              </button>
              {schools.map((school) => (
                <button
                  key={school}
                  type="button"
                  className={schoolFilter === school ? styles.filterActive : undefined}
                  onClick={() => setSchoolFilter(school)}
                >
                  {t(`spellSchools.${school}`)} (
                  {spells.filter((spell) => spell.school === school).length})
                </button>
              ))}
            </div>

            <ul className={styles.spellList}>
              {visibleSpells.map((spell) => {
                const checked = selected.includes(spell.id)
                const disabled = !checked && selected.length >= count
                return (
                  <li key={spell.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={disabled}
                        onChange={() => toggle(spell.id)}
                      />
                      {t(`spellNames.${spell.name}`)}
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  )
}
