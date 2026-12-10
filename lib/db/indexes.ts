
import { getCollections } from "./collections";

export async function ensureDatabaseIndexes() {
  const collections = await getCollections();

  await Promise.all([
    collections.users.createIndex(
      { email: 1 },
      { unique: true, name: "users_email_unique" }
    ),

    collections.songs.createIndex(
      { id: 1 },
      { unique: true, name: "songs_id_unique" }
    ),
    collections.songs.createIndex(
      { artistId: 1 },
      { name: "songs_artist_lookup" }
    ),
    collections.songs.createIndex(
      { albumId: 1 },
      { name: "songs_album_lookup" }
    ),
    collections.songs.createIndex(
      { genre: 1 },
      { name: "songs_genre_lookup" }
    ),

    collections.albums.createIndex(
      { id: 1 },
      { unique: true, name: "albums_id_unique" }
    ),
    collections.albums.createIndex(
      { artistId: 1 },
      { name: "albums_artist_lookup" }
    ),

    collections.artists.createIndex(
      { id: 1 },
      { unique: true, name: "artists_id_unique" }
    ),

    collections.playlists.createIndex(
      { id: 1 },
      { unique: true, name: "playlists_id_unique" }
    ),
    collections.playlists.createIndex(
      { ownerId: 1, updatedAt: -1 },
      { name: "playlists_owner_updated" }
    ),

    collections.userLibraries.createIndex(
      { userId: 1 },
      { unique: true, name: "libraries_user_unique" }
    ),

    collections.listeningHistory.createIndex(
      { userId: 1, playedAt: -1 },
      { name: "history_user_recent" }
    ),
    collections.listeningHistory.createIndex(
      { songId: 1, playedAt: -1 },
      { name: "history_song_recent" }
    ),

    collections.lyrics.createIndex(
      { id: 1 },
      { unique: true, name: "lyrics_id_unique" }
    ),
    collections.lyrics.createIndex(
      { songId: 1, audioExperienceId: 1, language: 1, status: 1 },
      { name: "lyrics_song_experience_language_status" }
    ),

    collections.audioExperiences.createIndex(
      { songId: 1, type: 1 },
      { name: "experiences_song_type" }
    ),

    collections.audioExperiences.createIndex(
      { songId: 1, status: 1 },
      { name: "experiences_song_status" }
    ),

    collections.rateLimits.createIndex(
      { expiresAt: 1 },
      {
        expireAfterSeconds: 0,
        name: "rate_limits_expiry",
      }
    ),
    collections.sessions.createIndex(
      { expiresAt: 1 },
      {
        expireAfterSeconds: 0,
        name: "sessions_expiry",
      }
    ),
  ]);

  return { success: true, message: "MoonWave database indexes created." };
}
