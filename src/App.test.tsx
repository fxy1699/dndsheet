import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the placeholder text', () => {
    render(<App />)
    expect(screen.getByText('面团车卡器 · PHASE-01 项目骨架')).toBeInTheDocument()
  })
})
