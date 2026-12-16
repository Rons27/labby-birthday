/**
 * ============================================================================
 * 🎂 BIRTHDAY APP CONFIGURATION & CONTENT
 * ============================================================================
 * Edit this single file to customize her name, birthday passcode, all
 * memory photos/captions, and your final birthday love letter.
 * ============================================================================
 */

export const HER_NAME = "Chesca";

// 8-digit passcode in MMDDYYYY format (Dec 18, 1999)
export const HER_BIRTHDAY = "12181999";

export const LOCK_SCREEN_COPY = {
  eyebrow: "A Little Surprise",
  title: "For Chesca/Labby",
  subtitle: "Enter your birthday to unlock what I made for you",
  errorHint: "Hmm, try again birthday girl! Hint: MMDDYYYY",
  successMessage: "Happy Birthday, my love ✨",
};

/**
 * Memory Photos
 * - Chapter 1 ("us"): All 19 photos from /images/withher/ in order (1 -> 15,
 *   ending with her mom and her whole family)
 * - Chapter 2 ("her"): /images/her-1.jpg -> /images/her-10.jpg
 *
 * Place static image files in: public/images/
 */
export const MEMORY_PHOTOS = [
  // --- CHAPTER 1: OUR PHOTOS TOGETHER (public/images/withher/) ---
  {
    id: "us-1",
    chapter: "us",
    src: "/images/withher/1. Our Memory began.jfif",
    date: "Chapter 01 • Memory 01",
    caption: "Where our memory quietly began.",
    fallbackTone: "from-rose-100 via-amber-50 to-rose-200",
  },
  {
    id: "us-2",
    chapter: "us",
    src: "/images/withher/2. i never get tired of hearing.jfif",
    date: "Chapter 01 • Memory 02",
    caption: "That laugh I never get tired of hearing.",
    fallbackTone: "from-amber-100 via-rose-50 to-orange-100",
  },
  {
    id: "us-3",
    chapter: "us",
    src: "/images/withher/3 Coffe dates that always turn into hours of talking.jfif",
    date: "Chapter 01 • Memory 03",
    caption: "Coffee dates that always turn into hours of talking.",
    fallbackTone: "from-rose-100 via-pink-50 to-stone-200",
  },
  {
    id: "us-4",
    chapter: "us",
    src: "/images/withher/4. My favorite view is always anywhere next to you.jfif",
    date: "Chapter 01 • Memory 04",
    caption: "My favorite view is always anywhere next to you.",
    fallbackTone: "from-orange-100 via-rose-50 to-amber-100",
  },
  {
    id: "us-5a",
    chapter: "us",
    src: "/images/withher/5 Spontaneous adventures  and getting lost together.jfif",
    date: "Chapter 01 • Memory 05",
    caption: "Spontaneous adventures & getting lost together.",
    fallbackTone: "from-pink-100 via-rose-50 to-amber-100",
  },
  {
    id: "us-5b",
    chapter: "us",
    src: "/images/withher/5.jfif",
    date: "Chapter 01 • Memory 06",
    caption: "Late-night car smiles & flowers just for you.",
    fallbackTone: "from-rose-100 via-stone-100 to-rose-200",
  },
  {
    id: "us-6a",
    chapter: "us",
    src: "/images/withher/6 Golder hours hitsd differently when youre in the frame.jfif",
    date: "Chapter 01 • Memory 07",
    caption: "Golden hour hits differently when you're in the frame.",
    fallbackTone: "from-amber-100 via-orange-50 to-rose-100",
  },
  {
    id: "us-6b",
    chapter: "us",
    src: "/images/withher/6.jfif",
    date: "Chapter 01 • Memory 08",
    caption: "Under the twilight sky, my favorite person beside me.",
    fallbackTone: "from-rose-100 via-amber-50 to-pink-100",
  },
  {
    id: "us-7",
    chapter: "us",
    src: "/images/withher/7 Even the ordinatry errands feel like dates with you.jfif",
    date: "Chapter 01 • Memory 09",
    caption: "Even the ordinary errands feel like dates with you.",
    fallbackTone: "from-rose-100 via-stone-100 to-pink-100",
  },
  {
    id: "us-8",
    chapter: "us",
    src: "/images/withher/8 your hand in mine is still my safest place.jfif",
    date: "Chapter 01 • Memory 10",
    caption: "Your hand in mine is still my safest place.",
    fallbackTone: "from-rose-200 via-amber-50 to-pink-100",
  },
  {
    id: "us-9",
    chapter: "us",
    src: "/images/withher/9 A hunder inside jokes later still my favorite person.jfif",
    date: "Chapter 01 • Memory 11",
    caption: "A hundred inside jokes later, still my favorite person.",
    fallbackTone: "from-pink-100 via-amber-50 to-rose-100",
  },
  {
    id: "us-10",
    chapter: "us",
    src: "/images/withher/10.jfif",
    date: "Chapter 01 • Memory 12",
    caption: "Salty air, sandy feet, and your cutest wink by the sea.",
    fallbackTone: "from-rose-100 via-orange-50 to-rose-200",
  },
  {
    id: "us-11",
    chapter: "us",
    src: "/images/withher/11.jfif",
    date: "Chapter 01 • Memory 13",
    caption: "Golden sunshine by the waves with a flower in your hair.",
    fallbackTone: "from-amber-100 via-yellow-50 to-rose-100",
  },
  {
    id: "us-12",
    chapter: "us",
    src: "/images/withher/12.jfif",
    date: "Chapter 01 • Memory 14",
    caption: "Quick Dunkin' Donuts & coffee dates that feel like home.",
    fallbackTone: "from-rose-100 via-pink-50 to-amber-100",
  },
  {
    id: "us-13",
    chapter: "us",
    src: "/images/withher/13.jfif",
    date: "Chapter 01 • Memory 15",
    caption: "Matching smiles on our cozy afternoon coffee date.",
    fallbackTone: "from-orange-100 via-rose-50 to-stone-100",
  },
  {
    id: "us-14",
    chapter: "us",
    src: "/images/withher/14.jfif",
    date: "Chapter 01 • Memory 16",
    caption: "Chasing mountain views in matching jackets.",
    fallbackTone: "from-stone-100 via-amber-50 to-rose-100",
  },
  {
    id: "us-15",
    chapter: "us",
    src: "/images/withher/15.jfif",
    date: "Chapter 01 • Memory 17",
    caption: "Holding hands in our favorite cozy corner.",
    fallbackTone: "from-rose-100 via-amber-50 to-pink-100",
  },
  {
    id: "us-mom",
    chapter: "us",
    src: "/images/withher/with her mother.jfif",
    date: "Chapter 01 • Memory 18",
    caption: "Grateful for sweet dinners with you and your mom.",
    fallbackTone: "from-amber-100 via-rose-50 to-rose-200",
  },
  {
    id: "us-family",
    chapter: "us",
    src: "/images/withher/with her the whole family.jfif",
    date: "Chapter 01 • Memory 19",
    caption: "And sharing unforgettable nights with your whole family.",
    fallbackTone: "from-rose-200 via-pink-50 to-amber-100",
  },

  // --- CHAPTER 2: MY FAVORITE PHOTOS OF YOU (public/images/her/) ---
  {
    id: "her-1a",
    chapter: "her",
    src: "/images/her/1 first.jfif",
    date: "Chapter 02 • Memory 01",
    caption: "Sun-kissed breeze, ocean behind you, and my favorite smile.",
    fallbackTone: "from-rose-100 via-pink-50 to-rose-200",
  },
  {
    id: "her-1b",
    chapter: "her",
    src: "/images/her/1.jfif",
    date: "Chapter 02 • Memory 02",
    caption: "Sunset ATV rides and that yellow flower looking cute on you.",
    fallbackTone: "from-amber-100 via-rose-50 to-pink-100",
  },
  {
    id: "her-2",
    chapter: "her",
    src: "/images/her/2.jfif",
    date: "Chapter 02 • Memory 03",
    caption: "Brave, playful, and always down for adventure.",
    fallbackTone: "from-emerald-50 via-amber-50 to-rose-100",
  },
  {
    id: "her-3",
    chapter: "her",
    src: "/images/her/3.jfif",
    date: "Chapter 02 • Memory 04",
    caption: "Even your 'tamang duda' look is way too cute for me.",
    fallbackTone: "from-amber-100 via-stone-50 to-rose-100",
  },
  {
    id: "her-4",
    chapter: "her",
    src: "/images/her/4.webp",
    date: "Chapter 02 • Memory 05",
    caption: "One wink from you and my whole heart melts.",
    fallbackTone: "from-rose-100 via-stone-100 to-pink-100",
  },
  {
    id: "her-5",
    chapter: "her",
    src: "/images/her/5.jpg",
    date: "Chapter 02 • Memory 06",
    caption: "Living your best main-character moment in pink.",
    fallbackTone: "from-pink-100 via-rose-50 to-amber-100",
  },
  {
    id: "her-6",
    chapter: "her",
    src: "/images/her/6.webp",
    date: "Chapter 02 • Memory 07",
    caption: "Effortlessly pretty, every single angle.",
    fallbackTone: "from-orange-100 via-rose-50 to-pink-100",
  },
  {
    id: "her-7",
    chapter: "her",
    src: "/images/her/7.jpg",
    date: "Chapter 02 • Memory 08",
    caption: "At the top of Fansipan, still shining brighter than the view.",
    fallbackTone: "from-pink-100 via-sky-50 to-rose-100",
  },
  {
    id: "her-8",
    chapter: "her",
    src: "/images/her/8.jpg",
    date: "Chapter 02 • Memory 09",
    caption: "Sky-high views, but you're still my favorite sight.",
    fallbackTone: "from-amber-100 via-sky-50 to-rose-100",
  },
  {
    id: "her-9",
    chapter: "her",
    src: "/images/her/9.jfif",
    date: "Chapter 02 • Memory 10",
    caption: "Retro records behind you, timeless beauty in front.",
    fallbackTone: "from-rose-200 via-amber-50 to-pink-100",
  },
  {
    id: "her-10",
    chapter: "her",
    src: "/images/her/10.jfif",
    date: "Chapter 02 • Memory 11",
    caption: "Up-close perfection with the sweetest smile.",
    fallbackTone: "from-rose-100 via-pink-50 to-rose-200",
  },
  {
    id: "her-11",
    chapter: "her",
    src: "/images/her/11.jfif",
    date: "Chapter 02 • Memory 12",
    caption: "Hardworking, glowing, and cute even on shift.",
    fallbackTone: "from-sky-50 via-rose-50 to-amber-100",
  },
  {
    id: "her-12a",
    chapter: "her",
    src: "/images/her/12.jfif",
    date: "Chapter 02 • Memory 13",
    caption: "Sending a little finger heart straight to mine.",
    fallbackTone: "from-pink-100 via-rose-50 to-emerald-50",
  },
  {
    id: "her-12b",
    chapter: "her",
    src: "/images/her/12.jpg",
    date: "Chapter 02 • Memory 14",
    caption: "Strolling through colorful streets looking like a dream.",
    fallbackTone: "from-amber-100 via-rose-50 to-sky-100",
  },
  {
    id: "her-13",
    chapter: "her",
    src: "/images/her/13.jfif",
    date: "Chapter 02 • Memory 15",
    caption: "Soft eyes behind your glasses—always so captivating.",
    fallbackTone: "from-rose-100 via-stone-50 to-amber-100",
  },
  {
    id: "her-14",
    chapter: "her",
    src: "/images/her/14.jfif",
    date: "Chapter 02 • Memory 16",
    caption: "That scrunched-up happy laugh I adore so much.",
    fallbackTone: "from-amber-100 via-rose-50 to-rose-100",
  },
  {
    id: "her-15-last",
    chapter: "her",
    src: "/images/her/15 last pic.jfif",
    date: "Chapter 02 • Finale",
    caption:
      "My favorite place will always be right beside you—holding your hand, making hearts by the sea, and loving you forever.",
    fallbackTone: "from-rose-200 via-sky-50 to-amber-100",
  },
];

