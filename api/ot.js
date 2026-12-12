import { guardar, body, noCache } from './_store.js';
export const config = { api: { bodyParser: { sizeLimit: '4mb' } } };
export default async function handler(req, res) {
  noCache(res);
  if (req.method !== 'POST') return res.status(405).end();
  try { const o = body(req); if (!o || !o.id) return res.status(400).json({ error: 'falta id' }); o._t = o._t || Date.now(); await guardar('ots', o.id, o); res.json({ ok: true, id: o.id }); }
  catch (e) { res.status(500).json({ error: String(e.message || e) }); }
}
