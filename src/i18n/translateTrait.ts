import zhCNCommon from './locales/zh-CN/common.json'

// Trait/feature text is freeform English sentences (from SRD 5.1 rule data),
// not a fixed enum like contentNames/skillNames, and some of it contains
// literal "." characters (e.g. "Darkvision (60 ft.)") that would break
// i18next's dot-based nested-key lookup if looked up via t(`traitTexts.${text}`).
// The resource JSON is read directly instead, matching the app's current
// zh-CN-only scope (see src/i18n/index.ts).
const TRAIT_TEXTS: Record<string, string> = zhCNCommon.traitTexts

export function translateTrait(text: string): string {
  return TRAIT_TEXTS[text] ?? text
}
