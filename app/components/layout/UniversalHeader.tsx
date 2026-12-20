"use client";

import { Search } from "lucide-react";
import { useSearchContext } from "../search/SearchProvider";
import UniversalControlHub from "./UniversalControlHub";
import "./universal-header.css";

export default function UniversalHeader() {
  const { openSearch } = useSearchContext();

  return (
    <header className="mw-universal-header">
      <button
        type="button"
        className="mw-universal-search"
        onClick={openSearch}
        aria-label="Search MoonWave"
      >
        <Search size={19} />
        <span>Search the MoonWave universe...</span>
        <kbd>⌘ K</kbd>
      </button>

      <div className="mw-universal-controls">
        <UniversalControlHub />
      </div>
    </header>
  );
}
