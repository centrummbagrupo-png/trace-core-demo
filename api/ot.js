import { cmd, body, noCache, okId } from './_db.js';
export const config = { api: { bodyParser: { sizeLimit: '4mb' } } };
export default async function handler(req, res) {
  noCache(res);
  if (req.method !== 'POST') return res.status(405).end();
  try { const o = body(req); if (!o || !okId(o.id)) return res.status(400).json({ error: 'id inválido' }); o._t = o._t || Date.now();
    const [, ver] = await cmd(['HSET', 'ots', o.id, JSON.stringify(o)], ['INCR', 'ver']); res.json({ ok: true, id: o.id, ver: String(ver) }); }
  catch (e) { res.status(500).json({ error: String(e.message || e) }); }
}
