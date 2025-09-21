
import { playlists } from './data';

export default function handler(req, res) {
  if (req.method === 'GET') {
  res.status(200).json(playlists.map(({ id, name }) => ({ id, name })));
  } else {
    res.status(405).end();
  }
}
