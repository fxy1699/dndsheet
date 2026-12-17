import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CharacterCreationForm } from './features/character-creation/CharacterCreationForm'
import { createDefaultDraft } from './features/character-creation/types'
import { CharacterReview } from './features/character-review/CharacterReview'
import { LegalNotice } from './LegalNotice'
import { loadDraft, saveDraft } from './storage/characterDraft'

type Step = 'create' | 'review'

function App() {
  const { t } = useTranslation()
  const [draft, setDraft] = useState(() => loadDraft() ?? createDefaultDraft())
  const [step, setStep] = useState<Step>('create')

  useEffect(() => {
    saveDraft(draft)
  }, [draft])

  if (step === 'review') {
    return (
      <>
        <CharacterReview draft={draft} onDraftChange={setDraft} />
        <button type="button" onClick={() => setStep('create')}>
          {t('characterReview.backButton')}
        </button>
        <LegalNotice />
      </>
    )
  }

  return (
    <>
      <CharacterCreationForm value={draft} onChange={setDraft} />
      <button type="button" onClick={() => setStep('review')}>
        {t('characterCreation.reviewButton')}
      </button>
      <LegalNotice />
    </>
  )
}

export default App
