import { useTranslation } from 'react-i18next'
import styles from './App.module.css'

function App() {
  const { t } = useTranslation()

  return (
    <div className={styles.placeholder}>
      <p>{t('app.placeholder')}</p>
    </div>
  )
}

export default App
