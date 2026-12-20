
import getMongoClient from "../mongodb";

import type {
  UserDocument,
  SongDocument,
  AlbumDocument,
  ArtistDocument,
  PlaylistDocument,
  UserLibraryDocument,
  ListeningHistoryDocument,
  AudioExperienceDocument,
  LyricsDocument,
  RateLimitDocument,
  SessionDocument,
} from "./types";

export async function getCollections() {
  const client = await getMongoClient();
  const db = client.db("moonDB");

  return {
    users: db.collection<UserDocument>("users"),
    songs: db.collection<SongDocument>("songs"),
    albums: db.collection<AlbumDocument>("albums"),
    artists: db.collection<ArtistDocument>("artists"),
    playlists: db.collection<PlaylistDocument>("playlists"),
    userLibraries: db.collection<UserLibraryDocument>("userLibraries"),
    listeningHistory: db.collection<ListeningHistoryDocument>(
      "listeningHistory"
    ),
    audioExperiences: db.collection<AudioExperienceDocument>(
      "audioExperiences"
    ),
    lyrics: db.collection<LyricsDocument>("lyrics"),
    rateLimits: db.collection<RateLimitDocument>("rateLimits"),
    sessions: db.collection<SessionDocument>("sessions"),
  };
}
