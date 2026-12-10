"use client";

import { use } from "react";
import PlaylistDetailView from "../PlaylistDetailView";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function PlaylistPage({ params }: Props) {
  const { id } = use(params);
  return <PlaylistDetailView id={id} />;
}
