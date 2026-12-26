export async function saveEnquiry(enquiry, { url, key, request = fetch }) {
  if (!url || !key) throw new Error('Enquiry storage is not configured.')

  const response = await request(`${url.replace(/\/$/, '')}/rest/v1/enquiries`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(enquiry),
  })

  if (!response.ok) throw new Error(`Enquiry storage returned ${response.status}.`)
}
