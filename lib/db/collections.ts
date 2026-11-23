import clientPromise from "../mongodb";

import type {
  UserDocument,
  SongDocument,
  AlbumDocument,
  ArtistDocument,
  PlaylistDocument,
  UserLibraryDocument,
  ListeningHistoryDocument,
  AudioExperienceDocument,
} from "./types";

export async function getCollections() {
  const client = await clientPromise;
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
  };
}