export const CHAPTER_ONE_AUDIO = {
  src: "/sounds/Gehlee – Closer Piano Instrumental Clyde Pianist.mp3",
  title: "Closer • Piano",
};

export const CHAPTER_TWO_AUDIO = {
  src: "/sounds/Wish Records - Happy Birthday - Birthday Jazz Collection.mp3",
  title: "Birthday Jazz",
};

export const CHAPTER_MILESTONE = {
  afterIndex: MEMORY_PHOTOS.filter((photo) => photo.chapter === "us").length,
  badge: "Chapter 1 Complete",
  title: "Us, Always & Forever",
  subtitle: "Now for my absolute favorite person in the whole world...",
  buttonLabel: "Continue to Chapter 2",
};

export const BIRTHDAY_LETTER = {
  dateLine: "Today & Always",
  greeting: "My Dearest Chesca (Labby),",
  paragraphs: [
    "Happy, happy birthday, Labby ko! Putting these little memories together reminded me just how lucky I am to have you in my life not just on your birthday, but in all the quiet, ordinary moments in between.",
    "Thank you for your warmth, your patience, your laugh that instantly fixes my worst days, and the gentle way you make everything around you feel like home (kahit minsan mainit ang ulo mo, hahaha). Watching you grow, chase your dreams, and shine as yourself is one of my favorite things in this world I'm so proud of you, Labby.",
    "I hope this year brings you soft mornings, loud laughter, answered prayers, and every bit of the love you so effortlessly give to everyone else. No matter where life takes us, I'll always be right by your side, cheering the loudest for you. I love you so much, forever and ever. God bless you.",
  ],
  closing: "Forever yours,",
  signature: "Your Boyfriend,\nRonnie/Labby ❤️",
};
