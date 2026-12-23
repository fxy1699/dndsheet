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
import { charlatan } from './backgrounds/charlatan'
import { criminal } from './backgrounds/criminal'
import { entertainer } from './backgrounds/entertainer'
import { folkHero } from './backgrounds/folk-hero'
import { guildArtisan } from './backgrounds/guild-artisan'
import { hermit } from './backgrounds/hermit'
import { noble } from './backgrounds/noble'
import { outlander } from './backgrounds/outlander'
import { sage } from './backgrounds/sage'
import { sailor } from './backgrounds/sailor'
import { soldier } from './backgrounds/soldier'
import { urchin } from './backgrounds/urchin'
import { lifeDomain } from './subclasses/life-domain'
import { draconicBloodline } from './subclasses/draconic-bloodline'
import { theFiend } from './subclasses/the-fiend'
import type { Ancestry, Background, CharacterClass, Subclass } from './types'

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
  charlatan,
  criminal,
  entertainer,
  folkHero,
  guildArtisan,
  hermit,
  noble,
  outlander,
  sage,
  sailor,
  soldier,
  urchin,
  lifeDomain,
  draconicBloodline,
  theFiend,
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

// REQ-019: all 13 2014 PHB standard backgrounds (Acolyte is also SRD 5.1
// open content; the other 12 are used under the Fan Content Policy).
export const BACKGROUNDS: Background[] = [
  acolyte,
  charlatan,
  criminal,
  entertainer,
  folkHero,
  guildArtisan,
  hermit,
  noble,
  outlander,
  sage,
  sailor,
  soldier,
  urchin,
]

// REQ-021: subclasses available so far. Cleric/Sorcerer/Warlock each have
// their one SRD 5.1 subclass (migrated out of their class's own feature
// lists); the other 9 classes' subclasses are added incrementally by
// TASK-039/TASK-040.
export const SUBCLASSES: Subclass[] = [lifeDomain, draconicBloodline, theFiend]

export const ANCESTRY_BY_ID: Record<string, Ancestry> = Object.fromEntries(
  ANCESTRIES.map((item) => [item.id, item]),
)

export const CLASS_BY_ID: Record<string, CharacterClass> = Object.fromEntries(
  CLASSES.map((item) => [item.id, item]),
)

export const BACKGROUND_BY_ID: Record<string, Background> = Object.fromEntries(
  BACKGROUNDS.map((item) => [item.id, item]),
)

export const SUBCLASS_BY_ID: Record<string, Subclass> = Object.fromEntries(
  SUBCLASSES.map((item) => [item.id, item]),
)

export function subclassesForClass(classId: string): Subclass[] {
  return SUBCLASSES.filter((subclass) => subclass.classId === classId)
}
