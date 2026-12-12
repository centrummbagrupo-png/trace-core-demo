import { leerTodo, noCache } from './_store.js';
export default async function handler(req, res) {
  noCache(res);
  try { const [ots, equipos] = await Promise.all([leerTodo('ots'), leerTodo('equipos')]); res.json({ ots, equipos }); }
  catch (e) { res.status(500).json({ error: String(e.message || e) }); }
}
