import { human } from './ancestries/human'
import { dragonborn } from './ancestries/dragonborn'
import { dwarf } from './ancestries/dwarf'
import { elf } from './ancestries/elf'
import { gnome } from './ancestries/gnome'
import { halfElf } from './ancestries/half-elf'
import { halfOrc } from './ancestries/half-orc'
import { halfling } from './ancestries/halfling'
import { tiefling } from './ancestries/tiefling'
import { bard } from './classes/bard'
import { barbarian } from './classes/barbarian'
import { cleric } from './classes/cleric'
import { druid } from './classes/druid'
import { fighter } from './classes/fighter'
import { monk } from './classes/monk'
import { paladin } from './classes/paladin'
import { ranger } from './classes/ranger'
import { rogue } from './classes/rogue'
import { sorcerer } from './classes/sorcerer'
import { warlock } from './classes/warlock'
import { wizard } from './classes/wizard'
import { acolyte } from './backgrounds/acolyte'
import { noble } from './backgrounds/noble'
import type { Ancestry, Background, CharacterClass } from './types'

export {
  human,
  dragonborn,
  dwarf,
  elf,
  gnome,
  halfElf,
  halfOrc,
  halfling,
  tiefling,
  bard,
  barbarian,
  cleric,
  druid,
  fighter,
  monk,
  paladin,
  ranger,
  rogue,
  sorcerer,
  warlock,
  wizard,
  acolyte,
  noble,
}

// Catalogs and id lookups, used by the character creation form (TASK-014) to
// offer every open SRD 5.1 ancestry/class/background as a real choice
// instead of the PHASE-01 fixed combination.
export const ANCESTRIES: Ancestry[] = [
  human,
  dragonborn,
  dwarf,
  elf,
  gnome,
  halfElf,
  halfOrc,
  halfling,
  tiefling,
]

export const CLASSES: CharacterClass[] = [
  bard,
  barbarian,
  cleric,
  druid,
  fighter,
  monk,
  paladin,
  ranger,
  rogue,
  sorcerer,
  warlock,
  wizard,
]

export const BACKGROUNDS: Background[] = [acolyte, noble]

export const ANCESTRY_BY_ID: Record<string, Ancestry> = Object.fromEntries(
  ANCESTRIES.map((item) => [item.id, item]),
)

export const CLASS_BY_ID: Record<string, CharacterClass> = Object.fromEntries(
  CLASSES.map((item) => [item.id, item]),
)

export const BACKGROUND_BY_ID: Record<string, Background> = Object.fromEntries(
  BACKGROUNDS.map((item) => [item.id, item]),
)
