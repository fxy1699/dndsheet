// i18n infrastructure for PHASE-01. Only the zh-CN translation ships for now
// (confirmed PRD scope is Chinese-only); adding another language later means
// adding a resource bundle here, not changing call sites.
import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import zhCNCommon from './locales/zh-CN/common.json'

void i18next.use(initReactI18next).init({
  resources: {
    'zh-CN': { common: zhCNCommon },
  },
  lng: 'zh-CN',
  fallbackLng: 'zh-CN',
  defaultNS: 'common',
  interpolation: { escapeValue: false },
})

export default i18next
