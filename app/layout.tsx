import "./globals.css";
import type { Metadata } from "next";
import { AudioProvider } from "./context/AudioProvider";
import { LibraryProvider } from "./context/LibraryProvider";
import { PlaylistProvider } from "./context/PlaylistProvider";
import { SearchProvider } from "./components/search/SearchProvider";
import { ThemeProvider } from "./context/ThemeProvider";
import { CatalogueProvider } from "./context/CatalogueProvider";

import AnimatedBackground from "./components/effects/AnimatedBackground";
import ThemeGlow from "./components/effects/ThemeGlow";


export const metadata: Metadata = {
  title: "MoonWave",
  description: "MoonWave — Beyond Sound.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AudioProvider>
          <ThemeProvider>
            <AnimatedBackground />
            <ThemeGlow />

            <CatalogueProvider>
              <LibraryProvider>
                <PlaylistProvider>
                  <SearchProvider>{children}</SearchProvider>
                </PlaylistProvider>
              </LibraryProvider>
            </CatalogueProvider>

          </ThemeProvider>
        </AudioProvider>
      </body>
    </html>
  );
}