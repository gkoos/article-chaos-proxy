import React from "react";
import { useQuery, useQueries } from "@tanstack/react-query";
import { useRouter } from "next/router";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const BASE_API_URL = process.env.NEXT_PUBLIC_BASE_API_URL;
function fetchPlaylist(id) {
  return fetch(`${BASE_API_URL}/playlists/${id}`).then((r) => r.json());
}
function fetchPlaylistSongs(id) {
  return fetch(`${BASE_API_URL}/playlists/${id}/songs`).then((r) => r.json());
}
function fetchSong(id) {
  return fetch(`${BASE_API_URL}/songs/${id}`).then((r) => r.json());
}

export default function PlaylistPage() {
  const router = useRouter();
  const { playlistId } = router.query;

  const { data: playlist, isLoading: loadingPlaylist } = useQuery({
    queryKey: ["playlist", playlistId],
    queryFn: () => fetchPlaylist(playlistId),
    enabled: !!playlistId,
  });
  const { data: songOrders, isLoading: loadingSongs } = useQuery({
    queryKey: ["playlistSongs", playlistId],
    queryFn: () => fetchPlaylistSongs(playlistId),
    enabled: !!playlistId,
  });

  const songQueries = useQueries({
    queries: (songOrders || []).map(({ songId }) => ({
      queryKey: ["song", songId],
      queryFn: () => fetchSong(songId),
      enabled: !!songId,
    })),
  });

  // Delayed loading indicator state
  const [showDelayedIndicator, setShowDelayedIndicator] = React.useState(false);
  const anySongLoading = songQueries.some((q) => q.isLoading);
  React.useEffect(() => {
    let timer;
    if (loadingPlaylist || loadingSongs || anySongLoading) {
      timer = setTimeout(() => setShowDelayedIndicator(true), 2000);
    } else {
      setShowDelayedIndicator(false);
    }
    return () => clearTimeout(timer);
  }, [loadingPlaylist, loadingSongs, anySongLoading]);

  if (loadingPlaylist || loadingSongs || anySongLoading) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4">
        {showDelayedIndicator && (
          <div className="mb-4 text-center text-blue-500 animate-pulse">
            Retrieving data...
          </div>
        )}
        <Skeleton width={120} height={24} className="mb-2" />
        <Skeleton width={220} height={18} className="mb-8" />
        <Skeleton width={100} height={20} className="mb-4" />
        <ol className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <li
              key={i}
              className="bg-white rounded shadow p-4 border border-gray-200">
              <Skeleton width={180} height={16} />
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (!playlist)
    return (
      <div className="flex items-center justify-center h-screen text-xl">
        Playlist not found
      </div>
    );

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <a
        href="/"
        className="text-blue-600 hover:text-blue-800 mb-6 inline-block">
        &larr; Back to playlists
      </a>
      <h1 className="text-3xl font-bold mb-2">{playlist.name}</h1>
      <p className="mb-8 text-gray-600">{playlist.description}</p>
      <h2 className="text-xl font-semibold mb-4">Songs</h2>
      <ol className="space-y-2">
        {songQueries.map((q, i) => (
          <li
            key={i}
            className="bg-white rounded shadow p-4 border border-gray-200">
            {q.isLoading ? (
              ""
            ) : q.data ? (
              <>
                <span className="font-medium">{q.data.title}</span> by{" "}
                <span className="text-gray-500">{q.data.artist}</span>
              </>
            ) : (
              "Not found"
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
