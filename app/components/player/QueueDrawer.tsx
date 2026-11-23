"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  GripVertical,
  ListPlus,
  Music2,
  Play,
  Trash2,
  X,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";

interface QueueDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function QueueDrawer({
  open,
  onClose,
}: QueueDrawerProps) {
  const {
    queue,
    currentSong,
    playSong,
    playNext,
    removeFromQueue,
    clearQueue,
    moveQueueItem,
  } = usePlayer();

  const [toast, setToast] = useState<string | null>(null);

  const upcomingSongs = queue.filter(
    (song) => song.id !== currentSong.id
  );

  const primary = currentSong.theme.primary;
  const secondary = currentSong.theme.secondary;

  const showToast = (message: string) => {
    setToast(message);

    window.setTimeout(() => {
      setToast(null);
    }, 1800);
  };

  const handlePlaySong = (
    song: (typeof queue)[number]
  ) => {
    playSong(song);
    showToast(`Playing ${song.title}`);
  };

  const handlePlayNext = (
    song: (typeof queue)[number]
  ) => {
    playNext(song);
    showToast(`${song.title} will play next`);
  };

  const handleRemove = (
    song: (typeof queue)[number]
  ) => {
    removeFromQueue(song.id);
    showToast(`${song.title} removed`);
  };

  const handleClear = () => {
    clearQueue();
    showToast("Queue cleared");
  };

  const handleDrop = (
    draggedId: string,
    targetId: string
  ) => {
    if (!draggedId || draggedId === targetId) {
      return;
    }

    const from = queue.findIndex(
      (song) => song.id === draggedId
    );

    const to = queue.findIndex(
      (song) => song.id === targetId
    );

    if (from === -1 || to === -1) {
      return;
    }

    moveQueueItem(from, to);
    showToast("Queue reordered");
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="
                fixed inset-0 z-[400]
                bg-black/60
                backdrop-blur-md
              "
            />

            {/* DRAWER */}
            <motion.aside
              initial={{
                x: "100%",
                opacity: 0.8,
              }}
              animate={{
                x: 0,
                opacity: 1,
              }}
              exit={{
                x: "100%",
                opacity: 0.8,
              }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 32,
              }}
              className="
                fixed right-0 top-0 z-[401]
                flex h-screen
                w-[min(430px,94vw)]
                flex-col
                overflow-hidden
                border-l border-white/[0.10]
                bg-[#08080b]/[0.97]
                shadow-[-30px_0_100px_rgba(0,0,0,0.55)]
                backdrop-blur-3xl
              "
            >
              {/* Ambient theme glow */}
              <div
                className="
                  pointer-events-none
                  absolute -right-32 -top-32
                  h-72 w-72
                  rounded-full
                  blur-[110px]
                "
                style={{
                  background: primary,
                  opacity: 0.10,
                }}
              />

              <div
                className="
                  pointer-events-none
                  absolute -bottom-40 -left-32
                  h-72 w-72
                  rounded-full
                  blur-[120px]
                "
                style={{
                  background: secondary,
                  opacity: 0.045,
                }}
              />

              {/* Top edge */}
              <div
                className="
                  pointer-events-none
                  absolute inset-x-0 top-0 h-px
                "
                style={{
                  background: `linear-gradient(
                    90deg,
                    transparent,
                    ${primary}80,
                    transparent
                  )`,
                }}
              />

              {/* HEADER */}
              <div className="relative shrink-0 border-b border-white/[0.06] px-5 pb-5 pt-6 sm:px-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          background: primary,
                          boxShadow: `0 0 10px ${primary}`,
                        }}
                      />

                      <span className="text-[9px] font-bold uppercase tracking-[0.32em] text-zinc-500">
                        MOONWAVE
                      </span>
                    </div>

                    <div className="mt-2 flex items-center gap-3">
                      <h2 className="text-2xl font-black tracking-tight text-white">
                        Queue
                      </h2>

                      <span
                        className="
                          rounded-full
                          border border-white/[0.08]
                          bg-white/[0.04]
                          px-2.5 py-1
                          text-[10px]
                          font-semibold
                          tabular-nums
                          text-zinc-400
                        "
                      >
                        {upcomingSongs.length}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-zinc-600">
                      {upcomingSongs.length === 0
                        ? "Nothing coming up"
                        : `${upcomingSongs.length} ${
                            upcomingSongs.length === 1
                              ? "song"
                              : "songs"
                          } coming up`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close queue"
                    className="
                      flex h-10 w-10
                      shrink-0 items-center justify-center
                      rounded-full
                      border border-white/[0.08]
                      bg-white/[0.035]
                      text-zinc-500
                      transition-all duration-200
                      hover:border-white/[0.16]
                      hover:bg-white/[0.07]
                      hover:text-white
                    "
                  >
                    <X size={18} strokeWidth={1.8} />
                  </button>
                </div>
              </div>

              {/* CONTENT */}
              <div className="relative min-h-0 flex-1 overflow-y-auto">
                <div className="px-5 py-5 sm:px-6">

                  {/* NOW PLAYING */}
                  <div className="mb-7">
                    <div className="mb-3 flex items-center gap-2">
                      <span
                        className="text-[9px] font-bold uppercase tracking-[0.28em]"
                        style={{ color: primary }}
                      >
                        Now Playing
                      </span>

                      <div className="h-px flex-1 bg-white/[0.05]" />
                    </div>

                    <div
                      className="
                        relative overflow-hidden
                        rounded-[20px]
                        border
                        bg-white/[0.035]
                        p-3
                      "
                      style={{
                        borderColor: `${primary}30`,
                      }}
                    >
                      <div
                        className="
                          pointer-events-none
                          absolute -right-10 -top-10
                          h-24 w-24
                          rounded-full
                          blur-3xl
                        "
                        style={{
                          background: primary,
                          opacity: 0.12,
                        }}
                      />

                      <div className="relative flex items-center gap-3">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[15px] border border-white/10">
                          <img
                            src={currentSong.image}
                            alt={currentSong.title}
                            className="h-full w-full object-cover"
                          />

                          <div
                            className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full"
                            style={{
                              background: primary,
                              boxShadow: `0 0 8px ${primary}`,
                            }}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-white">
                            {currentSong.title}
                          </p>

                          <p className="mt-0.5 truncate text-xs text-zinc-500">
                            {currentSong.artist}
                          </p>

                          <div className="mt-2 flex items-center gap-1.5">
                            <span
                              className="text-[8px] font-bold uppercase tracking-[0.2em]"
                              style={{ color: primary }}
                            >
                              Playing
                            </span>
                          </div>
                        </div>

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.04] text-zinc-500">
                          <Play
                            size={14}
                            fill="currentColor"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* UP NEXT */}
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-zinc-500">
                          Up Next
                        </span>

                        <div className="h-px w-8 bg-white/[0.05]" />
                      </div>

                      <span className="text-[9px] tabular-nums text-zinc-700">
                        {upcomingSongs.length}
                      </span>
                    </div>

                    {upcomingSongs.length === 0 ? (
                      <motion.div
                        initial={{
                          opacity: 0,
                          scale: 0.97,
                        }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                        }}
                        className="
                          flex flex-col
                          items-center justify-center
                          rounded-[20px]
                          border border-dashed
                          border-white/[0.08]
                          px-6 py-12
                          text-center
                        "
                      >
                        <div
                          className="
                            flex h-14 w-14
                            items-center justify-center
                            rounded-full
                            border border-white/[0.08]
                            bg-white/[0.03]
                          "
                        >
                          <Music2
                            size={22}
                            className="text-zinc-700"
                          />
                        </div>

                        <h3 className="mt-4 text-sm font-semibold text-white">
                          Queue is empty
                        </h3>

                        <p className="mt-1.5 max-w-[220px] text-xs leading-5 text-zinc-600">
                          Add songs to your queue and keep the music going.
                        </p>
                      </motion.div>
                    ) : (
                      <div className="space-y-1">
                        {upcomingSongs.map((song, index) => (
                          <div
                            key={song.id}
                            draggable
                            onDragStart={(event) => {
                              event.dataTransfer.effectAllowed = "move";
                              event.dataTransfer.setData(
                                "text/plain",
                                song.id
                              );
                            }}
                            onDragOver={(event) => {
                              event.preventDefault();
                              event.dataTransfer.dropEffect = "move";
                            }}
                            onDrop={(event) => {
                              event.preventDefault();

                              const draggedId =
                                event.dataTransfer.getData(
                                  "text/plain"
                                );

                              handleDrop(
                                draggedId,
                                song.id
                              );
                            }}
                            className="
                              group
                              rounded-[17px]
                              border border-transparent
                              transition-all duration-200
                              hover:border-white/[0.06]
                              hover:bg-white/[0.035]
                            "
                          >
                            <motion.div
                              layout
                              initial={{
                                opacity: 0,
                                y: 8,
                              }}
                              animate={{
                                opacity: 1,
                                y: 0,
                              }}
                              whileHover={{
                                x: 2,
                              }}
                              className="flex items-center gap-2.5 px-2 py-2.5"
                            >
                              {/* Index */}
                              <span className="w-4 shrink-0 text-center text-[9px] font-semibold tabular-nums text-zinc-700">
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              {/* Drag handle */}
                              <div
                                className="
                                  flex h-8 w-3
                                  shrink-0
                                  cursor-grab
                                  items-center justify-center
                                  text-zinc-700
                                  transition-colors
                                  group-hover:text-zinc-500
                                  active:cursor-grabbing
                                "
                                title="Drag to reorder"
                              >
                                <GripVertical size={14} />
                              </div>

                              {/* Artwork */}
                              <button
                                type="button"
                                onClick={() =>
                                  handlePlaySong(song)
                                }
                                aria-label={`Play ${song.title}`}
                                className="
                                  relative h-11 w-11
                                  shrink-0 overflow-hidden
                                  rounded-[12px]
                                  border border-white/[0.08]
                                  outline-none
                                "
                              >
                                <img
                                  src={song.image}
                                  alt={song.title}
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/15" />
                              </button>

                              {/* Info */}
                              <button
                                type="button"
                                onClick={() =>
                                  handlePlaySong(song)
                                }
                                className="min-w-0 flex-1 text-left outline-none"
                              >
                                <p className="truncate text-xs font-semibold text-zinc-200 transition-colors group-hover:text-white">
                                  {song.title}
                                </p>

                                <p className="mt-0.5 truncate text-[10px] text-zinc-600">
                                  {song.artist}
                                </p>
                              </button>

                              {/* Play next */}
                              <button
                                type="button"
                                onClick={() =>
                                  handlePlayNext(song)
                                }
                                aria-label={`Play ${song.title} next`}
                                title="Play next"
                                className="
                                  flex h-8 w-8
                                  shrink-0
                                  items-center justify-center
                                  rounded-full
                                  border border-white/[0.07]
                                  bg-white/[0.025]
                                  text-zinc-600
                                  opacity-0
                                  transition-all duration-200
                                  group-hover:opacity-100
                                  hover:border-white/[0.15]
                                  hover:bg-white/[0.07]
                                  hover:text-white
                                "
                              >
                                <ListPlus size={14} />
                              </button>

                              {/* Remove */}
                              <button
                                type="button"
                                onClick={() =>
                                  handleRemove(song)
                                }
                                aria-label={`Remove ${song.title} from queue`}
                                title="Remove from queue"
                                className="
                                  flex h-8 w-8
                                  shrink-0
                                  items-center justify-center
                                  rounded-full
                                  text-zinc-700
                                  opacity-0
                                  transition-all duration-200
                                  group-hover:opacity-100
                                  hover:bg-white/[0.05]
                                  hover:text-zinc-300
                                "
                              >
                                <X size={14} />
                              </button>
                            </motion.div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* FOOTER */}
              {upcomingSongs.length > 0 && (
                <div className="relative shrink-0 border-t border-white/[0.06] bg-[#08080b]/90 px-5 py-4 sm:px-6">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="
                      flex w-full items-center
                      justify-center gap-2
                      rounded-[15px]
                      border border-white/[0.07]
                      bg-white/[0.025]
                      py-3
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-zinc-600
                      transition-all duration-200
                      hover:border-white/[0.13]
                      hover:bg-white/[0.05]
                      hover:text-zinc-300
                    "
                  >
                    <Trash2 size={14} />
                    Clear Queue
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{
              opacity: 0,
              y: 14,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 8,
              scale: 0.97,
            }}
            transition={{ duration: 0.2 }}
            className="
              fixed bottom-8 left-1/2 z-[500]
              flex max-w-[90vw]
              -translate-x-1/2
              items-center gap-2.5
              rounded-[15px]
              border border-white/[0.09]
              bg-[#101014]/95
              px-4 py-2.5
              text-xs font-semibold
              text-white
              shadow-[0_20px_70px_rgba(0,0,0,0.55)]
              backdrop-blur-2xl
            "
          >
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
              style={{
                background: `${primary}18`,
                color: primary,
              }}
            >
              <Check size={12} />
            </span>

            <span className="truncate">
              {toast}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
