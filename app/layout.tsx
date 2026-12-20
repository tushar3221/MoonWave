import CosmicShell from '../components/CosmicShell';
import "./globals.css";
import "./moonwave-responsive.css";
import MobileNavigation from "./components/layout/MobileNavigation";
import type { Metadata } from "next";
import { AudioProvider } from "./context/AudioProvider";
import { AuthProvider } from "./context/AuthContext";
import BottomPlayer from "./components/player/BottomPlayer";
import { LibraryProvider } from "./context/LibraryProvider";
import { PlaylistProvider } from "./context/PlaylistProvider";
import { SearchProvider } from "./components/search/SearchProvider";
import SearchModal from "./components/search/SearchModal";
import { ThemeProvider } from "./context/ThemeProvider";
import { CatalogueProvider } from "./context/CatalogueProvider";
import { NavigationProvider } from "./context/NavigationContext";

import AnimatedBackground from "./components/effects/AnimatedBackground";
import ThemeGlow from "./components/effects/ThemeGlow";


export const metadata: Metadata = {
  metadataBase: new URL("https://moonwave-delta.vercel.app"),
  title: "MoonWave — Music Beyond Music",
  description: "MoonWave — Music Beyond Music. Discover BECALIVE, a creation for humanity.",
};

export default function RootLayout(
  props: Readonly<{ children: React.ReactNode }>
) {
  // CosmicShell owns route rendering; Next.js route children are intentionally unused.
  void props.children;

  return (
    <html lang="en">
      <body>
        <AuthProvider>
        <AudioProvider>
          <ThemeProvider>
            <NavigationProvider>
              <AnimatedBackground />
            <ThemeGlow />

            <CatalogueProvider>
              <LibraryProvider>
                <PlaylistProvider>
                  <SearchProvider>
                    <CosmicShell />
                    <MobileNavigation />
                    <SearchModal />
                    <BottomPlayer />
                  </SearchProvider>
                </PlaylistProvider>
              </LibraryProvider>
            </CatalogueProvider>
            </NavigationProvider>
          </ThemeProvider>
        </AudioProvider>
        </AuthProvider>
      </body>
    </html>
  );
}