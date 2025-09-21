import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';

const BASE_API_URL = process.env.NEXT_PUBLIC_BASE_API_URL;
function fetchPlaylists() {
  return fetch(`${BASE_API_URL}/playlists`).then(r => r.json());
}

export default function Home() {
  const { data, isLoading } = useQuery({ queryKey: ['playlists'], queryFn: fetchPlaylists });
  if (isLoading) return;
  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Music Playlists</h1>
      <ul className="space-y-4">
        {data.map(p => (
          <li key={p.id}>
            <Link
              href={`/playlist/${p.id}`}
              className="block bg-white rounded-lg shadow hover:shadow-lg transition p-6 text-lg font-medium text-blue-600 hover:text-blue-800 border border-gray-200"
            >
              {p.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
