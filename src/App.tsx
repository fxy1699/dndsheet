import { useEffect, useState } from 'react'
import { CharacterSheet } from './features/character-sheet/CharacterSheet'
import { createDefaultDraft } from './features/character-creation/types'
import { LegalNotice } from './LegalNotice'
import { loadDraft, saveDraft } from './storage/characterDraft'

// REQ-030 (PHASE-10): no more separate "create" / "review" steps — the sheet
// is always the same page, so there's nothing here to switch between
// anymore.
function App() {
  const [draft, setDraft] = useState(() => loadDraft() ?? createDefaultDraft())

  useEffect(() => {
    saveDraft(draft)
  }, [draft])

  return (
    <>
      <CharacterSheet value={draft} onChange={setDraft} />
      <LegalNotice />
    </>
  )
}

export default App
