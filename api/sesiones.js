import { leerTodo, noCache } from './_store.js';
export default async function handler(req, res) {
  noCache(res);
  if (!process.env.STUDY_PIN || req.query.pin !== process.env.STUDY_PIN) return res.status(401).json({ error: 'clave incorrecta' });
  try { res.json({ sesiones: await leerTodo('sesiones') }); } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
}
