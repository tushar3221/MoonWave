"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { songs } from "@/app/data/songs";
import type { Song } from "@/app/types/song";
import {
  BECALIVE_EXPERIENCES,
  BECALIVE_MASTER_EXPERIENCE,
  SONIC_PRESETS,
  type BecalvePlaybackExperience,
  type BecalvePlaybackId,
  type EqBands,
  type SonicMode,
} from "@/app/player/sonicEngine";

import {
  getBecaliveAudioSource,
  BECALIVE_DURATIONS,
  BECALIVE_AUDIO_EXPERIENCES,
} from "@/app/player/becaliveAudioExperiences";

export type RepeatMode =
  | "off"
  | "all"
  | "one";

export type EditionQueueItem = { key: string; song: Song; edition: BecalvePlaybackId };

export function useAudioPlayer() {
  const [editionQueue, setEditionQueue] = useState<EditionQueueItem[]>([]);
  const editionQueueRef = useRef<EditionQueueItem[]>([]);
  const editionHistory = useRef<EditionQueueItem[]>([]);
  const updateEditionQueue = useCallback((items: EditionQueueItem[]) => {
    editionQueueRef.current = items;
    setEditionQueue(items);
  }, []);
  const enqueueEdition = useCallback((song: Song, edition: BecalvePlaybackId = "master", next = false) => {
    const item = { key: crypto.randomUUID(), song, edition };
    updateEditionQueue(next ? [item, ...editionQueueRef.current] : [...editionQueueRef.current, item]);
  }, [updateEditionQueue]);
  const removeEdition = useCallback((key: string) => updateEditionQueue(editionQueueRef.current.filter(item => item.key !== key)), [updateEditionQueue]);
  const clearEditions = useCallback(() => updateEditionQueue([]), [updateEditionQueue]);
  const moveEdition = useCallback((key: string, direction: number) => {
    const items = [...editionQueueRef.current];
    const index = items.findIndex(item => item.key === key);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= items.length) return;
    [items[index], items[target]] = [items[target], items[index]];
    updateEditionQueue(items);
  }, [updateEditionQueue]);
  // =====================================================
  // AUDIO
  // =====================================================

  const audioRef =
    useRef<HTMLAudioElement | null>(null);

  const audioContextRef =
    useRef<AudioContext | null>(null);

  const analyserRef =
    useRef<AnalyserNode | null>(null);

  const sourceRef =
    useRef<MediaElementAudioSourceNode | null>(
      null
    );

  const dataArrayRef =
    useRef<Uint8Array | null>(null);

  const bassFilterRef =
    useRef<BiquadFilterNode | null>(null);

  const midFilterRef =
    useRef<BiquadFilterNode | null>(null);

  const airFilterRef =
    useRef<BiquadFilterNode | null>(null);

  const pannerRef =
    useRef<StereoPannerNode | null>(null);

  const spatialAngleRef =
    useRef<number>(0);

  const playRequestTokenRef =
    useRef<number>(0);

  // =====================================================
  // QUEUE
  // =====================================================

  const [queue, setQueue] =
    useState<Song[]>(songs);

  const [history, setHistory] =
    useState<Song[]>([]);

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [currentSong, setCurrentSong] =
    useState<Song>(songs[0]);

  // =====================================================
  // PLAYBACK
  // =====================================================

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [currentTime, setCurrentTime] =
    useState(0);

  const [duration, setDuration] =
    useState(
      songs[0]?.duration ?? 0
    );

  const [volume, setVolume] =
    useState(1);

  const [muted, setMuted] =
    useState(false);

  // =====================================================
  // MODES
  // =====================================================

  const [shuffle, setShuffle] =
    useState(false);

  const [repeatMode, setRepeatMode] =
    useState<RepeatMode>("off");

  // =====================================================
  // 2060 SONIC ENGINE
  // =====================================================

  const [sonicMode, setSonicMode] =
    useState<SonicMode>("pure");

  const [eqBands, setEqBands] =
    useState<EqBands>(SONIC_PRESETS.pure.eq);

  const [spatialOrbit, setSpatialOrbit] =
    useState(false);

  const [playbackRate, setPlaybackRate] =
    useState<number>(1);

  const [becaliveExperienceId, setBecalveExperienceId] =
    useState<BecalvePlaybackId>("master");
  const selectedExperienceRef = useRef<BecalvePlaybackId>("master");
  const wantsPlaybackRef = useRef(false);

  const becaliveExperience = useMemo<BecalvePlaybackExperience>(
    () =>
      BECALIVE_EXPERIENCES.find((exp) => exp.id === becaliveExperienceId) ??
      BECALIVE_MASTER_EXPERIENCE,
    [becaliveExperienceId]
  );

  const selectBecalveExperience = useCallback((id: BecalvePlaybackId) => {
    selectedExperienceRef.current = id;
    setBecalveExperienceId(id);

    // Start each recording with neutral studio processing.
    setSonicMode("pure");
    setEqBands(SONIC_PRESETS.pure.eq);
    setSpatialOrbit(false);
    setPlaybackRate(1);
  }, []);

  const eqBandsRef = useRef<EqBands>(eqBands);
  useEffect(() => {
    eqBandsRef.current = eqBands;
  }, [eqBands]);
  // =====================================================
  // EXPANDED PLAYER
  // =====================================================

  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = useCallback(() => {
    setExpanded((prev) => !prev);
  }, []);

  // =====================================================
  // LIBRARY
  // =====================================================

  const [likedSongs, setLikedSongs] =
    useState<string[]>([]);

  const [downloadedSongs, setDownloadedSongs] =
    useState<string[]>([]);

  // =====================================================
  // DERIVED
  // =====================================================

  const progress = useMemo(() => {
    if (duration <= 0) {
      return 0;
    }

    return (
      (currentTime / duration) *
      100
    );
  }, [
    currentTime,
    duration,
  ]);

  const isLiked =
    likedSongs.includes(
      currentSong.id
    );

  const isDownloaded =
    downloadedSongs.includes(
      currentSong.id
    );

  // =====================================================
  // CREATE AUDIO ELEMENT
  // =====================================================

  useEffect(() => {
    const audio =
      new Audio();

    audio.crossOrigin = "anonymous";
    audio.preload = "auto";
    audio.volume = volume;

    audioRef.current =
      audio;

    let clockFrame: number | null = null;
    let lastClockUpdate = 0;

    const updatePlaybackClock = (timestamp: number) => {
      if (audio.paused || audio.ended) {
        clockFrame = null;
        return;
      }

      // Update React state every 50ms for smooth lyric synchronization.
      if (timestamp - lastClockUpdate >= 50) {
        setCurrentTime(audio.currentTime);
        lastClockUpdate = timestamp;
      }

      clockFrame = requestAnimationFrame(updatePlaybackClock);
    };

    const startPlaybackClock = () => {
      if (clockFrame !== null) return;
      lastClockUpdate = 0;
      clockFrame = requestAnimationFrame(updatePlaybackClock);
    };

    const stopPlaybackClock = (syncTime = true) => {
      if (clockFrame !== null) {
        cancelAnimationFrame(clockFrame);
        clockFrame = null;
      }

      if (syncTime) {
        setCurrentTime(audio.currentTime);
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata =
      () => {
        if (
          Number.isFinite(
            audio.duration
          )
        ) {
          setDuration(
            audio.duration
          );
        }
      };

    const handlePlay = () => {
      setIsPlaying(true);
      startPlaybackClock();
    };

    const handlePause = () => {
      setIsPlaying(false);
      stopPlaybackClock();
    };

    audio.addEventListener(
      "timeupdate",
      handleTimeUpdate
    );

    audio.addEventListener(
      "loadedmetadata",
      handleLoadedMetadata
    );

    audio.addEventListener(
      "play",
      handlePlay
    );

    audio.addEventListener(
      "pause",
      handlePause
    );

    return () => {
      stopPlaybackClock(false);
      audio.pause();

      audio.removeEventListener(
        "timeupdate",
        handleTimeUpdate
      );

      audio.removeEventListener(
        "loadedmetadata",
        handleLoadedMetadata
      );

      audio.removeEventListener(
        "play",
        handlePlay
      );

      audio.removeEventListener(
        "pause",
        handlePause
      );

      audio.src = "";

      audioRef.current =
        null;

      if (
        audioContextRef.current
      ) {
        void audioContextRef.current.close();
      }

      audioContextRef.current =
        null;

      analyserRef.current =
        null;

      sourceRef.current =
        null;

      dataArrayRef.current =
        null;

      bassFilterRef.current =
        null;

      midFilterRef.current =
        null;

      airFilterRef.current =
        null;

      pannerRef.current =
        null;
    };

    // IMPORTANT:
    // We only create the Audio element once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // =====================================================
  // VOLUME
  // =====================================================

  useEffect(() => {
    const audio =
      audioRef.current;

    if (!audio) {
      return;
    }

    audio.volume =
      muted
        ? 0
        : Math.max(
          0,
          Math.min(
            1,
            volume
          )
        );
  }, [
    volume,
    muted,
  ]);

  // =====================================================
  // AUDIO CONTEXT + 2060 DSP CHAIN
  // =====================================================

  const initializeAudioContext =
    useCallback(
      async () => {
        const audio =
          audioRef.current;

        if (!audio) {
          return;
        }

        if (
          !audioContextRef.current
        ) {
          const context =
            new AudioContext();

          const analyser =
            context.createAnalyser();

          analyser.fftSize =
            256;
          analyser.smoothingTimeConstant =
            0.82;

          const bassFilter =
            context.createBiquadFilter();
          bassFilter.type = "lowshelf";
          bassFilter.frequency.value = 95;
          bassFilter.gain.value = eqBandsRef.current.bass;

          const midFilter =
            context.createBiquadFilter();
          midFilter.type = "peaking";
          midFilter.frequency.value = 1400;
          midFilter.Q.value = 0.9;
          midFilter.gain.value = eqBandsRef.current.mid;

          const airFilter =
            context.createBiquadFilter();
          airFilter.type = "highshelf";
          airFilter.frequency.value = 8500;
          airFilter.gain.value = eqBandsRef.current.air;

          const panner =
            context.createStereoPanner();
          panner.pan.value = 0;

          const source =
            context.createMediaElementSource(
              audio
            );

          source.connect(bassFilter);
          bassFilter.connect(midFilter);
          midFilter.connect(airFilter);
          airFilter.connect(panner);
          panner.connect(analyser);
          analyser.connect(
            context.destination
          );

          audioContextRef.current =
            context;

          analyserRef.current =
            analyser;

          sourceRef.current =
            source;

          bassFilterRef.current =
            bassFilter;

          midFilterRef.current =
            midFilter;

          airFilterRef.current =
            airFilter;

          pannerRef.current =
            panner;

          dataArrayRef.current =
            new Uint8Array(
              analyser.frequencyBinCount
            );
        }

        if (
          audioContextRef.current
            .state ===
          "suspended"
        ) {
          await audioContextRef.current.resume();
        }
      },
      []
    );

  // =====================================================
  // BECALIVE EXPERIENCE SOURCE SWITCHING
  // =====================================================

  // One shared playback path. Source changes cancel older play requests.
  const startPlayback = useCallback(async (song: Song, id: BecalvePlaybackId, restart: boolean) => {
    const audio = audioRef.current;
    if (!audio) return;

    const token = ++playRequestTokenRef.current;
    wantsPlaybackRef.current = true;
    const source = song.id === "becalive" ? getBecaliveAudioSource(id) : song.audio;
    const url = new URL(source, window.location.href).href;

    if (restart || audio.src !== url) {
      audio.pause();
      audio.src = source;
      audio.load();
      audio.playbackRate = playbackRate;
      setCurrentTime(0);
      setDuration(song.id === "becalive" ? BECALIVE_DURATIONS[id] : song.duration ?? 0);
    }

    try {
      await initializeAudioContext();
      if (token !== playRequestTokenRef.current || !wantsPlaybackRef.current) return;
      await audio.play();
      if (token === playRequestTokenRef.current) setIsPlaying(true);
    } catch (error) {
      if (token !== playRequestTokenRef.current) return;
      wantsPlaybackRef.current = false;
      setIsPlaying(false);
      console.error("[MoonWave] PLAY FAILED:", error);
    }
  }, [initializeAudioContext, playbackRate]);

  // Support existing consumers which select a version without pressing Play.
  // Merely navigating never starts audio; a playing version resumes at 0.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || currentSong.id !== "becalive" ||
        selectedExperienceRef.current !== becaliveExperienceId) return;

    const source = getBecaliveAudioSource(becaliveExperienceId);
    if (audio.src === new URL(source, window.location.href).href) return;

    if (wantsPlaybackRef.current) {
      void startPlayback(currentSong, becaliveExperienceId, true);
    } else {
      ++playRequestTokenRef.current;
      audio.pause();
      audio.src = source;
      audio.load();
      audio.playbackRate = playbackRate;
    }
  }, [becaliveExperienceId, currentSong, startPlayback, playbackRate]);

  // =====================================================
  // LIVE DSP SYNC (EQ, PLAYBACK RATE, SPATIAL ORBIT)
  // =====================================================

  useEffect(() => {
    const bass = bassFilterRef.current;
    const mid = midFilterRef.current;
    const air = airFilterRef.current;
    const ctx = audioContextRef.current;

    if (bass && mid && air && ctx) {
      const now = ctx.currentTime;
      bass.gain.setTargetAtTime(eqBands.bass, now, 0.04);
      mid.gain.setTargetAtTime(eqBands.mid, now, 0.04);
      air.gain.setTargetAtTime(eqBands.air, now, 0.04);
    }
  }, [eqBands]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = playbackRate;
  }, [playbackRate, currentSong.id]);

  useEffect(() => {
    const panner = pannerRef.current;
    const ctx = audioContextRef.current;

    if (!spatialOrbit) {
      spatialAngleRef.current = 0;
      if (panner && ctx) {
        panner.pan.setTargetAtTime(0, ctx.currentTime, 0.08);
      }
      return;
    }

    if (!isPlaying) return;

    const preset = SONIC_PRESETS[sonicMode];
    const speed = preset.orbitSpeed || 0.45;
    const depth = preset.orbitDepth || 0.52;

    let frame = 0;
    let lastTs = performance.now();

    const tick = (ts: number) => {
      const dt = Math.min(0.1, (ts - lastTs) / 1000);
      lastTs = ts;
      spatialAngleRef.current =
        (spatialAngleRef.current + dt * speed) % (Math.PI * 2);

      const activePanner = pannerRef.current;
      const activeCtx = audioContextRef.current;
      if (activePanner && activeCtx) {
        const targetPan = Math.sin(spatialAngleRef.current) * depth;
        activePanner.pan.setTargetAtTime(targetPan, activeCtx.currentTime, 0.04);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isPlaying, spatialOrbit, sonicMode]);

  const applySonicPreset = useCallback((mode: SonicMode) => {
    const preset = SONIC_PRESETS[mode];
    setSonicMode(mode);
    setEqBands(preset.eq);
    setSpatialOrbit(preset.spatialOrbit);
  }, []);

  const toggleSpatialOrbit = useCallback(() => {
    setSpatialOrbit((prev) => {
      const next = !prev;
      if (next && sonicMode === "pure") {
        const spatial = SONIC_PRESETS.spatial360;
        setSonicMode("spatial360");
        setEqBands(spatial.eq);
      } else if (!next && sonicMode === "spatial360") {
        const pure = SONIC_PRESETS.pure;
        setSonicMode("pure");
        setEqBands(pure.eq);
      }
      return next;
    });
  }, [sonicMode]);

  const setEqBand = useCallback((band: keyof EqBands, value: number) => {
    const clamped = Math.max(-8, Math.min(8, value));
    setEqBands((prev) => ({
      ...prev,
      [band]: clamped,
    }));
  }, []);

  // =====================================================
  // PLAY SONG
  // =====================================================

  const playSong = useCallback(async (song: Song, id: BecalvePlaybackId = "master") => {
    if (!audioRef.current) return;
    const index = queue.findIndex((item) => item.id === song.id);
    if (index === -1) {
      setQueue((old) => [...old, song]);
      setCurrentIndex(queue.length);
    } else {
      setCurrentIndex(index);
    }
    selectBecalveExperience(song.id === "becalive" ? id : "master");
    setCurrentSong(song);
    await startPlayback(song, id, true);
  }, [queue, selectBecalveExperience, startPlayback]);

  // Resume the same selected recording, including after navigating.
  const play = useCallback(async () => {
    await startPlayback(currentSong, selectedExperienceRef.current, false);
  }, [currentSong, startPlayback]);

  const pause = useCallback(() => {
    wantsPlaybackRef.current = false;
    ++playRequestTokenRef.current;
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;
    if (wantsPlaybackRef.current || !audioRef.current.paused) pause();
    else void play();
  }, [play, pause]);

  // =====================================================
  // SEEK
  // =====================================================

  const seek =
    useCallback(
      (time: number) => {
        const audio =
          audioRef.current;

        if (!audio) {
          return;
        }

        const safeTime =
          Math.max(
            0,
            Math.min(
              time,
              Number.isFinite(audio.duration) && audio.duration > 0
                ? audio.duration
                : duration || time
            )
          );

        audio.currentTime =
          safeTime;

        setCurrentTime(
          safeTime
        );
      },
      [duration]
    );

  // =====================================================
  // NEXT SONG
  // =====================================================

  const nextQueueSong =
    useCallback(
      () => {
        if (
          queue.length === 0
        ) {
          return;
        }

        // Repeat one
        if (
          repeatMode ===
          "one"
        ) {
          void playSong(
            queue[currentIndex], selectedExperienceRef.current
          );

          return;
        }

        let nextIndex =
          currentIndex;

        // Shuffle
        if (
          shuffle &&
          queue.length > 1
        ) {
          do {
            nextIndex =
              Math.floor(
                Math.random() *
                queue.length
              );
          } while (
            nextIndex ===
            currentIndex
          );
        }

        // Normal
        else {
          nextIndex =
            currentIndex + 1;

          if (
            nextIndex >=
            queue.length
          ) {
            if (
              repeatMode ===
              "all"
            ) {
              nextIndex = 0;
            } else {
              pause();

              return;
            }
          }
        }

        setHistory(
          (old) => [
            ...old,
            queue[
            currentIndex
            ],
          ]
        );

        void playSong(
          queue[nextIndex],
          queue[nextIndex].id === currentSong.id ? selectedExperienceRef.current : "master"
        );
      },
      [
        queue,
        currentIndex,
        repeatMode,
        shuffle,
        currentSong.id,
        playSong,
        pause,
      ]
    );

  // =====================================================
  // PREVIOUS SONG
  // =====================================================

  const previousQueueSong =
    useCallback(
      () => {
        if (
          queue.length === 0
        ) {
          return;
        }

        if (
          history.length >
          0
        ) {
          const previous =
            history[
            history.length - 1
            ];

          setHistory(
            (old) =>
              old.slice(
                0,
                -1
              )
          );

          void playSong(
            previous
          );

          return;
        }

        const previousIndex =
          currentIndex === 0
            ? queue.length - 1
            : currentIndex - 1;

        void playSong(
          queue[
          previousIndex
          ]
        );
      },
      [
        history,
        currentIndex,
        queue,
        playSong,
      ]
    );

  // =====================================================

  const switchEdition = useCallback((direction: number) => {
    const ids: BecalvePlaybackId[] = [
      "master",
      ...BECALIVE_AUDIO_EXPERIENCES
        .filter(e => e.status === "ready")
        .map(e => e.id),
    ];
    const index = Math.max(0, ids.indexOf(selectedExperienceRef.current));
    const target = (index + direction + ids.length) % ids.length;
    void playSong(currentSong, ids[target]);
  }, [currentSong, playSong]);

  const playQueuedEdition = useCallback((key: string) => {
    const item = editionQueueRef.current.find(entry => entry.key === key);
    if (!item) return;
    editionHistory.current.push({ key: crypto.randomUUID(), song: currentSong, edition: selectedExperienceRef.current });
    removeEdition(key);
    void playSong(item.song, item.edition);
  }, [currentSong, playSong, removeEdition]);

  const nextSong = useCallback(() => {
    const item = editionQueueRef.current[0];
    if (item) playQueuedEdition(item.key);
    else if (currentSong.id === "becalive") switchEdition(1);
    else nextQueueSong();
  }, [currentSong.id, switchEdition, nextQueueSong, playQueuedEdition]);

  const previousSong = useCallback(() => {
    const item = editionHistory.current.pop();
    if (item) void playSong(item.song, item.edition);
    else if (currentSong.id === "becalive") switchEdition(-1);
    else previousQueueSong();
  }, [currentSong.id, switchEdition, previousQueueSong, playSong]);

  // AUTO NEXT
  // =====================================================

  useEffect(() => {
    const audio =
      audioRef.current;

    if (!audio) {
      return;
    }

    const handleEnded =
      () => {
        wantsPlaybackRef.current = false;
        const item = editionQueueRef.current[0];
        if (item && repeatMode !== "one") playQueuedEdition(item.key);
        else void nextQueueSong();
      };

    audio.addEventListener(
      "ended",
      handleEnded
    );

    return () => {
      audio.removeEventListener(
        "ended",
        handleEnded
      );
    };
  }, [
    nextQueueSong, repeatMode, playQueuedEdition,
  ]);

  // =====================================================
  // PLAY PLAYLIST
  // =====================================================

  const playPlaylist = useCallback((playlistSongs: Song[]) => {
    if (!playlistSongs.length) return;
    const firstSong = playlistSongs[0];
    setQueue(playlistSongs);
    setHistory([]);
    setCurrentIndex(0);
    setCurrentSong(firstSong);
    selectBecalveExperience("master");
    void startPlayback(firstSong, "master", true);
  }, [selectBecalveExperience, startPlayback]);

  // =====================================================
  // QUEUE
  // =====================================================

  const addToQueue = enqueueEdition;
  const playNext = useCallback((song: Song, edition: BecalvePlaybackId = "master") => enqueueEdition(song, edition, true), [enqueueEdition]);

  const removeFromQueue =
    useCallback(
      (id: string) => {
        setQueue(
          (old) =>
            old.filter(
              (song) =>
                song.id !== id
            )
        );
      },
      []
    );

  const clearQueue =
    useCallback(
      () => {
        setQueue([]);
      },
      []
    );

  const moveQueueItem =
    useCallback(
      (
        from: number,
        to: number
      ) => {
        setQueue(
          (old) => {
            if (
              from < 0 ||
              from >=
              old.length ||
              to < 0 ||
              to >=
              old.length
            ) {
              return old;
            }

            const copy =
              [...old];

            const [
              item,
            ] =
              copy.splice(
                from,
                1
              );

            copy.splice(
              to,
              0,
              item
            );

            return copy;
          }
        );
      },
      []
    );

  // =====================================================
  // SHUFFLE
  // =====================================================

  const toggleShuffle = useCallback(() => {
    setShuffle(prev => {
      console.log("Shuffle:", !prev);
      return !prev;
    });
  }, []);

  const playShuffle = useCallback(async () => {
    if (queue.length === 0) return;

    const randomIndex = Math.floor(
      Math.random() * queue.length
    );
    console.log("Random Index:", randomIndex);
    console.log("Random Song:", queue[randomIndex].title);

    setShuffle(true);

    await playSong(queue[randomIndex]);
  }, [queue, playSong]);

  // =====================================================
  // REPEAT
  // =====================================================

  const toggleRepeat =
  useCallback(
    () => {
      setRepeatMode(
        (old) => {
          if (
            old === "off"
          ) {
            return "one";
          }

          if (
            old === "one"
          ) {
            return "all";
          }

          return "off";
        }
      );
    },
    []
  );

  // =====================================================
  // MUTE
  // =====================================================

  const toggleMute =
    useCallback(
      () => {
        setMuted(
          (old) => !old
        );
      },
      []
    );

  // =====================================================
  // LIKE
  // =====================================================

  const toggleLike =
    useCallback(
      (song: Song) => {
        setLikedSongs(
          (old) => {
            if (
              old.includes(
                song.id
              )
            ) {
              return old.filter(
                (id) =>
                  id !==
                  song.id
              );
            }

            return [
              ...old,
              song.id,
            ];
          }
        );
      },
      []
    );

  // =====================================================
  // DOWNLOAD
  // =====================================================

  const toggleDownload =
    useCallback(
      (song: Song) => {
        setDownloadedSongs(
          (old) => {
            if (
              old.includes(
                song.id
              )
            ) {
              return old.filter(
                (id) =>
                  id !==
                  song.id
              );
            }

            return [
              ...old,
              song.id,
            ];
          }
        );
      },
      []
    );

  // =====================================================
  // PUBLIC API
  // =====================================================

  return {
    // Music
    songs,

    // Queue
    queue,
    history,
    currentIndex,

    // Current song
    currentSong,
    currentArtist:
      currentSong.artist,
    currentAlbum:
      currentSong.album,

    // Playback
    isPlaying,
    currentTime,
    duration,
    progress,
    playShuffle,

    // Audio
    volume,
    muted,

    // Modes
    shuffle,
    repeatMode,

    // Library
    likedSongs,
    downloadedSongs,
    isLiked,
    isDownloaded,

    // Status
    hasNext: currentSong.id === "becalive" || queue.length > 1,
    hasPrevious: currentSong.id === "becalive" || queue.length > 1 ||
      history.length > 0,

    // Playback
    play,
    pause,
    togglePlay,
    seek,
    playSong,
    nextSong,
    previousSong,
    playPlaylist,

    // Queue
    editionQueue, enqueueEdition, removeEdition, clearEditions, moveEdition, playQueuedEdition,
    addToQueue,
    playNext,
    removeFromQueue,
    clearQueue,
    moveQueueItem,

    // Library
    toggleLike,
    toggleDownload,

    // Modes
    toggleMute,
    toggleShuffle,
    toggleRepeat,

    // Setters
    setVolume,
    setCurrentSong,
    setCurrentIndex,
    setQueue,

    // Audio refs
    audioRef,
    audioContextRef,
    analyserRef,
    sourceRef,
    dataArrayRef,

    // 2060 Sonic Engine & BECALIVE 8 Experiences
    becaliveExperiences: BECALIVE_EXPERIENCES,
    becaliveExperience,
    selectBecalveExperience,
    sonicMode,
    eqBands,
    spatialOrbit,
    playbackRate,
    spatialAngleRef,
    applySonicPreset,
    toggleSpatialOrbit,
    setEqBand,
    setPlaybackRate,

    // Expanded Player
    expanded,
    setExpanded,
    toggleExpanded,
  };
}