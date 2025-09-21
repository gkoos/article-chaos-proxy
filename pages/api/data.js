export const songs = [
  { id: 1, title: 'Smells Like Teen Spirit', artist: 'Nirvana' },
  { id: 2, title: 'Billie Jean', artist: 'Michael Jackson' },
  { id: 3, title: 'Hey Jude', artist: 'The Beatles' },
  { id: 4, title: 'Take Me Out', artist: 'Franz Ferdinand' },
  { id: 5, title: 'Dog Days Are Over', artist: 'Florence + The Machine' },
  { id: 6, title: 'Reptilia', artist: 'The Strokes' },
  { id: 7, title: 'Bohemian Rhapsody', artist: 'Queen' },
  { id: 8, title: 'Rolling in the Deep', artist: 'Adele' },
  { id: 9, title: 'Seven Nation Army', artist: 'The White Stripes' },
  { id: 10, title: 'Mr. Brightside', artist: 'The Killers' },
  { id: 11, title: 'Somebody Told Me', artist: 'The Killers' },
  { id: 12, title: 'No One Knows', artist: 'Queens of the Stone Age' }
];

export const playlists = [
  { id: 1, name: 'Rock Classics', description: 'Best of rock.' },
  { id: 2, name: 'Pop Hits', description: 'Top pop songs.' },
  { id: 3, name: 'Indie Gems', description: 'Hidden indie treasures.' }
];

export const playlistSongs = {
  1: [
    { order: 1, songId: 1 },
    { order: 2, songId: 2 },
    { order: 3, songId: 7 },
    { order: 4, songId: 9 },
    { order: 5, songId: 12 }
  ],
  2: [
    { order: 1, songId: 3 },
    { order: 2, songId: 8 },
    { order: 3, songId: 10 },
    { order: 4, songId: 11 }
  ],
  3: [
    { order: 1, songId: 4 },
    { order: 2, songId: 5 },
    { order: 3, songId: 6 },
    { order: 4, songId: 9 },
    { order: 5, songId: 12 }
  ]
};
