import { afterAll, describe, expect, it } from 'vitest'
import { createServer, type ServerHandle } from '../src/index.js'
import { createTempVault, doc, type TempVault } from '../../core/test/helpers.js'

let server: ServerHandle | null = null
let vault: TempVault | null = null

afterAll(async () => {
  await server?.close()
  vault?.cleanup()
})

const html = [
  '<!doctype html>',
  '<html><head><title>Status report</title>',
  '<meta name="docstudio-type" content="review" />',
  '<meta name="docstudio-status" content="open" />',
  '</head><body><h1>Status report</h1><p>All good.</p></body></html>',
].join('')

describe('html documents', () => {
  it('indexes and serves html docs', async () => {
    vault = createTempVault({
      'README.md': doc({ title: 'Workspace', type: 'project', status: 'active', project: 'vault' }),
      'alpha/reports/status.html': html,
    })
    server = await createServer({ root: vault.root, webDir: null, watch: false })

    const meta = await server.app.inject({ method: 'GET', url: '/api/meta' })
    console.log('meta', meta.statusCode, meta.body)

    const tree = await server.app.inject({ method: 'GET', url: '/api/tree' })
    console.log('tree', tree.statusCode, tree.body)

    const docRes = await server.app.inject({ method: 'GET', url: '/api/docs/alpha/reports/status' })
    console.log('doc', docRes.statusCode, docRes.body)

    expect(docRes.statusCode).toBe(200)
  })
})
