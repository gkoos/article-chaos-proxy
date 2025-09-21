
import { playlists } from '../data';

export default function handler(req, res) {
  const id = Number(req.query.id);
  if (req.method === 'GET') {
    const playlist = playlists.find(p => p.id === id);
    if (!playlist) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(playlist);
  } else {
    res.status(405).end();
  }
}
