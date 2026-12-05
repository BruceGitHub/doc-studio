import { describe, expect, it } from 'vitest'
import { isWatchableDocument } from '../src/watcher.js'

describe('isWatchableDocument', () => {
  it('watches Markdown and standalone HTML documents', () => {
    expect(isWatchableDocument('notes/plan.md')).toBe(true)
    expect(isWatchableDocument('reports/status.markdown')).toBe(true)
    expect(isWatchableDocument('reports/status.html')).toBe(true)
    expect(isWatchableDocument('reports/status.htm')).toBe(true)
    expect(isWatchableDocument('reports/status.pdf')).toBe(false)
  })
})
