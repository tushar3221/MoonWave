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
  SONIC_PRESETS,
  type BecalveExperience,
  type BecalveExperienceId,
  type EqBands,
  type SonicMode,
} from "@/app/player/sonicEngine";

import {
  getBecaliveAudioSource,
} from "@/app/player/becaliveAudioExperiences";

export type RepeatMode =
  | "off"
  | "all"
  | "one";

export function useAudioPlayer() {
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

  const sourceSwitchTokenRef =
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
    useState<BecalveExperienceId>("moonwave-signature");

  const becaliveExperience = useMemo<BecalveExperience>(
    () =>
      BECALIVE_EXPERIENCES.find((exp) => exp.id === becaliveExperienceId) ??
      BECALIVE_EXPERIENCES.find((exp) => exp.id === "moonwave-signature") ??
      BECALIVE_EXPERIENCES[0],
    [becaliveExperienceId]
  );

  // Experience selection changes only the BECALIVE audio version.
  // Sonic Matrix EQ, spatial controls, and playback speed remain independent.
  const selectBecalveExperience = useCallback((id: BecalveExperienceId) => {
    const exp = BECALIVE_EXPERIENCES.find((item) => item.id === id);
    setBecalveExperienceId(exp?.id ?? "moonwave-signature");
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

          const compressor =
            context.createDynamicsCompressor();
          compressor.threshold.value = -14;
          compressor.knee.value = 18;
          compressor.ratio.value = 3;
          compressor.attack.value = 0.005;
          compressor.release.value = 0.2;

          const source =
            context.createMediaElementSource(
              audio
            );

          source.connect(bassFilter);
          bassFilter.connect(midFilter);
          midFilter.connect(airFilter);
          airFilter.connect(panner);
          panner.connect(compressor);
          compressor.connect(analyser);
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

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || currentSong.id !== "becalive") {
      return;
    }

    const nextSource =
      getBecaliveAudioSource(becaliveExperienceId);

    const nextUrl =
      new URL(nextSource, window.location.href).href;

    // Placeholder modes share the same source.
    // Do not interrupt playback when the file has not changed.
    if (audio.src === nextUrl) {
      return;
    }

    const savedTime = audio.currentTime;
    const wasPlaying = !audio.paused && !audio.ended;
    const token = ++sourceSwitchTokenRef.current;

    let settled = false;

    const handleMetadata = () => {
      if (settled || token !== sourceSwitchTokenRef.current) {
        return;
      }

      settled = true;
      audio.removeEventListener("error", handleError);

      const safeDuration =
        Number.isFinite(audio.duration)
          ? audio.duration
          : currentSong.duration ?? 0;

      const maxSeek =
        Number.isFinite(audio.duration)
          ? Math.max(0, audio.duration - 0.05)
          : savedTime;

      audio.currentTime = Math.min(savedTime, maxSeek);

      setCurrentTime(audio.currentTime);
      setDuration(safeDuration);

      if (wasPlaying) {
        void (async () => {
          try {
            await initializeAudioContext();

            if (token !== sourceSwitchTokenRef.current) {
              return;
            }

            await audio.play();

            if (token === sourceSwitchTokenRef.current) {
              setIsPlaying(true);
            }
          } catch (error) {
            console.error(
              "[MoonWave] BECALIVE EXPERIENCE SWITCH FAILED:",
              error
            );

            if (token === sourceSwitchTokenRef.current) {
              setIsPlaying(false);
            }
          }
        })();
      }
    };

    const handleError = () => {
      if (settled || token !== sourceSwitchTokenRef.current) {
        return;
      }

      settled = true;

      console.error(
        "[MoonWave] Could not load BECALIVE experience:",
        nextSource
      );

      setIsPlaying(false);
    };

    audio.addEventListener("loadedmetadata", handleMetadata);
    audio.addEventListener("error", handleError);

    audio.pause();
    audio.src = nextSource;
    audio.load();

    return () => {
      audio.removeEventListener("loadedmetadata", handleMetadata);
      audio.removeEventListener("error", handleError);

      if (token === sourceSwitchTokenRef.current) {
        sourceSwitchTokenRef.current += 1;
      }
    };
  }, [
    becaliveExperienceId,
    currentSong.id,
    currentSong.duration,
    initializeAudioContext,
  ]);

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

  const playSong =
    useCallback(
      async (song: Song) => {
        const audio =
          audioRef.current;

        if (!audio) {
          console.error(
            "[MoonWave] Audio element missing"
          );

          return;
        }

        const index =
          queue.findIndex(
            (item) =>
              item.id === song.id
          );

        if (index === -1) {
          console.error(
            "[MoonWave] Song not found in queue:",
            song.id
          );

          return;
        }

        const requestToken = ++playRequestTokenRef.current;

        console.log(
          "[MoonWave] CLICK:",
          song.id,
          song.title
        );

        console.log(
          "[MoonWave] AUDIO:",
          song.audio
        );

        // -------------------------------------------------
        // UPDATE UI IMMEDIATELY
        // -------------------------------------------------

        setCurrentSong(
          song
        );

        setCurrentIndex(
          index
        );

        setCurrentTime(
          0
        );

        setDuration(
          song.duration ?? 0
        );

        // -------------------------------------------------
        // LOAD NEW AUDIO
        // -------------------------------------------------

        audio.pause();

        audio.currentTime =
          0;

        audio.src =
          song.id === "becalive"
            ? getBecaliveAudioSource(becaliveExperienceId)
            : song.audio;

        audio.load();

        // -------------------------------------------------
        // PLAY
        // -------------------------------------------------

        try {
          await initializeAudioContext();

          if (requestToken !== playRequestTokenRef.current) return;

          await audio.play();

          if (requestToken !== playRequestTokenRef.current) return;

          console.log("PLAYING:", song.title);

          setIsPlaying(
            true
          );

          console.log(
            "[MoonWave] PLAYING:",
            song.title
          );
        } catch (error) {
          if (requestToken !== playRequestTokenRef.current) return;

          console.error(
            "[MoonWave] PLAY FAILED:",
            error
          );

          setIsPlaying(
            false
          );
        }
      },
      [
        queue,
        initializeAudioContext,
        becaliveExperienceId,
      ]
    );

  // =====================================================
  // PLAY CURRENT
  // =====================================================

  const play =
    useCallback(
      async () => {
        const audio =
          audioRef.current;

        if (!audio) {
          return;
        }

        try {
          // If the audio element has no source yet,
          // load the current song before playing.
          if (
            !audio.src ||
            audio.src === window.location.href
          ) {
            audio.src =
              currentSong.id === "becalive"
                ? getBecaliveAudioSource(becaliveExperienceId)
                : currentSong.audio;

            audio.load();

            setCurrentTime(0);
            setDuration(
              currentSong.duration ?? 0
            );
          }

          await initializeAudioContext();

          await audio.play();

          setIsPlaying(true);
        } catch (error) {
          console.error(
            "[MoonWave] PLAY ERROR:",
            error
          );

          setIsPlaying(false);
        }
      },
      [
        currentSong,
        initializeAudioContext,
        becaliveExperienceId,
      ]
    );

  // =====================================================
  // PAUSE
  // =====================================================

  const pause =
    useCallback(
      () => {
        const audio =
          audioRef.current;

        if (!audio) {
          return;
        }

        audio.pause();

        setIsPlaying(
          false
        );
      },
      []
    );

  // =====================================================
  // TOGGLE PLAY
  // =====================================================

  const togglePlay =
    useCallback(
      () => {
        const audio =
          audioRef.current;

        if (!audio) {
          return;
        }

        if (audio.paused) {
          void play();
        } else {
          pause();
        }
      },
      [
        play,
        pause,
      ]
    );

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
              duration ||
              time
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

  const nextSong =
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
            queue[currentIndex]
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
          queue[nextIndex]
        );
      },
      [
        queue,
        currentIndex,
        repeatMode,
        shuffle,
        playSong,
        pause,
      ]
    );

  // =====================================================
  // PREVIOUS SONG
  // =====================================================

  const previousSong =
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
        void nextSong();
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
    nextSong,
  ]);

  // =====================================================
  // PLAY PLAYLIST
  // =====================================================

  const playPlaylist =
    useCallback(
      (
        playlistSongs: Song[]
      ) => {
        if (
          playlistSongs.length === 0
        ) {
          return;
        }

        const firstSong =
          playlistSongs[0];

        setQueue(
          playlistSongs
        );

        setHistory([]);

        setCurrentIndex(0);

        setCurrentSong(
          firstSong
        );

        setCurrentTime(0);

        setDuration(
          firstSong.duration ?? 0
        );

        // Start the selected playlist immediately.
        // Do not depend on the asynchronous queue state update.
        const audio =
          audioRef.current;

        if (!audio) {
          return;
        }

        const requestToken = ++playRequestTokenRef.current;

        audio.pause();

        audio.currentTime = 0;

        audio.src =
          firstSong.id === "becalive"
            ? getBecaliveAudioSource(becaliveExperienceId)
            : firstSong.audio;

        audio.load();

        void (
          async () => {
            try {
              await initializeAudioContext();

              if (requestToken !== playRequestTokenRef.current) return;

              await audio.play();

              if (requestToken !== playRequestTokenRef.current) return;

              setIsPlaying(true);
            } catch (error) {
              if (requestToken !== playRequestTokenRef.current) return;

              console.error(
                "[MoonWave] PLAYLIST PLAY FAILED:",
                error
              );

              setIsPlaying(false);
            }
          }
        )();
      },
      [
        initializeAudioContext,
        becaliveExperienceId,
      ]
    );

  // =====================================================
  // QUEUE
  // =====================================================

  const addToQueue =
    useCallback(
      (song: Song) => {
        setQueue(
          (old) => [
            ...old,
            song,
          ]
        );
      },
      []
    );

  const playNext = useCallback(
    (song: Song) => {
      setQueue((old) => {
        if (old.length === 0) {
          return [song];
        }

        // Remove the song if it already exists.
        const filteredQueue = old.filter(
          (item) => item.id !== song.id
        );

        // Find the current song again
        // after removing the selected song.
        const newCurrentIndex =
          filteredQueue.findIndex(
            (item) => item.id === currentSong.id
          );

        // If current song somehow isn't in the queue,
        // safely put the song at the beginning.
        if (newCurrentIndex === -1) {
          return [
            song,
            ...filteredQueue,
          ];
        }

        // Insert immediately after current song.
        filteredQueue.splice(
          newCurrentIndex + 1,
          0,
          song
        );

        return filteredQueue;
      });
    },
    [currentSong.id]
  );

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
    hasNext:
      queue.length > 1,
    hasPrevious:
      queue.length > 1 ||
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