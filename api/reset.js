import { list, del } from '@vercel/blob';
const SEED_OTS = new Set(['OT-0051','OT-0052','OT-0053','OT-0054','OT-0055']);
const SEED_EQ = new Set(['EQ-1001','EQ-1002','EQ-1003','EQ-1004','EQ-1005','EQ-1006','EQ-1007','EQ-1008','EQ-1009','EQ-1010']);
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.STUDY_PIN || req.query.pin !== process.env.STUDY_PIN) return res.status(401).json({ error: 'clave incorrecta' });
  const borrar = []; const cuenta = { sesiones: 0, ots: 0, equipos: 0 };
  for (const col of ['sesiones', 'ots', 'equipos']) {
    let cursor;
    do {
      const r = await list({ prefix: col + '/', cursor, limit: 1000 });
      for (const b of r.blobs) {
        const id = b.pathname.split('/')[1];
        const keep = (col === 'ots' && SEED_OTS.has(id) && req.query.todo !== '1') || (col === 'equipos' && SEED_EQ.has(id));
        if (!keep) { borrar.push(b.url); cuenta[col]++; }
      }
      cursor = r.hasMore ? r.cursor : undefined;
    } while (cursor);
  }
  for (let i = 0; i < borrar.length; i += 500) await del(borrar.slice(i, i + 500));
  res.json({ ok: true, borrados: cuenta });
}
