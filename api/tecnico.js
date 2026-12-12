import { cmd, body, noCache } from './_db.js';
export default async function handler(req, res) {
  noCache(res);
  if (req.method !== 'POST') return res.status(405).end();
  try { const b = body(req); const n = String(b.nombre || '').trim().slice(0, 80); if (!n) return res.status(400).json({ error: 'falta nombre' });
    const [nuevo] = await cmd(['HSETNX', 'tecnicos', n.toLowerCase(), JSON.stringify({ nombre: n, desde: new Date().toISOString() })]);
    if (nuevo) await cmd(['INCR', 'ver']); res.json({ ok: true }); }
  catch (e) { res.status(500).json({ error: String(e.message || e) }); }
}
