import type { CharacterDraft } from '../features/character-creation/types'

// PHASE-01 only keeps one in-progress draft (REQ-006), not a multi-save
// system, so a single fixed key is enough.
const STORAGE_KEY = 'dndsheet:character-draft'

export function saveDraft(draft: CharacterDraft): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
  } catch (error) {
    console.error('Failed to save character draft', error)
  }
}

export function loadDraft(): CharacterDraft | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return null
    }
    const parsed: unknown = JSON.parse(raw)
    if (!isCharacterDraft(parsed)) {
      return null
    }
    // Drafts saved before REQ-007 (house-rule overrides) or REQ-008
    // (selectable ancestry/class) won't have these fields; default them to
    // the PHASE-01 fixed combination instead of rejecting the whole draft.
    // Drafts saved before REQ-013 (spell selection) won't have these fields
    // either; default to "nothing chosen yet" rather than rejecting the draft.
    // Drafts saved before REQ-015 (level 2~5) won't have `level`; default to
    // the level every earlier Phase was fixed at.
    // Drafts saved before REQ-017 had `chosenLevel1Spells` instead of the
    // renamed `chosenSpells` (REQ-017 merged all non-cantrip spell levels
    // into one combined pick); migrate the old field name forward.
    const legacy = parsed as CharacterDraft & { chosenLevel1Spells?: string[] }
    return {
      ...parsed,
      overrides: parsed.overrides ?? {},
      level: parsed.level ?? 1,
      ancestryId: parsed.ancestryId ?? 'human',
      // Drafts saved before REQ-025 (ancestry choice-type bonuses) won't
      // have these fields; default to "not chosen yet".
      chosenAbilityBonuses: parsed.chosenAbilityBonuses ?? [],
      chosenAncestrySkills: parsed.chosenAncestrySkills ?? [],
      // Drafts saved before REQ-026 (Expertise) won't have this field.
      chosenExpertiseSkills: parsed.chosenExpertiseSkills ?? [],
      // Drafts saved before REQ-027 (Metamagic) won't have this field.
      chosenMetamagicOptions: parsed.chosenMetamagicOptions ?? [],
      classId: parsed.classId ?? 'bard',
      // Drafts saved before REQ-021 (subclass selection) won't have this
      // field; default to "not chosen yet" rather than rejecting the draft.
      subclassId: parsed.subclassId ?? '',
      backgroundId: parsed.backgroundId ?? 'noble',
      // Drafts saved before REQ-023 (armor/shield selection) won't have
      // these fields either; default to "no armor, no shield".
      armorId: parsed.armorId ?? '',
      hasShield: parsed.hasShield ?? false,
      chosenCantrips: parsed.chosenCantrips ?? [],
      chosenSpells: parsed.chosenSpells ?? legacy.chosenLevel1Spells ?? [],
      // Drafts saved before REQ-016 (ASI) won't have this field either.
      abilityScoreImprovement: parsed.abilityScoreImprovement ?? [null, null],
      // Drafts saved before REQ-029 (alignment/personality block) won't have
      // these fields; default to "not filled in" (all empty).
      alignment: parsed.alignment ?? '',
      personalityTraits: parsed.personalityTraits ?? '',
      ideals: parsed.ideals ?? '',
      bonds: parsed.bonds ?? '',
      flaws: parsed.flaws ?? '',
    }
  } catch (error) {
    console.error('Failed to load character draft', error)
    return null
  }
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Failed to clear character draft', error)
  }
}

function isCharacterDraft(value: unknown): value is CharacterDraft {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const draft = value as Partial<CharacterDraft>
  return (
    (draft.ruleVersion === '2014' || draft.ruleVersion === '2024') &&
    typeof draft.baseAbilityScores === 'object' &&
    draft.baseAbilityScores !== null &&
    Array.isArray(draft.chosenSkills)
  )
}
