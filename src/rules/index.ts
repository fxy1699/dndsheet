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
import { pathOfTheBerserker } from './subclasses/path-of-the-berserker'
import { totemWarrior } from './subclasses/totem-warrior'
import { collegeOfLore } from './subclasses/college-of-lore'
import { collegeOfValor } from './subclasses/college-of-valor'
import { circleOfTheLand } from './subclasses/circle-of-the-land'
import { circleOfTheMoon } from './subclasses/circle-of-the-moon'
import { champion } from './subclasses/champion'
import { battleMaster } from './subclasses/battle-master'
import { wayOfTheOpenHand } from './subclasses/way-of-the-open-hand'
import { wayOfShadow } from './subclasses/way-of-shadow'
import { hunter } from './subclasses/hunter'
import { beastMaster } from './subclasses/beast-master'
import { thief } from './subclasses/thief'
import { assassin } from './subclasses/assassin'
import { wildMagic } from './subclasses/wild-magic'
import { evocation } from './subclasses/evocation'
import { abjuration } from './subclasses/abjuration'
import { conjuration } from './subclasses/conjuration'
import { divination } from './subclasses/divination'
import { enchantment } from './subclasses/enchantment'
import { illusion } from './subclasses/illusion'
import { necromancy } from './subclasses/necromancy'
import { transmutation } from './subclasses/transmutation'
import { knowledgeDomain } from './subclasses/knowledge-domain'
import { lightDomain } from './subclasses/light-domain'
import { natureDomain } from './subclasses/nature-domain'
import { tempestDomain } from './subclasses/tempest-domain'
import { trickeryDomain } from './subclasses/trickery-domain'
import { warDomain } from './subclasses/war-domain'
import { theArchfey } from './subclasses/the-archfey'
import { theGreatOldOne } from './subclasses/the-great-old-one'
import { oathOfDevotion } from './subclasses/oath-of-devotion'
import { oathOfTheAncients } from './subclasses/oath-of-the-ancients'
import { oathOfVengeance } from './subclasses/oath-of-vengeance'
import { wayOfTheFourElements } from './subclasses/way-of-the-four-elements'
import { eldritchKnight } from './subclasses/eldritch-knight'
import { arcaneTrickster } from './subclasses/arcane-trickster'
import { padded } from './armors/padded'
import { leather } from './armors/leather'
import { studdedLeather } from './armors/studded-leather'
import { hide } from './armors/hide'
import { chainShirt } from './armors/chain-shirt'
import { scaleMail } from './armors/scale-mail'
import { breastplate } from './armors/breastplate'
import { halfPlate } from './armors/half-plate'
import { ringMail } from './armors/ring-mail'
import { chainMail } from './armors/chain-mail'
import { splint } from './armors/splint'
import { plate } from './armors/plate'
import type { Ancestry, Armor, Background, CharacterClass, Subclass } from './types'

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
  pathOfTheBerserker,
  totemWarrior,
  collegeOfLore,
  collegeOfValor,
  circleOfTheLand,
  circleOfTheMoon,
  champion,
  battleMaster,
  wayOfTheOpenHand,
  wayOfShadow,
  hunter,
  beastMaster,
  thief,
  assassin,
  wildMagic,
  evocation,
  abjuration,
  conjuration,
  divination,
  enchantment,
  illusion,
  necromancy,
  transmutation,
  knowledgeDomain,
  lightDomain,
  natureDomain,
  tempestDomain,
  trickeryDomain,
  warDomain,
  theArchfey,
  theGreatOldOne,
  oathOfDevotion,
  oathOfTheAncients,
  oathOfVengeance,
  wayOfTheFourElements,
  eldritchKnight,
  arcaneTrickster,
  padded,
  leather,
  studdedLeather,
  hide,
  chainShirt,
  scaleMail,
  breastplate,
  halfPlate,
  ringMail,
  chainMail,
  splint,
  plate,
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

// REQ-021/REQ-022: every 2014 PHB subclass this project has modeled so far
// — TASK-038 (Cleric/Sorcerer/Warlock's level-1 SRD subclass, migrated out
// of those classes' own feature lists), TASK-039 (every non-spell-involving
// subclass for the other 9 classes, including their own SRD defaults that
// were never actually modeled as data before this Phase), and TASK-040
// (Cleric's remaining 6 Domains, Warlock's remaining 2 Patrons, all 3
// Paladin Oaths, Monk's Way of the Four Elements, and the two subclasses
// that graft real spellcasting onto non-caster classes — Fighter's
// Eldritch Knight, Rogue's Arcane Trickster).
export const SUBCLASSES: Subclass[] = [
  lifeDomain,
  draconicBloodline,
  theFiend,
  pathOfTheBerserker,
  totemWarrior,
  collegeOfLore,
  collegeOfValor,
  circleOfTheLand,
  circleOfTheMoon,
  champion,
  battleMaster,
  wayOfTheOpenHand,
  wayOfShadow,
  hunter,
  beastMaster,
  thief,
  assassin,
  wildMagic,
  evocation,
  abjuration,
  conjuration,
  divination,
  enchantment,
  illusion,
  necromancy,
  transmutation,
  knowledgeDomain,
  lightDomain,
  natureDomain,
  tempestDomain,
  trickeryDomain,
  warDomain,
  theArchfey,
  theGreatOldOne,
  oathOfDevotion,
  oathOfTheAncients,
  oathOfVengeance,
  wayOfTheFourElements,
  eldritchKnight,
  arcaneTrickster,
]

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

// REQ-023: the full 2014 SRD 5.1 light/medium/heavy armor table.
export const ARMORS: Armor[] = [
  padded,
  leather,
  studdedLeather,
  hide,
  chainShirt,
  scaleMail,
  breastplate,
  halfPlate,
  ringMail,
  chainMail,
  splint,
  plate,
]

export const ARMOR_BY_ID: Record<string, Armor> = Object.fromEntries(
  ARMORS.map((item) => [item.id, item]),
)

// REQ-024: a shield is a flat, stackable +2 AC bonus, not an Armor (it
// doesn't touch Dexterity at all and can be combined with any armor).
export const SHIELD_AC_BONUS = 2

// REQ-023: which armor categories (plus shields) a class's armorProficiencies
// text actually grants, used to filter the armor/shield selection down to
// what the class can wear. `armorProficiencies` is free-text (e.g. "all
// armor", "light armor", "shields") rather than a structured field, since
// REQ-011 only ever needed it for display before this Phase.
export function armorCategoriesForClass(characterClass: CharacterClass): {
  light: boolean
  medium: boolean
  heavy: boolean
  shield: boolean
} {
  const text = characterClass.armorProficiencies.join(' ')
  const hasAll = text.includes('all armor')
  return {
    light: hasAll || text.includes('light armor'),
    medium: hasAll || text.includes('medium armor'),
    heavy: hasAll || text.includes('heavy armor'),
    shield: text.includes('shields'),
  }
}

export function armorsForClass(characterClass: CharacterClass): Armor[] {
  const categories = armorCategoriesForClass(characterClass)
  return ARMORS.filter((armor) => categories[armor.category])
}
