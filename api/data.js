import { cmd, parse, noCache } from './_db.js';
export default async function handler(req, res) {
  noCache(res);
  try {
    const [ver] = await cmd(['GET', 'ver']); const v = String(ver || 0);
    if (req.query.v && req.query.v === v) return res.json({ ver: v, same: true });
    const [, ots, eqs, tecs] = await cmd(['GET', 'ver'], ['HVALS', 'ots'], ['HVALS', 'equipos'], ['HVALS', 'tecnicos']);
    res.json({ ver: v, ots: parse(ots), equipos: parse(eqs), tecnicos: parse(tecs) });
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
}
