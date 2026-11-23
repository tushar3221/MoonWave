"use client";

import Image from "next/image";
import { Play, Shuffle } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="
        relative
        isolate
        overflow-hidden
        rounded-4xl
        border
        border-white/10
        bg-linear-to-r
        from-[#0d0a12]
        via-[#18101f]
        to-[#28121f]
        px-5
        py-8
        shadow-[0_30px_100px_rgba(0,0,0,0.45)]
        sm:px-8
        sm:py-10
        lg:px-12
        lg:py-14
        xl:px-16
        xl:py-16
      "
    >
      {/* =====================================================
          AMBIENT BACKGROUND
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[radial-gradient(circle_at_78%_32%,rgba(168,85,247,0.18),transparent_32%),radial-gradient(circle_at_92%_65%,rgba(244,63,94,0.14),transparent_30%)]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-40
          -top-40
          h-120
          w-120
          rounded-full
          bg-fuchsia-500/10
          blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -bottom-48
          left-1/3
          h-100
          w-100
          rounded-full
          bg-violet-500/8
          blur-[120px]
        "
      />

      {/* =====================================================
          TOP MICRO LABEL
      ====================================================== */}

      <div
        className="
          relative
          z-20
          mb-8
          flex
          items-center
          gap-2
          text-[9px]
          font-semibold
          uppercase
          tracking-[0.32em]
          text-violet-300/70
          sm:text-[10px]
        "
      >
        <span
          className="
            h-1.5
            w-1.5
            rounded-full
            bg-violet-400
            shadow-[0_0_12px_rgba(167,139,250,0.9)]
          "
        />

        <span>MoonWave</span>

        <span className="text-white/20">•</span>

        <span className="text-white/35">
          Curated Session
        </span>
      </div>

      {/* =====================================================
          MOBILE ARTWORK
      ====================================================== */}

      <div
        className="
          relative
          z-10
          mb-8
          flex
          justify-center
          lg:hidden
        "
      >
        <div
          className="
            relative
            h-52
            w-52
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            shadow-[0_30px_80px_rgba(0,0,0,0.55)]
            sm:h-60
            sm:w-60
          "
        >
          <Image
            src="/covers/becalive.jpg"
            alt="BECALIVE"
            fill
            priority
            sizes="240px"
            className="object-cover"
          />

          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-linear-to-t
              from-black/20
              via-transparent
              to-white/5
            "
          />
        </div>
      </div>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <div
        className="
          relative
          z-10
          flex
          flex-col
          gap-10
          lg:flex-row
          lg:items-center
          lg:justify-between
          lg:gap-14
          xl:gap-20
        "
      >
        {/* ===================================================
            LEFT CONTENT
        ==================================================== */}

        <div
          className="
            min-w-0
            max-w-175
            flex-1
            text-center
            lg:text-left
          "
        >
          {/* Eyebrow */}

          <div
            className="
              mb-3
              flex
              items-center
              justify-center
              gap-2
              lg:justify-start
            "
          >
            <span
              className="
                flex
                h-7
                w-7
                items-center
                justify-center
                rounded-lg
                border
                border-violet-400/20
                bg-violet-500/10
                text-violet-300
              "
            >
              <span className="text-xs">✦</span>
            </span>

            <p
              className="
                text-[9px]
                font-bold
                uppercase
                tracking-[0.3em]
                text-violet-300/70
                sm:text-[10px]
              "
            >
              Made For Your Frequency
            </p>
          </div>

          {/* Title */}

          <h1
            className="
              text-[42px]
              font-black
              leading-[0.88]
              tracking-[-0.045em]
              text-white
              sm:text-6xl
              lg:text-7xl
              xl:text-8xl
            "
          >
            Your Evening
            <br />
            <span className="text-white">
              Soundtrack
            </span>
          </h1>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-5
              max-w-142.5
              text-sm
              leading-6
              text-zinc-400
              sm:text-base
              sm:leading-7
              lg:mx-0
              lg:text-lg
            "
          >
            Based on your recent listening, we curated
            something designed for your night.
            <span className="text-violet-300">
              {" "}
              Deep sound. Cinematic energy. Pure MoonWave.
            </span>
          </p>

          {/* Actions */}

          <div
            className="
              mt-7
              flex
              flex-wrap
              justify-center
              gap-3
              lg:justify-start
            "
          >
            {/* Play */}

            <button
              type="button"
              className="
                group
                flex
                h-11
                items-center
                gap-2
                rounded-full
                bg-linear-to-r
                from-violet-500
                to-fuchsia-500
                px-6
                text-sm
                font-bold
                text-white
                shadow-[0_10px_30px_rgba(139,92,246,0.28)]
                transition
                duration-300
                hover:scale-[1.03]
                hover:shadow-[0_14px_40px_rgba(139,92,246,0.4)]
                active:scale-95
              "
            >
              <Play
                size={16}
                fill="currentColor"
              />

              <span>Play Mix</span>
            </button>

            {/* Shuffle */}

            <button
              type="button"
              className="
                flex
                h-11
                items-center
                gap-2
                rounded-full
                border
                border-white/10
                bg-white/5
                px-6
                text-sm
                font-semibold
                text-zinc-200
                backdrop-blur-xl
                transition
                duration-300
                hover:border-white/15
                hover:bg-white/8
                hover:text-white
                active:scale-95
              "
            >
              <Shuffle size={16} />

              <span>Shuffle</span>
            </button>
          </div>

          {/* Stats */}

          <div
            className="
              mt-8
              flex
              justify-center
              gap-8
              border-t
              border-white/6
              pt-6
              lg:justify-start
              lg:gap-10
            "
          >
            <Stat
              value="24M+"
              label="Streams"
            />

            <Stat
              value="#1"
              label="Trending"
              accent
            />

            <Stat
              value="2026"
              label="Released"
            />
          </div>
        </div>

        {/* ===================================================
            DESKTOP ARTWORK
        ==================================================== */}

        <div
          className="
            relative
            hidden
            shrink-0
            lg:block
            lg:h-97.5
            lg:w-97.5
            xl:h-105
            xl:w-105
          "
        >
          {/* Artwork glow */}

          <div
            className="
              pointer-events-none
              absolute
              -inset-8.75
              rounded-full
              bg-fuchsia-500/10
              blur-[60px]
            "
          />

          {/* Artwork frame */}

          <div
            className="
              relative
              h-full
              w-full
              overflow-hidden
              rounded-4xl
              border
              border-white/10
              bg-black/20
              shadow-[0_40px_100px_rgba(0,0,0,0.6)]
            "
          >
            <Image
              src="/covers/becalive.jpg"
              alt="BECALIVE"
              fill
              priority
              sizes="420px"
              className="
                object-cover
                transition
                duration-700
                hover:scale-[1.025]
              "
            />

            {/* Premium glass overlay */}

            <div
              className="
                pointer-events-none
                absolute
                inset-0
                bg-linear-to-t
                from-black/25
                via-transparent
                to-white/5
              "
            />

            {/* Artwork highlight */}

            <div
              className="
                pointer-events-none
                absolute
                inset-x-0
                top-0
                h-px
                bg-linear-to-r
                from-transparent
                via-white/40
                to-transparent
              "
            />
          </div>

          {/* Floating spatial badge */}

          <div
            className="
              absolute
              bottom-4
              left-1/2
              flex
              -translate-x-1/2
              items-center
              gap-2
              rounded-full
              border
              border-white/10
              bg-black/60
              px-3
              py-1.5
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.18em]
              text-zinc-300
              shadow-[0_10px_30px_rgba(0,0,0,0.4)]
              backdrop-blur-xl
            "
          >
            <span
              className="
                flex
                items-end
                gap-0.5
              "
            >
              <span className="h-2 w-0.75 rounded-full bg-violet-400" />
              <span className="h-3 w-0.75 rounded-full bg-violet-300" />
              <span className="h-4 w-0.75 rounded-full bg-violet-200" />
              <span className="h-2.5 w-0.75 rounded-full bg-violet-300" />
            </span>

            <span>Immersive</span>
          </div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM SYSTEM STATUS
      ====================================================== */}

      <div
        className="
          relative
          z-20
          mt-8
          flex
          items-center
          justify-center
          gap-2
          text-[8px]
          font-semibold
          uppercase
          tracking-[0.22em]
          text-zinc-600
          lg:justify-end
        "
      >
        <span>MoonWave Engine</span>

        <span
          className="
            h-1.5
            w-1.5
            rounded-full
            bg-emerald-400
            shadow-[0_0_10px_rgba(52,211,153,0.8)]
          "
        />

        <span className="text-emerald-400/70">
          Active
        </span>
      </div>
    </section>
  );
}

/* ==========================================================
   STAT COMPONENT
========================================================== */

function Stat({
  value,
  label,
  accent = false,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="min-w-16 text-center lg:text-left">
      <div
        className={`
          text-xl
          font-black
          leading-none
          sm:text-2xl
          ${
            accent
              ? "text-violet-300"
              : "text-white"
          }
        `}
      >
        {value}
      </div>

      <div
        className="
          mt-1.5
          text-[8px]
          font-medium
          uppercase
          tracking-[0.16em]
          text-zinc-600
        "
      >
        {label}
      </div>
    </div>
  );
}