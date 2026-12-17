import { useState, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  Heart,
  Sparkles,
  MailOpen,
  RotateCcw,
  ArrowRight,
  Volume2,
  VolumeX,
  Play,
  Pause,
} from "lucide-react";
import confetti from "canvas-confetti";
import PhotoFrame from "./PhotoFrame";
import {
  MEMORY_PHOTOS,
  CHAPTER_MILESTONE,
  CHAPTER_ONE_AUDIO,
  CHAPTER_TWO_AUDIO,
} from "../data/birthdayData";

const SLIDE_DURATION_MS = 4000;

const cardVariants = {
  enter: {
    scale: 0.93,
    opacity: 0,
    y: 22,
  },
  center: ({ stackIndex, restingTilt, scale, translateY }) => ({
    scale,
    opacity: stackIndex <= 2 ? 1 - stackIndex * 0.08 : 0,
    y: translateY,
    rotate: restingTilt,
    transition: {
      duration: 0.24,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
  exit: (dir) => ({
    x: (dir || 1) * 340,
    opacity: 0,
    rotate: (dir || 1) * 14,
    scale: 0.94,
      transition: {
        duration: 0.32,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function PolaroidCard({
  photo,
  isTop,
  stackIndex,
  isAutoPlaying,
  isDragging,
  onDragStateChange,
  onSwipeOut,
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-14, 0, 14]);
  const keepOpacity = useTransform(x, [-130, -35, 0, 35, 130], [1, 0, 0, 0, 1]);

  const restingTilt = stackIndex === 0 ? 0 : stackIndex === 1 ? -2.8 : 2.8;
  const scale = 1 - stackIndex * 0.045;
  const translateY = stackIndex * 10;

  const handleDragEnd = (_, info) => {
    onDragStateChange(false);
    if (!isTop) return;
    if (Math.abs(info.offset.x) > 95 || Math.abs(info.velocity.x) > 450) {
      const dir = info.offset.x >= 0 ? 1 : -1;
      onSwipeOut(dir);
    }
  };

  const isChapterOneCard = photo.chapter === "us";

  return (
    <motion.div
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : restingTilt,
        zIndex: 30 - stackIndex,
      }}
      custom={{ stackIndex, restingTilt, scale, translateY }}
      variants={cardVariants}
      initial="enter"
      animate="center"
      exit="exit"
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragStart={() => onDragStateChange(true)}
      onDragEnd={handleDragEnd}
      whileDrag={{ cursor: "grabbing", scale: 1.02 }}
      className={`polaroid-shadow absolute inset-x-0 top-0 mx-auto w-full max-w-[318px] rounded-[22px] border bg-white p-3.5 pb-4 ${
        isChapterOneCard ? "border-pink-100/90" : "border-sky-100/90"
      } ${isTop ? "cursor-grab touch-pan-y" : "pointer-events-none"}`}
    >
      {/* Keep the photo stationary while the card itself transitions. */}
      <div className="relative aspect-[4/3.9] w-full overflow-hidden rounded-[14px] bg-sky-50">
        <PhotoFrame photo={photo} className="h-full w-full" />

        {/* Video-like slide progress bar at top of frame */}
        {isTop && isAutoPlaying && !isDragging && (
          <div className="pointer-events-none absolute inset-x-2.5 top-2 z-10 h-1 overflow-hidden rounded-full bg-black/15">
            <motion.div
              key={`slide-progress-${photo.id}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: SLIDE_DURATION_MS / 1000,
                ease: "linear",
              }}
              style={{ originX: 0 }}
              className="h-full w-full rounded-full bg-gradient-to-r from-pink-200 via-white to-sky-200 shadow-xs"
            />
          </div>
        )}

        {/* Subtle chapter ribbon */}
        <span
          className={`absolute top-4.5 left-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase shadow-sm ${
            isChapterOneCard ? "text-pink-600" : "text-sky-600"
          }`}
        >
          {isChapterOneCard ? "Chapter 1 • Us" : "Chapter 2 • You"}
        </span>

        {/* Swipe indicator stamp */}
        {isTop && (
          <motion.div
            style={{ opacity: keepOpacity }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-sky-500/15"
          >
            <div className="flex items-center gap-1.5 rounded-full border-2 border-white bg-gradient-to-r from-pink-500 to-sky-500 px-4 py-1.5 text-sm font-semibold text-white shadow-lg">
              <Heart className="h-4 w-4 fill-white" />
              Keep Memory
            </div>
          </motion.div>
        )}
      </div>

      {/* Polaroid Handwritten Caption Area */}
      <div className="mt-3 px-1 text-center">
        <p
          className={`text-[11px] font-semibold tracking-widest uppercase ${
            isChapterOneCard ? "text-pink-400" : "text-sky-500"
          }`}
        >
          {photo.date}
        </p>
        <p className="mt-1 font-hand text-[20px] leading-snug text-[#2B2233]">
          “{photo.caption}”
        </p>
      </div>
    </motion.div>
  );
}

export default function MemoryDeck({
  onComplete,
  isMuted,
  isPlaying,
  onToggleMusic,
  onTrackChange,
  onEnsureAudio,
}) {
  const total = MEMORY_PHOTOS.length;
  const [unlockedCount, setUnlockedCount] = useState(0);
  const [exitDirection, setExitDirection] = useState(1);
  const [showMilestone, setShowMilestone] = useState(false);
  const [milestoneShown, setMilestoneShown] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const isAllUnlocked = unlockedCount >= total;
  const progressPercent = Math.round((unlockedCount / total) * 100);
  const currentPhoto = MEMORY_PHOTOS[unlockedCount];
  const visibleStack = MEMORY_PHOTOS.slice(unlockedCount, unlockedCount + 3);
  const currentTrack =
    unlockedCount < CHAPTER_MILESTONE.afterIndex ? "chapter1" : "chapter2";

  // Sync active audio track with App's persistent player
  useEffect(() => {
    onTrackChange(currentTrack);
  }, [currentTrack, onTrackChange]);

  // Decode upcoming photos before they reach the top of the deck so their
  // file reads and image decoding do not compete with the slide transition.
  useEffect(() => {
    // The next card is already mounted in the visible stack. Decode the card
    // after it so image work is done before that card reaches the top.
    MEMORY_PHOTOS.slice(unlockedCount + 2, unlockedCount + 3).forEach((photo) => {
      const image = new Image();
      image.src = encodeURI(photo.src);
      image.decode?.().catch(() => {});
    });
  }, [unlockedCount]);

  // Keep the phone display awake while autoplay is running. The browser
  // releases wake locks when the page is hidden, so request one again when
  // the user returns to the slideshow.
  useEffect(() => {
    if (!isAutoPlaying || isAllUnlocked || !("wakeLock" in navigator)) return;

    let isActive = true;
    let isRequestPending = false;
    let wakeLock = null;

    const requestWakeLock = async () => {
      if (
        !isActive ||
        isRequestPending ||
        document.visibilityState !== "visible"
      ) {
        return;
      }

      isRequestPending = true;
      try {
        wakeLock = await navigator.wakeLock.request("screen");
        if (!isActive) await wakeLock.release();
      } catch {
        // Wake Lock is optional and may be unavailable or denied by the device.
      } finally {
        isRequestPending = false;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") requestWakeLock();
    };

    requestWakeLock();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isActive = false;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (wakeLock && !wakeLock.released) wakeLock.release().catch(() => {});
    };
  }, [isAutoPlaying, isAllUnlocked]);

  // Auto-advance from Chapter 1 milestone into Chapter 2
  useEffect(() => {
    if (!showMilestone) return;
    const timer = setTimeout(() => {
      setShowMilestone(false);
    }, 2600);
    return () => clearTimeout(timer);
  }, [showMilestone]);

  // Trigger final confetti burst when all photos are unlocked
  useEffect(() => {
    if (isAllUnlocked) {
      const fire = (angle, originX) =>
        confetti({
          particleCount: 50,
          angle,
          spread: 65,
          origin: { x: originX, y: 0.6 },
          colors: ["#EC4899", "#F472B6", "#38BDF8", "#7DD3FC", "#FDF2F8"],
        });
      fire(60, 0.2);
      fire(120, 0.8);
    }
  }, [isAllUnlocked]);

  const advanceMemory = useCallback(
    (direction = 1) => {
      if (unlockedCount >= total || showMilestone) return;

      const nextCount = unlockedCount + 1;
      const nextTrack =
        nextCount < CHAPTER_MILESTONE.afterIndex ? "chapter1" : "chapter2";
      onEnsureAudio(nextTrack);

      setExitDirection(direction);
      setUnlockedCount(nextCount);

      if (nextCount === CHAPTER_MILESTONE.afterIndex && !milestoneShown) {
        setMilestoneShown(true);
        setTimeout(() => {
          setShowMilestone(true);
          confetti({
            particleCount: 45,
            spread: 70,
            origin: { y: 0.55 },
            colors: ["#EC4899", "#F472B6", "#38BDF8", "#7DD3FC"],
          });
        }, 320);
      }
    },
    [unlockedCount, total, showMilestone, milestoneShown, onEnsureAudio]
  );

  // Auto-advance every picture like a video slideshow
  useEffect(() => {
    if (!isAutoPlaying || isAllUnlocked || showMilestone || isDragging) return;

    const timer = setTimeout(() => {
      advanceMemory(1);
    }, SLIDE_DURATION_MS);

    return () => clearTimeout(timer);
  }, [
    unlockedCount,
    isAutoPlaying,
    isAllUnlocked,
    showMilestone,
    isDragging,
    advanceMemory,
  ]);

  const handleStepBack = () => {
    if (unlockedCount <= 0 || showMilestone) return;
    setUnlockedCount((prev) => Math.max(0, prev - 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45 }}
      className="relative flex min-h-full flex-col justify-between px-5 pt-6 pb-6"
    >
      {/* Top Progress Header */}
      <div>
        <div className="flex items-center justify-between">
          <div>
            <p
              className={`text-[11px] font-semibold tracking-widest uppercase ${
                currentPhoto?.chapter === "her"
                  ? "text-sky-600"
                  : "text-pink-500"
              }`}
            >
              {isAllUnlocked
                ? "All Memories Collected"
                : currentPhoto?.chapter === "us"
                ? "Chapter 1 • Our Moments"
                : "Chapter 2 • Just You"}
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#2B2233]">
              {unlockedCount} / {total} Memories Unlocked
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={onToggleMusic}
              aria-label={isMuted ? "Unmute music" : "Mute music"}
              title={
                currentTrack === "chapter1"
                  ? CHAPTER_ONE_AUDIO.title
                  : CHAPTER_TWO_AUDIO.title
              }
              className={`flex h-10 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold shadow-sm backdrop-blur-md transition-colors ${
                isMuted || !isPlaying
                  ? "border-sky-200/80 bg-white/80 text-[#5E5A75]"
                  : "border-transparent bg-gradient-to-r from-pink-500 to-sky-500 text-white shadow-sky-200"
              }`}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
              <span>{isMuted ? "Muted" : isPlaying ? "♪" : "Play ♪"}</span>
            </motion.button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/95 bg-white/85 text-pink-500 shadow-sm backdrop-blur-md">
              <Heart
                className={`h-5 w-5 transition-transform ${
                  unlockedCount > 0 ? "fill-pink-500 scale-105" : ""
                }`}
              />
            </div>
          </div>
        </div>

        {/* Pink-to-Sky Glowing Progress Bar */}
        <div className="relative mt-3.5 h-2.5 w-full rounded-full bg-sky-100/90 p-0.5 shadow-inner">
          <motion.div
            className="relative h-full rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-400 to-sky-400"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ type: "spring", stiffness: 180, damping: 22 }}
          >
            {unlockedCount > 0 && (
              <motion.div
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ repeat: Infinity, duration: 1.4 }}
                className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-[0_0_10px_rgba(56,189,248,0.75)]"
              >
                <Heart className="h-2.5 w-2.5 fill-pink-500 text-pink-500" />
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Center: 3D Stacked Polaroid Deck OR Final Unlock Card */}
      <div className="relative my-4 flex flex-1 flex-col items-center justify-center">
        {!isAllUnlocked ? (
          <div className="relative h-[415px] w-full max-w-[318px]">
            <AnimatePresence initial={false} custom={exitDirection}>
              {visibleStack
                .slice()
                .reverse()
                .map((photo, reversedIdx) => {
                  const stackIndex = visibleStack.length - 1 - reversedIdx;
                  return (
                    <PolaroidCard
                      key={photo.id}
                      photo={photo}
                      isTop={stackIndex === 0}
                      stackIndex={stackIndex}
                      isAutoPlaying={isAutoPlaying}
                      isDragging={isDragging}
                      onDragStateChange={setIsDragging}
                      onSwipeOut={advanceMemory}
                    />
                  );
                })}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="w-full max-w-[320px] rounded-3xl border border-white/95 bg-white/85 p-7 text-center shadow-xl backdrop-blur-md"
          >
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [0, -3, 3, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-sky-500 text-white shadow-lg shadow-sky-200"
            >
              <MailOpen className="h-8 w-8" />
            </motion.div>

            <span className="inline-flex items-center gap-1 rounded-full bg-sky-100/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-sky-700 uppercase">
              <Sparkles className="h-3 w-3 text-pink-500" />
              {total} / {total} Unlocked
            </span>

            <h3 className="mt-3 font-serif text-3xl font-semibold text-[#2B2233]">
              Your Letter Is Ready
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#645A73]">
              Every single favorite memory of ours—and of you—has been kept. Ready
              for your birthday message?
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={onComplete}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-400 to-sky-500 px-5 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(236,72,153,0.45)] transition-all hover:brightness-105"
            >
              <span>Unlock Birthday Message 💌</span>
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Bottom Playback & Swipe Controls */}
      {!isAllUnlocked ? (
        <div className="flex flex-col items-center gap-2.5">
          <div className="flex w-full max-w-[318px] items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handleStepBack}
              disabled={unlockedCount === 0}
              aria-label="Previous memory"
              className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/95 bg-white/85 text-[#5E5A75] shadow-sm backdrop-blur-md transition-opacity disabled:opacity-35"
            >
              <RotateCcw className="h-4.5 w-4.5" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="flex h-13 items-center justify-center gap-1.5 rounded-2xl border border-sky-200/80 bg-white/85 px-4 text-xs font-semibold text-sky-700 shadow-sm backdrop-blur-md transition-colors hover:bg-white"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="h-4 w-4 fill-sky-600 text-sky-600" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-pink-500 text-pink-500" />
                  <span>Play</span>
                </>
              )}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => advanceMemory(1)}
              className="flex h-13 flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-sky-500 px-4 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(56,189,248,0.45)] transition-all hover:brightness-105"
            >
              <Heart className="h-4 w-4 fill-white" />
              <span>Keep ❤️</span>
            </motion.button>
          </div>

          <p className="text-[11px] font-medium text-[#6E6780]">
            {isAutoPlaying
              ? "Playing memories automatically • Swipe or pause anytime"
              : "Paused • Tap Play, swipe, or tap Keep ❤️"}
          </p>
        </div>
      ) : (
        <div className="h-6" />
      )}

      {/* Chapter 1 Milestone Overlay */}
      <AnimatePresence>
        {showMilestone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-[#2B2233]/30 px-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="w-full max-w-[320px] rounded-3xl border border-white/95 bg-[#FFF9FC]/95 p-6 text-center shadow-2xl backdrop-blur-md"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-100 to-sky-100 text-sky-600">
                <Sparkles className="h-6 w-6 text-pink-500" />
              </div>
              <span className="text-[11px] font-bold tracking-widest text-sky-600 uppercase">
                {CHAPTER_MILESTONE.badge}
              </span>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#2B2233]">
                {CHAPTER_MILESTONE.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#645A73]">
                {CHAPTER_MILESTONE.subtitle}
              </p>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setShowMilestone(false)}
                className="relative mt-5 flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-pink-500 to-sky-500 px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-sky-200"
              >
                <motion.span
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.6, ease: "linear" }}
                  className="pointer-events-none absolute inset-y-0 left-0 bg-white/20"
                />
                <span className="relative z-10">
                  {CHAPTER_MILESTONE.buttonLabel}
                </span>
                <ArrowRight className="relative z-10 h-4 w-4" />
              </motion.button>
              <p className="mt-2.5 text-[11px] font-medium text-[#6E6780]">
                Continuing automatically...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
