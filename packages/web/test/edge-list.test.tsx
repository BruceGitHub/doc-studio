import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import type { EdgeDTO } from '@docstudio/core'
import { EdgeList } from '../src/components/EdgeList'

const edge: EdgeDTO = {
  kind: 'untyped',
  target: '../notes/runbook.md',
  label: 'Runbook',
  line: 4,
  source: 'inline',
  external: false,
  resolved: true,
  anchor: null,
  direction: 'out',
  doc: {
    id: 'alpha/notes/runbook',
    path: 'alpha/notes/runbook.md',
    title: 'Runbook',
    type: 'note',
    status: 'active',
    project: 'alpha',
    tags: [],
    updatedAt: '2026-01-01T00:00:00.000Z',
    mtimeMs: 0,
    unread: false,
  },
}

describe('EdgeList', () => {
  it('keeps untyped links without rendering their technical label', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <EdgeList edges={[edge]} />
      </MemoryRouter>,
    )

    expect(html).toContain('Runbook')
    expect(html).not.toContain('>untyped<')
  })
})
