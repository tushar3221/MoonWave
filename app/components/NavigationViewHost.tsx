"use client";

import { useMoonWaveNavigation } from "@/app/context/NavigationContext";

import HomePage from "@/app/page";
import ExplorePage from "@/app/explore/page";
import LibraryPage from "@/app/library/page";
import AlbumPage from "@/app/album/page";
import ArtistPage from "@/app/artist/page";
import PlaylistsPage from "@/app/playlists/page";
import PlaylistDetailView from "@/app/playlists/PlaylistDetailView";
import BecalveUniversePage from "@/app/becalive/page";
import NowPlayingPage from "@/app/now-playing/page";
import OurMessagePage from "@/app/our-message/page";
import AboutPage from "@/app/about/page";
import ExperiencesStagePage from "@/app/experiences/page";
import SonicJourneyPage from "@/app/sonic-journey/page";
import SonicChaptersPage from "@/app/sonic-chapters/page";
import MoonWaveSubPage from "@/app/experience/[mode]/page";

export default function NavigationViewHost() {
  const { current } = useMoonWaveNavigation();

  switch (current.view) {
    case "home":
      return <HomePage />;
    case "explore":
      return <ExplorePage />;
    case "library":
      return <LibraryPage />;
    case "album":
      return <AlbumPage />;
    case "artist":
      return <ArtistPage />;
    case "playlists":
      return <PlaylistsPage />;
    case "playlist-detail":
      return current.params?.id
        ? <PlaylistDetailView id={current.params.id} />
        : <PlaylistsPage />;
    case "becalive":
      return <BecalveUniversePage />;
    case "now-playing":
      return <NowPlayingPage />;
    case "our-message":
      return <OurMessagePage />;
    case "about":
      return <AboutPage />;
    case "experiences":
      return <ExperiencesStagePage />;
    case "sonic-journey":
      return <SonicJourneyPage />;
    case "sonic-chapters":
      return <SonicChaptersPage />;
    case "experience":
      return <MoonWaveSubPage mode={current.params?.mode} />;
    default:
      return <HomePage />;
  }
}
