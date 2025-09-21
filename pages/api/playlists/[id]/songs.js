
import { playlistSongs } from '../../data';

export default function handler(req, res) {
  const id = Number(req.query.id);
  if (req.method === 'GET') {
    res.status(200).json(playlistSongs[id] || []);
  } else {
    res.status(405).end();
  }
}
