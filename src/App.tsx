import { useEffect, useState } from 'react'
import { CharacterCreationForm } from './features/character-creation/CharacterCreationForm'
import { createDefaultDraft } from './features/character-creation/types'
import { loadDraft, saveDraft } from './storage/characterDraft'

function App() {
  const [draft, setDraft] = useState(() => loadDraft() ?? createDefaultDraft())

  useEffect(() => {
    saveDraft(draft)
  }, [draft])

  return <CharacterCreationForm value={draft} onChange={setDraft} />
}

export default App
