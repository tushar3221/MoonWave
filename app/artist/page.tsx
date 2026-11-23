import ArtistPageExact from "@/app/components/artist/ArtistPageExact";
import MoonwaveShell from "@/app/components/layout/MoonwaveShell";

export default function ArtistPage() {
  return (
    <MoonwaveShell
      activePage="Artists"
      scrollId="moonwave-artist-scroll"
      contentClassName="w-full pb-44"
    >
      <ArtistPageExact />
    </MoonwaveShell>
  );
}
