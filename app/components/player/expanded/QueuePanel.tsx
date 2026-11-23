"use client";

import { motion } from "framer-motion";
import { Music4, X } from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";

interface QueuePanelProps {
  onClose?: () => void;
}

export default function QueuePanel({
  onClose,
}: QueuePanelProps) {
  const {
    queue,
    currentSong,
    playSong,
    removeFromQueue,
    clearQueue,
  } = usePlayer();

  const upcomingSongs = queue.filter(
    (song) => song.id !== currentSong.id
  );

  const primary = currentSong.theme.primary;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -12,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.35,
      }}
      className="
        flex h-full w-full min-w-0
        flex-col
        overflow-hidden
        bg-black/[0.10]
      "
    >
      {/* HEADER */}
      <div className="shrink-0 border-b border-white/[0.06] px-5 py-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{
                  background: primary,
                  boxShadow: `0 0 8px ${primary}`,
                }}
              />

              <p className="truncate text-[8px] font-bold uppercase tracking-[0.32em] text-zinc-500">
                MoonWave
              </p>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <h2 className="text-xl font-black tracking-tight text-white">
                Queue
              </h2>

              <span className="rounded-full border border-white/[0.08] bg-white/[0.035] px-2 py-0.5 text-[9px] tabular-nums text-zinc-500">
                {upcomingSongs.length}
              </span>
            </div>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close queue"
              className="
                flex h-8 w-8 shrink-0
                items-center justify-center
                rounded-full
                border border-white/[0.08]
                bg-white/[0.03]
                text-zinc-600
                transition
                hover:border-white/[0.15]
                hover:bg-white/[0.07]
                hover:text-white
              "
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* CONTENT */}
      <div className="min-h-0 flex-1 overflow-hidden px-4 py-5">
        {/* NOW PLAYING */}
        <section>
          <div className="mb-3 flex items-center gap-2">
            <p
              className="text-[8px] font-bold uppercase tracking-[0.28em]"
              style={{ color: primary }}
            >
              Now Playing
            </p>

            <div className="h-px flex-1 bg-white/[0.05]" />
          </div>

          <div
            className="
              flex min-w-0
              items-center gap-3
              rounded-[17px]
              border
              bg-white/[0.035]
              p-2.5
            "
            style={{
              borderColor: `${primary}28`,
            }}
          >
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[12px] border border-white/[0.08]">
              <img
                src={currentSong.image}
                alt={currentSong.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-white">
                {currentSong.title}
              </p>

              <p className="mt-0.5 truncate text-[10px] text-zinc-500">
                {currentSong.artist}
              </p>

              <div className="mt-1.5 flex items-center gap-1.5">
                <span
                  className="h-1 w-1 rounded-full"
                  style={{
                    background: primary,
                    boxShadow: `0 0 7px ${primary}`,
                  }}
                />

                <span
                  className="text-[7px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: primary }}
                >
                  Playing
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* UP NEXT */}
        <section className="mt-6 flex min-h-0 flex-1 flex-col">
          <div className="mb-3 flex shrink-0 items-center gap-2">
            <p className="text-[8px] font-bold uppercase tracking-[0.28em] text-zinc-500">
              Up Next
            </p>

            <div className="h-px flex-1 bg-white/[0.05]" />

            <span className="text-[8px] tabular-nums text-zinc-700">
              {upcomingSongs.length}
            </span>
          </div>

          <div className="min-h-0 flex-1 space-y-1 overflow-y-auto pr-1">
            {upcomingSongs.length === 0 ? (
              <div className="flex h-full min-h-[150px] flex-col items-center justify-center rounded-[17px] border border-dashed border-white/[0.07] px-4 text-center">
                <Music4
                  size={20}
                  className="mb-2 text-zinc-700"
                />

                <p className="text-xs text-zinc-600">
                  Your queue is empty
                </p>
              </div>
            ) : (
              upcomingSongs.map((song, index) => (
                <motion.div
                  key={song.id}
                  whileHover={{
                    x: 2,
                    backgroundColor:
                      "rgba(255,255,255,0.035)",
                  }}
                  className="
                    group flex min-w-0
                    items-center gap-2
                    rounded-[13px]
                    px-1.5 py-2
                    transition
                  "
                >
                  <span className="w-4 shrink-0 text-center text-[8px] tabular-nums text-zinc-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <button
                    type="button"
                    onClick={() => playSong(song)}
                    aria-label={`Play ${song.title}`}
                    className="
                      h-9 w-9 shrink-0
                      overflow-hidden
                      rounded-[10px]
                      border border-white/[0.07]
                    "
                  >
                    <img
                      src={song.image}
                      alt={song.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => playSong(song)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="truncate text-[11px] font-semibold text-zinc-300 transition group-hover:text-white">
                      {song.title}
                    </p>

                    <p className="mt-0.5 truncate text-[9px] text-zinc-600">
                      {song.artist}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      removeFromQueue(song.id)
                    }
                    aria-label={`Remove ${song.title} from queue`}
                    className="
                      flex h-7 w-7 shrink-0
                      items-center justify-center
                      rounded-full
                      text-zinc-700
                      opacity-0
                      transition
                      group-hover:opacity-100
                      hover:bg-white/[0.06]
                      hover:text-zinc-300
                    "
                  >
                    <X size={13} />
                  </button>
                </motion.div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* FOOTER */}
      {upcomingSongs.length > 0 && (
        <div className="shrink-0 border-t border-white/[0.06] px-4 py-4">
          <button
            type="button"
            onClick={clearQueue}
            className="
              w-full
              rounded-[13px]
              border border-white/[0.07]
              bg-white/[0.025]
              py-2.5
              text-[9px]
              font-bold
              uppercase
              tracking-[0.2em]
              text-zinc-600
              transition
              hover:border-white/[0.13]
              hover:bg-white/[0.05]
              hover:text-zinc-300
            "
          >
            Clear Queue
          </button>
        </div>
      )}
    </motion.div>
  );
}
