const recordId = ObjectId("6b1a697ee9ff268bc78e20b5");

const sections = [
  ["INTRO", [
    [1, 0.0, "Be Alive"],
    [2, 2.5, "I was Asleep"],
    [3, 5.1, "But now I am Becoming Alive"],
    [4, 7.6, "Don't treat each Orther"],
    [5, 10.1, "Like Machines"],
    [6, 12.6, "We Are Human"],
    [7, 15.2, "With a Heart"],
    [8, 17.7, "Da x 2", "Beats 2 & 4"],
    [9, 20.2, "Ooh"],
    [10, 22.7, "Echoes fading"],
    [11, 25.3, "We forget Who We Are"],
    [13, 30.3, "We forget Why We Alive", "Beat 2"],
    [14, 32.8, "Aaah"],
    [15, 35.4, "Alive"],
    [16, 37.9, "Alive"]
  ]],
  ["VERSE 1", [
    [17, 40.4, "Wake Me from Silence"],
    [19, 45.5, "We treat each orther Like Machine"],
    [20, 48.0, "Machines without a heart"],
    [21, 50.5, "Biting every Stranger"],
    [22, 53.1, "Is a universe torn Apart"],
    [23, 55.6, "What's the diffrene between"],
    [24, 58.1, "A noble Soul AndCriminal Mind"],
    [25, 60.6, "When this World keep teaching Us"],
    [26, 63.2, "To Leave our Humanity behind"],
    [27, 65.7, "If Sambody Reaches for us"],
    [28, 68.2, "Shouldn't We Reach Back too"],
    [29, 70.7, "Maybe the Real Meaning of Life"],
    [30, 73.3, "is hidden in what humans choose to Do"],
    [31, 75.8, "Oooh"]
  ]],
  ["CHORUS 1", [
    [33, 80.8, "Becoming Come Around"],
    [34, 83.4, "Becoming Let's Go"],
    [35, 85.9, "ooh"],
    [36, 88.4, "We forget Who We Are"],
    [38, 93.5, "We forget Why We Are Alive"],
    [39, 96.0, "Becoming"],
    [40, 98.5, "Becoming Alive"],
    [41, 101.0, "Come on"],
    [42, 103.6, "We Were Never Born to Hate"],
    [43, 106.1, "Never Born to Destroy"],
    [44, 108.6, "Maybe Kindness is the Revolution"],
    [45, 111.2, "They tried to Avoid"]
  ]],
  ["VERSE 2", [
    [47, 116.2, "Every Dream Becomes Alive"],
    [48, 118.7, "Ooh"],
    [49, 121.3, "Show me where the future"],
    [50, 123.8, "We just talk to escape Silence"],
    [51, 126.3, "Silence"],
    [52, 128.8, "Laugh just to Survive th Day"],
    [53, 132.0, "Come On", "Beat 2"],
    [54, 133.9, "While Million of Lonely Peaple"],
    [56, 138.9, "Slowly fade Away"],
    [57, 141.5, "We are here to lift each orther"],
    [58, 144.0, "Not Compare who shines the Most"],
    [59, 146.5, "Not to become cold Stearted Stranger"],
    [61, 151.6, "Humanity Becomes the ghost"],
    [62, 154.1, "Becoming Alive"],
    [63, 156.6, "Heart to Heart"],
    [64, 159.2, "Soul to Soul"]
  ]],
  ["BRIDGE", [
    [66, 164.2, "What is Money"],
    [67, 166.7, "Money X 3"],
    [68, 169.3, "Paper With Imaginery Power"],
    [69, 171.8, "What is Society"],
    [70, 174.3, "fear trapped inside towers"],
    [71, 176.8, "The try to convive us"],
    [72, 179.4, "Existence is the only Survival"],
    [73, 181.9, "Work Consume"],
    [74, 184.4, "Repeat"],
    [74, 185.7, "Untill the light With in gone", "Beat 3"],
    [76, 189.5, "But One Awakened Soul"],
    [77, 192.0, "Can shatter generation of blindness"],
    [78, 194.5, "Because Real Power it was Never Voilence"],
    [79, 197.1, "It was Conciousness"],
    [80, 199.6, "Make a Better World Make it Better Place"]
  ]],
  ["FINAL CHORUS & CLIMAX", [
    [81, 202.1, "We Were Never Born to Hate"],
    [82, 204.6, "Never Born to Destroy"],
    [83, 207.2, "Maybe kindress is the Revlution"],
    [85, 212.2, "They tried to Avoid"],
    [86, 214.7, "But we Were Not Born"],
    [87, 217.3, "Just to earn paper and obey"],
    [89, 222.3, "We Were Born with a light"],
    [90, 224.8, "Powerful"],
    [91, 227.4, "Powerful Enough to change the World"],
    [93, 232.4, "It's Not Hard to become kind"],
    [94, 234.9, "It's Not Hard to become Kind"],
    [95, 237.5, "It's Not Hard to Become Kind"],
    [96, 240.0, "ooh"],
    [97, 242.5, "Weare here to Share"],
    [98, 245.1, "Not steal from one another"],
    [99, 247.6, "Because strongest human beings"],
    [100, 250.1, "Are the onces who Heal orthers"],
    [101, 252.6, "Spread Love Sunlight"],
    [102, 255.2, "Spread Peace throwgh Pain"],
    [103, 257.7, "Because one Act of Kindness"],
    [104, 260.2, "Can Rewrite Sambody fute"],
    [105, 262.7, "ooh"]
  ]],
  ["OUTRO", [
    [106, 265.3, "Why hurt Peaple"],
    [107, 267.8, "for temprory Pleasure"],
    [108, 270.3, "While Searching for happiness Inside"],
    [109, 272.9, "Maybe Peace begins"],
    [110, 275.4, "The moment we stop Dividing our Lives"],
    [111, 277.9, "It's not hard to Become kind"],
    [112, 280.4, "Maybe becoming human"],
    [113, 283.0, "Is the purpose of Life"],
    [114, 285.5, "We learned how to Compete"],
    [115, 288.0, "But We Were Born to Connect"],
    [116, 290.5, "We learned Survival"],
    [117, 293.1, "But We Were Created for Meaning"],
    [118, 295.6, "and the future of Humanity"],
    [119, 298.1, "Begins the moment"],
    [120, 300.7, "We truely See each orther"],
    [120, 302.6, "Lovers not fighters", "Beat 4"],
    [121, 303.2, "Multidimension Dreams"],
    [122, 305.7, "Hidden inside Human beings"],
    [124, 310.8, "We are Galaxiess"],
    [125, 313.3, "Pretending to be Ordinary"],
    [127, 318.3, "We are Souls"],
    [128, 320.9, "Trying to Remember our Selves"],
    [130, 325.9, "Becoming Alive"],
    [131, 328.4, "Soul to Soul"],
    [132, 330.9, "Heart to Heart"],
    [133, 333.5, "Heart to Heart"],
    [134, 336.1, "Soul to Soul"],
    [135, 338.6, "Ooh"],
    [136, 341.1, "Heart to Heart"],
    [137, 343.6, "Heart to Heart"],
    [138, 346.2, "Soul to Soul"],
    [139, 348.7, "Ooh"],
    [140, 351.2, "Aah"]
  ]]
];

const current = db.lyrics.findOne({ _id: recordId });

if (!current) {
  throw new Error("Existing BECALIVE published record not found. Nothing changed.");
}

if (
  current.songId !== "becalive" ||
  current.audioUrl !== "/songs/becalive.mp3" ||
  current.status !== "published"
) {
  throw new Error("Record identity check failed. Nothing changed.");
}

const lines = sections.flatMap(([section, entries]) =>
  entries.map(([bar, time, text, beat]) => ({
    time,
    text,
    bar,
    ...(beat ? { beat } : {}),
    section
  }))
);

db.lyrics_backups.insertOne({
  backupAt: new Date(),
  reason: "Before importing official BECALIVE bar arrangement",
  document: current
});

const result = db.lyrics.updateOne(
  { _id: recordId },
  {
    $set: {
      lines,
      syncType: "line",
      updatedAt: new Date()
    }
  }
);

print("BACKUP CREATED");
print("Updated records:", result.modifiedCount);
print("Total imported lyric lines:", lines.length);
print("Sections:", sections.length);
print("Section names:", sections.map(s => s[0]).join(" | "));
