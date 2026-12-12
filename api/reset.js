import { cmd, noCache } from './_db.js';
const SEED_OTS = ['OT-0051','OT-0052','OT-0053','OT-0054','OT-0055'];
const SEED_EQ = ['EQ-1001','EQ-1002','EQ-1003','EQ-1004','EQ-1005','EQ-1006','EQ-1007','EQ-1008','EQ-1009','EQ-1010'];
export default async function handler(req, res) {
  noCache(res);
  if (!process.env.STUDY_PIN || req.query.pin !== process.env.STUDY_PIN) return res.status(401).json({ error: 'clave incorrecta' });
  try {
    const [ok, ek, sn] = await cmd(['HKEYS', 'ots'], ['HKEYS', 'equipos'], ['HLEN', 'sesiones']);
    const dOts = (ok || []).filter(k => req.query.todo === '1' || !SEED_OTS.includes(k)), dEq = (ek || []).filter(k => !SEED_EQ.includes(k));
    const p = [['DEL', 'sesiones'], ['DEL', 'tecnicos'], ['INCR', 'ver']]; if (dOts.length) p.push(['HDEL', 'ots', ...dOts]); if (dEq.length) p.push(['HDEL', 'equipos', ...dEq]);
    await cmd(...p); res.json({ ok: true, borrados: { sesiones: sn || 0, ots: dOts.length, equipos: dEq.length } });
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
}
