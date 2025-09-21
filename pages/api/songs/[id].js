
import { songs } from '../data';

export default function handler(req, res) {
  const id = Number(req.query.id);
  if (req.method === 'GET') {
    const song = songs.find(s => s.id === id);
    if (!song) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(song);
  } else {
    res.status(405).end();
  }
}
