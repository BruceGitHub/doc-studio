import type { DocRecord, DocSummaryDTO, Edge, EdgeDTO, Issue, IssueDTO, Vault } from '@docstudio/core'
import type { StudioState } from './state.js'

/**
 * A document is unread when it has never been opened, or when its on-disk
 * revision differs from the revision that was opened. Comparing revisions
 * instead of wall-clock times avoids false unread states for future-dated
 * files from Git, sync services, or network filesystems.
 */
export function isUnread(doc: DocRecord, state: StudioState): boolean {
  const seen = state.seen[doc.id]
  if (!seen) return true
  if (typeof seen === 'object') {
    return seen.mtimeMs !== doc.mtimeMs || seen.size !== doc.size
  }

  // State written before revision tracking used a timestamp. Keep its existing
  // meaning until the document is opened again, at which point it is upgraded.
  const seenAt = Date.parse(seen)
  return Number.isNaN(seenAt) || doc.mtimeMs > seenAt
}

export function toSummary(doc: DocRecord, state: StudioState): DocSummaryDTO {
  return {
    id: doc.id,
    path: doc.path,
    title: doc.title,
    type: doc.type,
    status: doc.status,
    project: doc.project,
    tags: doc.tags,
    updatedAt: doc.updatedAt,
    mtimeMs: doc.mtimeMs,
    unread: isUnread(doc, state),
  }
}

export function toEdge(
  edge: Edge,
  direction: 'out' | 'in',
  vault: Vault,
  state: StudioState,
): EdgeDTO {
  const otherId = direction === 'out' ? edge.to : edge.from
  const other = otherId ? vault.getDoc(otherId) : null
  return {
    kind: edge.kind,
    target: edge.target,
    label: edge.label,
    line: edge.line,
    source: edge.source,
    external: edge.external,
    resolved: edge.resolved,
    anchor: edge.anchor,
    brokenAnchor: edge.brokenAnchor,
    direction,
    doc: other ? toSummary(other, state) : null,
  }
}

export function toIssue(
  issue: Issue,
  vault: Vault,
  state: StudioState,
): IssueDTO | null {
  const doc = vault.getDoc(issue.docId)
  if (!doc) return null
  return {
    kind: issue.kind,
    severity: issue.severity,
    doc: toSummary(doc, state),
    message: issue.message,
    ...(issue.line ? { line: issue.line } : {}),
  }
}
