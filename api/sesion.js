import { cmd, body, noCache, okId } from './_db.js';
export default async function handler(req, res) {
  noCache(res);
  if (req.method !== 'POST') return res.status(405).end();
  try { const s = body(req); if (!s || !okId(s.id)) return res.status(400).json({ error: 'id inválido' }); s.recibido = new Date().toISOString();
    await cmd(['HSET', 'sesiones', s.id, JSON.stringify(s)]); res.json({ ok: true }); }
  catch (e) { res.status(500).json({ error: String(e.message || e) }); }
}
