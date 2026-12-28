import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { HelpMenu } from './HelpMenu'

it('links to the project on GitHub and dismisses without activating the background', () => {
  const close = vi.fn(),
    outside = vi.fn()
  render(
    <>
      <button onClick={outside}>Background</button>
      <HelpMenu onClose={close} onCommands={vi.fn()} onSetup={vi.fn()} />
    </>
  )
  expect(screen.getByRole('dialog').parentElement).toHaveClass('modal-shade')
  expect(screen.getAllByRole('link')).toHaveLength(1)
  expect(screen.getByRole('link', { name: 'New GitHub issue' })).toHaveAttribute(
    'href',
    'https://github.com/EitnyAi/EitnyServer/issues/new'
  )
  fireEvent.click(screen.getByRole('button', { name: 'Background' }))
  expect(close).toHaveBeenCalledOnce()
  expect(outside).not.toHaveBeenCalled()
})
