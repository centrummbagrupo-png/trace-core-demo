import { guardar, body, noCache } from './_store.js';
export default async function handler(req, res) {
  noCache(res);
  if (req.method !== 'POST') return res.status(405).end();
  try { const s = body(req); if (!s || !s.id) return res.status(400).json({ error: 'falta id' }); s.recibido = new Date().toISOString(); await guardar('sesiones', s.id, s); res.json({ ok: true }); }
  catch (e) { res.status(500).json({ error: String(e.message || e) }); }
}
