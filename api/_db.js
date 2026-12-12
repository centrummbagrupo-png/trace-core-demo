// Almacenamiento en Redis (Upstash) vía REST, sin dependencias
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
export async function cmd(...pipeline) {
  if (!URL_ || !TOK) throw new Error('Base de datos no configurada');
  const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + TOK, 'Content-Type': 'application/json' }, body: JSON.stringify(pipeline) });
  if (!r.ok) throw new Error('Redis ' + r.status);
  const out = await r.json();
  return out.map(x => { if (x.error) throw new Error(x.error); return x.result; });
}
export const parse = arr => (arr || []).map(s => { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
export function body(req) { return typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}); }
export function noCache(res) { res.setHeader('Cache-Control', 'no-store'); }
export const okId = s => typeof s === 'string' && /^[A-Za-z0-9._-]{1,60}$/.test(s);
