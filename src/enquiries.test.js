import assert from 'node:assert/strict'
import test from 'node:test'
import { saveEnquiry } from './enquiries.js'

test('saves an enquiry using the public insert API without requesting a response body', async () => {
  const enquiry = { name: 'Test Visitor', privacy_agreed: true }
  let call
  await saveEnquiry(enquiry, {
    url: 'https://example.supabase.co/',
    key: 'public-key',
    request: async (url, options) => {
      call = { url, options }
      return { ok: true }
    },
  })

  assert.equal(call.url, 'https://example.supabase.co/rest/v1/enquiries')
  assert.equal(call.options.method, 'POST')
  assert.equal(call.options.headers.Prefer, 'return=minimal')
  assert.deepEqual(JSON.parse(call.options.body), enquiry)
})

test('reports configuration, server and network failures', async () => {
  await assert.rejects(saveEnquiry({}, { url: '', key: '' }), /not configured/)
  await assert.rejects(saveEnquiry({}, {
    url: 'https://example.supabase.co', key: 'public-key',
    request: async () => ({ ok: false, status: 403 }),
  }), /403/)
  await assert.rejects(saveEnquiry({}, {
    url: 'https://example.supabase.co', key: 'public-key',
    request: async () => { throw new Error('Network failed') },
  }), /Network failed/)
})
