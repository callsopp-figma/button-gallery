import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import App from '../App'
import Ignition from './Ignition'

it('links to the standalone exhibit without altering the gallery collection', () => {
  render(<App />)
  expect(screen.getByRole('link', { name: 'Try the Ignition Switch' }).getAttribute('href')).toBe('/ignition/')
  expect(screen.getAllByRole('article')).toHaveLength(18)
})

it('engages and resets the ignition with the keyboard', async () => {
  const user = userEvent.setup()
  render(<Ignition />)
  const ignition = screen.getByRole('button', { name: 'Engage ignition' })
  expect(screen.getByRole('status').textContent).toBe('Standing by')
  ignition.focus()
  await user.keyboard(' ')
  expect(ignition.getAttribute('aria-pressed')).toBe('true')
  expect(screen.getByRole('status').textContent).toBe('Ignition engaged')
  await user.keyboard('{Enter}')
  expect(ignition.getAttribute('aria-pressed')).toBe('false')
  expect(screen.getByRole('status').textContent).toBe('Standing by')
  expect(screen.getByRole('link', { name: 'Back to Button Gallery' }).getAttribute('href')).toBe('../')
})
