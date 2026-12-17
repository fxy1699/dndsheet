import { useTranslation } from 'react-i18next'
import styles from './LegalNotice.module.css'

// ADR-0001 requires this notice wherever the product (including the printed
// sheet, which carries Fan Content Policy material) is shown or delivered.
export function LegalNotice() {
  const { t } = useTranslation()
  return <footer className={styles.notice}>{t('app.legalNotice')}</footer>
}
