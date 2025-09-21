# Next.js Playlists App

A Next.js app with in-memory API routes for music playlists and songs.

## API Routes
- `GET /api/playlists` - All playlists (id, name)
- `GET /api/playlists/:id` - Playlist details (id, name, description)
- `GET /api/playlists/:id/songs` - Songs in playlist ([{order, songId}])
- `GET /api/song/:id` - Song details (id, artist, title)

## Pages
- `/` - Lists all playlists, clickable to `/playlist/:playlistId`
- `/playlist/:playlistId` - Shows playlist details and ordered songs

Uses React Query for data fetching.

## Getting Started
```sh
npm install
npm run dev
```
