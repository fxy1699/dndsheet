import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import zhCNCommon from './i18n/locales/zh-CN/common.json'

describe('App', () => {
  it('renders the placeholder text', () => {
    render(<App />)
    expect(screen.getByText(zhCNCommon.app.placeholder)).toBeInTheDocument()
  })
})
