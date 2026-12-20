import type { Document, ObjectId } from "mongodb";

import type { Song } from "../../app/types/song";
import type { Album } from "../../app/types/album";
import type { Artist } from "../../app/types/artist";
import type { Playlist } from "../../app/types/playlist";
import type { Lyrics } from "../../app/types/lyrics";

// USER ACCOUNTS
export type UserDocument = Document & {
  _id?: ObjectId;
  displayName: string;
  email: string;
  passwordHash: string;
  role: "user" | "admin";
  status: "active" | "suspended";
  emailVerifiedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

// SONG CATALOGUE
// Favorites and downloads belong to user libraries, not shared songs.
export type SongDocument = Document &
  Omit<Song, "liked" | "downloaded"> & {
    artistId?: string;
    albumId?: string;
    createdAt: Date;
    updatedAt: Date;
  };

// ALBUM CATALOGUE
export type AlbumDocument = Document &
  Album & {
    artistId?: string;
    createdAt: Date;
    updatedAt: Date;
  };

// ARTIST CATALOGUE
export type ArtistDocument = Document &
  Artist & {
    createdAt: Date;
    updatedAt: Date;
  };

// PLAYLISTS
export type PlaylistDocument = Document &
  Playlist & {
    ownerId?: ObjectId | null;
    source: "system" | "user";
    createdAt: Date;
    updatedAt: Date;
  };

// USER LIBRARY
export type UserLibraryDocument = Document & {
  userId: ObjectId;
  favoriteSongIds: string[];
  favoriteExperienceIds?: string[];
  downloadedSongIds: string[];
  createdAt: Date;
  updatedAt: Date;
};

// LISTENING HISTORY
export type ListeningHistoryDocument = Document & {
  userId: ObjectId;
  songId: string;
  playedAt: Date;
  listenedSeconds: number;
  completed: boolean;
};

// LYRICS
export type LyricsDocument = Document &
  Omit<Lyrics, "createdAt" | "updatedAt"> & {
    createdAt: Date;
    updatedAt: Date;
  };

// AUDIO EXPERIENCES
export type AudioExperienceDocument = Document & {
  songId: string;
  name: string;
  type:
    | "original"
    | "spatial-8d"
    | "instrumental"
    | "live"
    | "remix"
    | "other";
  audioUrl: string;
  status: "draft" | "ready" | "unavailable";
  format?: string;
  bitrate?: number;
  channels?: number;
  spatial?: {
    enabled: boolean;
    movement: "circular" | "horizontal" | "custom";
    intensity: number;
    rotationSpeed: number;
  };
  createdAt: Date;
  updatedAt: Date;
};
// RATE LIMITING
export type RateLimitDocument = Document & {
  _id: string;
  count: number;
  expiresAt: Date;
  createdAt: Date;
};
// AUTHENTICATION SESSIONS
export type SessionDocument = Document & {
  _id: string;
  userId: string;
  expiresAt: Date;
  createdAt: Date;
};