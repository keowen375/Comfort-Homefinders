// Minimal chat service for React to call the Django backend API
export async function sendMessage(q) {
  const url = '/api/chat/'; // proxy or same origin in production
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ q }),
  });
  if (!res.ok) throw new Error('Network error: ' + res.status);
  return res.json();
}
