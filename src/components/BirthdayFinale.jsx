import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  RotateCcw,
  X,
  ChevronLeft,
  ChevronRight,
  Lock,
  Volume2,
  VolumeX,
} from "lucide-react";
import confetti from "canvas-confetti";
import PhotoFrame from "./PhotoFrame";
import {
  BIRTHDAY_LETTER,
  MEMORY_PHOTOS,
  CHAPTER_TWO_AUDIO,
} from "../data/birthdayData";

const FLOATING_HEARTS = [
  { left: "10%", delay: 0, duration: 5.5, size: 14, color: "pink" },
  { left: "26%", delay: 1.2, duration: 6.2, size: 11, color: "sky" },
  { left: "72%", delay: 0.6, duration: 5.8, size: 13, color: "pink" },
  { left: "88%", delay: 1.8, duration: 6.5, size: 12, color: "sky" },
];

export default function BirthdayFinale({
  onReplayGame,
  onLock,
  isMuted,
  isPlaying,
  onToggleMusic,
}) {
  const [filter, setFilter] = useState("all"); // 'all' | 'us' | 'her'
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    confetti({
      particleCount: 60,
      spread: 85,
      origin: { y: 0.25 },
      colors: ["#EC4899", "#F472B6", "#38BDF8", "#7DD3FC", "#FDF2F8"],
    });
  }, []);

  const totalCount = MEMORY_PHOTOS.length;
  const usCount = MEMORY_PHOTOS.filter((p) => p.chapter === "us").length;
  const herCount = MEMORY_PHOTOS.filter((p) => p.chapter === "her").length;

  const filteredPhotos =
    filter === "all"
      ? MEMORY_PHOTOS
      : MEMORY_PHOTOS.filter((p) => p.chapter === filter);

  const selectedPhoto =
    selectedIdx !== null ? filteredPhotos[selectedIdx] : null;

  const navigateModal = (step) => {
    if (selectedIdx === null) return;
    setSelectedIdx(
      (selectedIdx + step + filteredPhotos.length) % filteredPhotos.length
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative px-5 pt-7 pb-10"
    >
      {/* Floating Ambient Pink & Sky Blue Hearts */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden">
        {FLOATING_HEARTS.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: -20, opacity: [0, 0.6, 0] }}
            transition={{
              repeat: Infinity,
              duration: item.duration,
              delay: item.delay,
              ease: "easeOut",
            }}
            style={{ left: item.left }}
            className={`absolute ${
              item.color === "sky" ? "text-sky-400" : "text-pink-400"
            }`}
          >
            <Heart
              style={{ width: item.size, height: item.size }}
              className={
                item.color === "sky"
                  ? "fill-sky-300/80"
                  : "fill-pink-300/80"
              }
            />
          </motion.div>
        ))}
      </div>

      {/* HERO SECTION */}
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <div className="mb-3 flex items-center justify-end">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onToggleMusic}
            aria-label={isMuted ? "Unmute Birthday Jazz" : "Mute Birthday Jazz"}
            title={CHAPTER_TWO_AUDIO.title}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold shadow-sm backdrop-blur-md transition-colors ${
              isMuted || !isPlaying
                ? "border-sky-200/80 bg-white/80 text-[#5E5A75]"
                : "border-transparent bg-gradient-to-r from-pink-500 to-sky-500 text-white shadow-sky-200"
            }`}
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
            <span>
              {isMuted ? "Muted" : isPlaying ? "Birthday Jazz ♪" : "Play ♪"}
            </span>
          </motion.button>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/80 bg-white/80 px-3.5 py-1 text-[11px] font-semibold tracking-widest text-sky-700 uppercase shadow-sm backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-pink-500" />
          Today Is All Yours
        </span>

        <h1 className="mt-3.5 font-serif text-[40px] leading-[1.08] font-semibold tracking-tight text-[#2B2233]">
          Happy Birthday,{" "}
          <span className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-sky-500 bg-clip-text italic text-transparent">
            Labby!
          </span>
        </h1>
      </motion.header>

      {/* THE LOVE LETTER */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative z-10 mt-6"
      >
        <div className="letter-paper relative overflow-hidden rounded-3xl border border-sky-200/75 p-6 shadow-[0_18px_40px_-16px_rgba(78,105,155,0.2)]">
          {/* Wax seal / heart stamp */}
          <div className="mb-4 flex items-center justify-between border-b border-sky-100 pb-3">
            <span className="text-[11px] font-semibold tracking-widest text-sky-500 uppercase">
              {BIRTHDAY_LETTER.dateLine}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-sky-500 text-white shadow-sm">
              <Heart className="h-4 w-4 fill-white" />
            </div>
          </div>

          <h2 className="font-serif text-2xl font-semibold text-[#2B2233]">
            {BIRTHDAY_LETTER.greeting}
          </h2>

          <div className="mt-3.5 space-y-4 text-[14.5px] leading-[1.7] text-[#3F364B]">
            {BIRTHDAY_LETTER.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 border-t border-sky-100/90 pt-4">
            <p className="text-sm text-[#645A73]">{BIRTHDAY_LETTER.closing}</p>
            <p className="mt-1 whitespace-pre-line bg-gradient-to-r from-pink-600 to-sky-600 bg-clip-text font-hand text-[28px] leading-tight text-transparent">
              {BIRTHDAY_LETTER.signature}
            </p>
          </div>
        </div>
      </motion.section>

      {/* MEMORY RECAP GALLERY */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="mt-9"
      >
        <div className="flex flex-col items-center text-center">
          <h3 className="font-serif text-2xl font-semibold text-[#2B2233]">
            Our Memory Scrapbook
          </h3>
          <p className="mt-1 text-xs text-[#645A73]">
            Tap any Polaroid to view it up close
          </p>

          {/* Filter Pills */}
          <div className="mt-4 inline-flex rounded-full border border-white/95 bg-white/75 p-1 shadow-sm backdrop-blur-md">
            {[
              { id: "all", label: `All (${totalCount})` },
              { id: "us", label: `Us (${usCount})` },
              { id: "her", label: `Just You (${herCount})` },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                    setSelectedIdx(null);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-gradient-to-r from-pink-500 to-sky-500 text-white shadow-sm"
                      : "text-[#5E5A75] hover:text-sky-600"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Polaroid Gallery */}
        <div className="mt-5 grid grid-cols-2 gap-3.5">
          {filteredPhotos.map((photo, idx) => {
            const subtleTilt = idx % 2 === 0 ? "-rotate-1" : "rotate-1";
            const isUs = photo.chapter === "us";
            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedIdx(idx)}
                className={`group flex flex-col rounded-2xl border bg-white p-2 pb-3 text-left shadow-[0_10px_22px_-12px_rgba(78,96,140,0.2)] transition-transform hover:rotate-0 ${
                  isUs ? "border-pink-100/90" : "border-sky-100/90"
                } ${subtleTilt}`}
              >
                <div className="aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-sky-50">
                  <PhotoFrame
                    photo={photo}
                    compact
                    className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 line-clamp-2 px-0.5 font-hand text-[16px] leading-tight text-[#2B2233]">
                  {photo.caption}
                </p>
              </motion.button>
            );
          })}
        </div>
      </motion.section>

      {/* BOTTOM ACTIONS */}
      <div className="mt-10 flex flex-col items-center gap-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={onReplayGame}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-white/85 px-5 py-3.5 text-sm font-semibold text-sky-700 shadow-sm backdrop-blur-md transition-colors hover:bg-white"
        >
          <RotateCcw className="h-4 w-4 text-pink-500" />
          <span>Replay Memory Game</span>
        </motion.button>

        <button
          type="button"
          onClick={onLock}
          className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-[#6E6780] transition-colors hover:text-pink-600"
        >
          <Lock className="h-3 w-3" />
          <span>Return to Lock Screen</span>
        </button>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2233]/70 px-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[350px] rounded-3xl border border-sky-100 bg-white p-4 pb-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close photo"
                className="absolute -top-3 -right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#2B2233] shadow-md"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[4/4.5] w-full overflow-hidden rounded-2xl bg-sky-50">
                <PhotoFrame photo={selectedPhoto} className="h-full w-full" />
              </div>

              <div className="mt-4 px-1 text-center">
                <p
                  className={`text-[11px] font-semibold tracking-widest uppercase ${
                    selectedPhoto.chapter === "us"
                      ? "text-pink-500"
                      : "text-sky-500"
                  }`}
                >
                  {selectedPhoto.date}
                </p>
                <p className="mt-1 font-hand text-[23px] leading-snug text-[#2B2233]">
                  “{selectedPhoto.caption}”
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between px-2">
                <button
                  type="button"
                  onClick={() => navigateModal(-1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-50 text-pink-600"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-xs font-medium text-[#6E6780]">
                  {selectedIdx + 1} / {filteredPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => navigateModal(1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-sky-600"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
