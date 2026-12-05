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
  it('serves html doc by id with .html extension', async () => {
    vault = createTempVault({
      'README.md': doc({ title: 'Workspace', type: 'project', status: 'active', project: 'vault' }),
      'alpha/reports/status.html': html,
    })
    server = await createServer({ root: vault.root, webDir: null, watch: false })

    const docRes = await server.app.inject({ method: 'GET', url: '/api/docs/alpha/reports/status.html' })
    console.log('doc html', docRes.statusCode, docRes.body)
    const open = await server.app.inject({ method: 'POST', url: '/api/open', payload: { id: 'alpha/reports/status.html' } })
    console.log('open html', open.statusCode, open.body)
    expect(docRes.statusCode).toBe(200)
  })
})
