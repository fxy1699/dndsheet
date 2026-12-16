import { useState } from 'react'
import { CharacterCreationForm } from './features/character-creation/CharacterCreationForm'
import { createDefaultDraft } from './features/character-creation/types'

function App() {
  const [draft, setDraft] = useState(createDefaultDraft())

  return <CharacterCreationForm value={draft} onChange={setDraft} />
}

export default App
