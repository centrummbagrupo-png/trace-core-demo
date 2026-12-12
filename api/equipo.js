import { guardar, body, noCache } from './_store.js';
export default async function handler(req, res) {
  noCache(res);
  if (req.method !== 'POST') return res.status(405).end();
  try { const e = body(req); if (!e || !e.cod) return res.status(400).json({ error: 'falta cod' }); await guardar('equipos', String(e.cod).toUpperCase().replace(/[^A-Z0-9._-]/g, '-'), e); res.json({ ok: true }); }
  catch (x) { res.status(500).json({ error: String(x.message || x) }); }
}
