import { put, list, del } from '@vercel/blob';
const okId = s => typeof s === 'string' && /^[A-Za-z0-9._-]{1,60}$/.test(s);
export async function guardar(col, id, obj) {
  if (!okId(id)) throw new Error('id inválido');
  await put(`${col}/${id}/${Date.now()}.json`, JSON.stringify(obj), { access: 'public', addRandomSuffix: true, contentType: 'application/json' });
}
export async function leerTodo(col) {
  const blobs = []; let cursor;
  do { const r = await list({ prefix: col + '/', cursor, limit: 1000 }); blobs.push(...r.blobs); cursor = r.hasMore ? r.cursor : undefined; } while (cursor);
  const ult = new Map(), viejos = [];
  for (const b of blobs) {
    const id = b.pathname.split('/')[1]; const p = ult.get(id);
    if (!p || new Date(b.uploadedAt) > new Date(p.uploadedAt)) { if (p) viejos.push(p.url); ult.set(id, b); } else viejos.push(b.url);
  }
  if (viejos.length) del(viejos.slice(0, 500)).catch(() => {});
  const out = await Promise.all([...ult.values()].map(b => fetch(b.url, { cache: 'no-store' }).then(r => r.json()).catch(() => null)));
  return out.filter(Boolean);
}
export function body(req) { return typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}); }
export function noCache(res) { res.setHeader('Cache-Control', 'no-store'); }
