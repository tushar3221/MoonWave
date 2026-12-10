import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const entries: Array<{
  bar: number | null;
  beat?: number;
  endBar?: number;
  text: string;
  note?: string;
}> = [
  // INTRO
  { bar: 1, text: "Be Alive" },
  { bar: 3, endBar: 5, text: "I was asleep but now I am becoming alive" },
  { bar: 6, text: "Don't treat each other like machines" },
  { bar: 7, text: "We are human with a heart" },
  { bar: 8, note: "Bars 5–6 boxed; Bar 8 outside", text: "Da... Da..." },
  { bar: 9, text: "Echoes fading" },
  { bar: 11, text: "We forgot who we are" },
  { bar: 13, text: "We forgot why we are alive" },
  { bar: 14, text: "Aaah" },
  { bar: 15, text: "Alive" },
  { bar: 16, text: "Alive" },

  // VERSE 1
  { bar: 19, text: "We treat each other like mechanisms" },
  { bar: 20, text: "Machines without a heart" },
  { bar: 21, text: "Biting every stranger" },
  { bar: 22, text: "Is a universe torn apart" },
  { bar: 23, text: "What's the difference between" },
  { bar: 24, text: "A noble soul and criminal mind" },
  { bar: 25, text: "When this world keep teaching us" },
  { bar: 26, text: "To leave our humanity behind" },
  { bar: 27, text: "If somebody reaches for us" },
  { bar: 28, text: "Shouldn't we reach back too" },
  { bar: 29, text: "Maybe the real meaning of life" },
  { bar: 30, text: "Is hidden in what humans choose to do" },
  { bar: 31, text: "Ooh" },

  // CHORUS 1
  { bar: 34, endBar: 37, text: "Becoming Alive" },
  { bar: 39, endBar: 41, text: "Soul to Soul" },
  { bar: 42, endBar: 44, text: "Heart to Heart" },
  { bar: 45, endBar: 46, text: "Soul to Soul" },
  { bar: 47, text: "Heart to Heart" },

  // VERSE 2
  { bar: 50, endBar: 51, text: "We just talk to escape silence" },
  { bar: 52, text: "Laugh just to survive the day" },
  { bar: 54, text: "While millions of lonely people" },
  { bar: 56, text: "Slowly fade away" },
  { bar: 57, text: "We are here to lift each other" },
  { bar: 58, text: "Not compare who shines the most" },
  { bar: 60, text: "Not to become cold-hearted strangers" },
  { bar: 61, text: "While humanity becomes a ghost" },
  { bar: 62, text: "Becoming Alive" },
  { bar: 63, text: "Heart to Heart" },
  { bar: 64, text: "Soul to Soul" },

  // BRIDGE
  { bar: 66, text: "What is money" },
  { bar: 68, text: "Paper with imaginary power" },
  { bar: 69, text: "What is society" },
  { bar: 70, text: "Fear trapped inside towers" },
  { bar: 71, text: "They try to convince us" },
  { bar: 72, text: "Existence is only survival" },
  { bar: 73, endBar: 74, text: "Work, consume, repeat" },
  { bar: 75, text: "Until the light within is gone" },
  { bar: 76, beat: 1, text: "But one awakened soul" },
  { bar: 77, beat: 1, text: "Can shatter generations of blindness" },
  { bar: 78, beat: 1, text: "Because real power" },
  { bar: 78, beat: 4, text: "It was never violence" },
  { bar: 79, beat: 1, text: "It was consciousness" },
  { bar: 79, text: "Make a better world" },
  { bar: 80, text: "Make it a better place" },

  // CHORUS 2
  { bar: 81, text: "We were never born to hate" },
  { bar: 82, text: "Never born to destroy" },
  { bar: 83, endBar: 84, text: "Maybe kindness is the revolution" },
  { bar: 85, text: "They tried to avoid" },
  { bar: 86, text: "But we were not born" },
  { bar: 87, text: "Just to earn paper and obey" },
  { bar: 89, text: "We were born with a light" },
  { bar: 91, text: "Powerful enough to change the world" },
  { bar: 93, endBar: 95, text: "It's not hard" },
  { bar: 93, endBar: 95, text: "To become kind" },
  { bar: 96, text: "Ooh" },

  // FINAL VERSE
  { bar: 97, text: "We are here to share" },
  { bar: 98, text: "Not steal from one another" },
  { bar: 99, text: "Because strongest human beings" },
  { bar: 100, text: "Are the ones who heal others" },
  { bar: 101, text: "Spread love like sunlight" },
  { bar: 102, text: "Spread peace through pain" },
  { bar: 103, text: "Because one act of kindness" },
  { bar: 104, text: "Can rewrite somebody's fate" },
  { bar: null, text: "Oh" },
  { bar: null, text: "Oh" },
  { bar: null, text: "Oh" },
  { bar: 106, text: "Why hurt people" },
  { bar: 107, text: "For temporary pleasure" },
  { bar: 108, text: "While searching for happiness inside" },
  { bar: 109, text: "Maybe peace begins" },
  { bar: 110, text: "The moment we stop dividing our lives" },
  { bar: null, text: "My life" },
  { bar: null, text: "My life" },
  { bar: null, text: "My life" },
  { bar: 111, text: "It's not hard to" },
  { bar: 111, text: "To become kind" },
  { bar: 112, text: "Maybe becoming human" },
  { bar: 113, text: "Is the purpose of life" },

  // FINAL BUILD / OUTRO
  { bar: 114, text: "We learned how to compete" },
  { bar: 115, text: "But we were born to connect" },
  { bar: 115, text: "We learned survival" },
  { bar: 116, text: "But we were created for meaning" },
  { bar: 117, text: "And the future of humanity" },
  { bar: 118, text: "Begins the moment" },
  { bar: 118, endBar: 119, text: "We truly see each other again" },
  { bar: 119, text: "Lovers, not fighters" },
  { bar: 120, text: "Lovers, not fighters" },
  { bar: 121, text: "Multidimensional dreams" },
  { bar: 122, text: "Hidden inside human beings" },
  { bar: 124, text: "We are galaxies" },
  { bar: 125, text: "Pretending to be ordinary" },
  { bar: 127, text: "We are souls" },
  { bar: 128, text: "Trying to remember ourselves" },
  { bar: 130, endBar: 131, text: "Becoming Alive" },
  { bar: 132, endBar: 133, text: "Soul to Soul" },
  { bar: 135, endBar: 136, text: "Heart to Heart" },
  { bar: 137, text: "Heart to Heart" },
  { bar: 138, text: "Soul to Soul" },
  { bar: 139, text: "Ooh" },
  { bar: 140, text: "Aah" },
];

