import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { WorkspaceBrand } from './WorkspaceBrand'

it('names the server once without creating another page heading', () => {
  const { container } = render(<WorkspaceBrand />)
  expect(screen.getByText('Eitny Server')).toBeVisible()
  expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  // The Eitny "e": its solid left half and the lighter right one.
  expect(container.querySelectorAll('svg path')).toHaveLength(2)
})
