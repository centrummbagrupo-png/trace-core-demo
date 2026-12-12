import { cmd, body, noCache } from './_db.js';
export default async function handler(req, res) {
  noCache(res);
  if (req.method !== 'POST') return res.status(405).end();
  try { const e = body(req); if (!e || !e.cod) return res.status(400).json({ error: 'falta cod' }); const k = String(e.cod).toUpperCase().slice(0, 60);
    await cmd(['HSET', 'equipos', k, JSON.stringify(e)], ['INCR', 'ver']); res.json({ ok: true }); }
  catch (x) { res.status(500).json({ error: String(x.message || x) }); }
}