async function main() {
  const { default: clientPromise } = await import("../lib/mongodb");
  const client = await clientPromise;

  try {
    const db = client.db("moonDB");
    const songs = db.collection("songs");
    const lyrics = db.collection("lyrics");

    const song = await songs.findOne({ id: "becalive" });

    if (!song?.audio) {
      throw new Error("BECALIVE song or audio URL not found.");
    }

    const now = new Date();

    const lines = entries.map((entry, index) => ({
      ...(entry.bar !== null
        ? {
            time: Number(
              ((((entry.bar - 1) * 4 + ((entry.beat ?? 1) - 1)) * 60) / 95).toFixed(3)
            ),
          }
        : {}),
      text: entry.text,
      ...(entry.bar !== null ? { beat: entry.beat ?? 1 } : {}),
      bar: entry.bar,
      ...(entry.endBar ? { barEnd: entry.endBar } : {}),
      ...(entry.note ? { note: entry.note } : {}),
      timingStatus:
        entry.bar === null
          ? "manual-position-required"
          : entry.beat
            ? "beat-position-confirmed"
            : "bar-estimate",
      order: index,
    }));

    const id = "lyrics-becalive-en-logicpro-v2";

    await lyrics.updateOne(
      { id },
      {
        $set: {
          songId: "becalive",
          audioExperienceId: null,
          audioUrl: song.audio,
          language: "en",
          status: "draft",
          syncType: "none",
          source: {
            type: "user-provided",
            attribution: "Provided by the artist. Logic Pro arrangement.",
          },
          timing: {
            tempo: 95,
            timeSignature: "4/4",
            projectStartBar: 1,
            projectEndBar: 145,
            secondsPerBar: (4 * 60) / 95,
            status: "mixed-bar-and-beat-estimates",
          },
          lines,
          updatedAt: now,
        },
        $setOnInsert: {
          id,
          createdAt: now,
        },
      },
      { upsert: true }
    );

    console.log("===== BECALIVE LOGIC PRO LYRICS =====");
    console.log({
      id,
      songId: "becalive",
      lines: lines.length,
      status: "draft",
      timing: "Mixed bar-start estimates and confirmed beat positions",
      publishedLyricsChanged: false,
    });
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("BECALIVE lyrics migration failed:", error);
  process.exitCode = 1;
});
