import { cmd, noCache } from './_db.js';
export default async function handler(req, res) { noCache(res); try { await cmd(['PING']); res.json({ ok: true }); } catch (e) { res.status(503).json({ ok: false, error: String(e.message || e) }); } }
