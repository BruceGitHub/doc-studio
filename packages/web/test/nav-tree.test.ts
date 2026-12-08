import { describe, expect, it } from 'vitest'
import { ancestorPaths, visibleExpandedPaths } from '../src/components/NavTree'

describe('ancestorPaths', () => {
  it('returns every directory that contains a document', () => {
    expect(ancestorPaths('alpha/specs/checkout')).toEqual(['alpha', 'alpha/specs'])
  })

  it('returns nothing for a document at the vault root', () => {
    expect(ancestorPaths('README')).toEqual([])
  })

  it('ignores empty segments and handles deep paths', () => {
    expect(ancestorPaths('/ops/runbooks/deploy/')).toEqual(['ops', 'ops/runbooks'])
    expect(ancestorPaths('a/b/c/doc')).toEqual(['a', 'a/b', 'a/b/c'])
  })
})

describe('visibleExpandedPaths', () => {
  it('combines manual folders with the active document path', () => {
    expect([...visibleExpandedPaths(['beta', 'beta/notes'], 'alpha/specs/checkout')]).toEqual([
      '',
      'beta',
      'beta/notes',
      'alpha',
      'alpha/specs',
    ])
  })

  it('does not retain the previous document path after navigating away', () => {
    expect([...visibleExpandedPaths(['beta'], 'README')]).toEqual(['', 'beta'])
  })
})
