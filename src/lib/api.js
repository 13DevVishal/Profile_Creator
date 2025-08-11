const API_BASE = 'https://reqres.in'; // force mock API
const API_KEY  = '';                  // no key
const MOCK     = false;               // mock mode off

export async function createUser(payload) {
  const res = await fetch('https://reqres.in/api/users', {   // HARD-CODED URL
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || 'Request failed');
  }
  return res.json();
}
