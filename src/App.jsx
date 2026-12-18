import { useState, useRef, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import PasscodeLock from "./components/PasscodeLock";
import MemoryDeck from "./components/MemoryDeck";
import BirthdayFinale from "./components/BirthdayFinale";
import {
  CHAPTER_ONE_AUDIO,
  CHAPTER_TWO_AUDIO,
  MEMORY_PHOTOS,
} from "./data/birthdayData";

/**
 * 3-Stage Romantic Birthday Web Application
 * - Stage 1 ("lock"):   Birthday passcode login (MMDDYYYY)
 * - Stage 2 ("game"):   36-card 3D Polaroid memory slideshow
 * - Stage 3 ("finale"): Love letter + 36-photo Polaroid scrapbook
 */
export default function App() {
  const [stage, setStage] = useState("lock");
  const [gameTrack, setGameTrack] = useState("chapter1"); // 'chapter1' | 'chapter2'
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const chapter1AudioRef = useRef(null);
  const chapter2AudioRef = useRef(null);

  const prepareOpeningMemories = useCallback(() => {
    MEMORY_PHOTOS.slice(0, 2).forEach((photo) => {
      const image = new Image();
      image.src = encodeURI(photo.src);
      image.decode?.().catch(() => {});
    });
  }, []);

  const activeTrack =
    stage === "lock" ? null : stage === "finale" ? "chapter2" : gameTrack;

  const getAudioPair = useCallback(() => {
    const active =
      activeTrack === "chapter1"
        ? chapter1AudioRef.current
        : activeTrack === "chapter2"
        ? chapter2AudioRef.current
        : null;
    const inactive =
      activeTrack === "chapter1"
        ? chapter2AudioRef.current
        : activeTrack === "chapter2"
        ? chapter1AudioRef.current
        : null;
    return { active, inactive };
  }, [activeTrack]);

  // Sync background audio across stages & chapters without interrupting Chapter 2 -> Finale
  useEffect(() => {
    const ch1 = chapter1AudioRef.current;
    const ch2 = chapter2AudioRef.current;
    if (!ch1 || !ch2) return;

    const { active, inactive } = getAudioPair();

    if (!active) {
      ch1.pause();
      ch1.currentTime = 0;
      ch2.pause();
      ch2.currentTime = 0;
      setIsPlaying(false);
      return;
    }

    if (inactive) {
      inactive.pause();
      inactive.currentTime = 0;
    }

    active.volume = 0.45;
    if (isMuted) {
      active.pause();
      setIsPlaying(false);
    } else if (active.paused) {
      const playPromise = active.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      setIsPlaying(true);
    }
  }, [activeTrack, isMuted, getAudioPair]);

  const ensureAudioPlaying = useCallback(
    (targetTrack = activeTrack) => {
      if (isMuted || !targetTrack) return;
      const target =
        targetTrack === "chapter1"
          ? chapter1AudioRef.current
          : chapter2AudioRef.current;
      if (!target) return;

      target.volume = 0.45;
      if (target.paused) {
        target
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    },
    [activeTrack, isMuted]
  );

  const toggleMusic = useCallback(() => {
    const { active } = getAudioPair();
    if (!active) return;

    if (isMuted) {
      setIsMuted(false);
      active.volume = 0.45;
      active
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else if (!isPlaying) {
      active.volume = 0.45;
      active
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setIsMuted(true);
      active.pause();
      setIsPlaying(false);
    }
  }, [getAudioPair, isMuted, isPlaying]);

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center bg-gradient-to-br from-pink-50 via-[#F5F7FC] to-sky-100 sm:py-6">
      {/* Subtle desktop ambient glow behind the mobile app frame */}
      <div className="pointer-events-none fixed inset-0 hidden overflow-hidden sm:block">
        <div className="absolute top-[-10%] left-[16%] h-96 w-96 rounded-full bg-pink-200/55 blur-3xl" />
        <div className="absolute right-[16%] bottom-[-10%] h-96 w-96 rounded-full bg-sky-200/65 blur-3xl" />
      </div>

      {/* Persistent Background Audio Players */}
      <audio
        ref={chapter1AudioRef}
        src={encodeURI(CHAPTER_ONE_AUDIO.src)}
        loop
        preload="auto"
      />
      <audio
        ref={chapter2AudioRef}
        src={encodeURI(CHAPTER_TWO_AUDIO.src)}
        loop
        preload="auto"
      />

      {/* Centered Mobile-First App Container (390px–430px) */}
      <main className="paper-grain relative flex min-h-dvh w-full max-w-[430px] flex-col overflow-x-hidden overflow-y-auto bg-[#FFF9FC] sm:min-h-[820px] sm:max-h-[92dvh] sm:rounded-[38px] sm:border sm:border-white/95 sm:shadow-[0_28px_70px_-20px_rgba(78,96,140,0.24)] md:max-w-[768px] no-scrollbar">
        {/* Soft inner top pink-to-sky gradient */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-60 bg-gradient-to-br from-pink-100/55 via-sky-100/40 to-transparent" />

        <div className="relative z-10 flex flex-1 flex-col">
          <AnimatePresence mode="wait">
            {stage === "lock" && (
              <PasscodeLock
                key="stage-lock"
                onPrepareGame={prepareOpeningMemories}
                onUnlock={() => {
                  setGameTrack("chapter1");
                  setStage("game");
                }}
              />
            )}

            {stage === "game" && (
              <MemoryDeck
                key="stage-game"
                isMuted={isMuted}
                isPlaying={isPlaying}
                onToggleMusic={toggleMusic}
                onTrackChange={setGameTrack}
                onEnsureAudio={ensureAudioPlaying}
                onComplete={() => setStage("finale")}
              />
            )}

            {stage === "finale" && (
              <BirthdayFinale
                key="stage-finale"
                isMuted={isMuted}
                isPlaying={isPlaying}
                onToggleMusic={toggleMusic}
                onReplayGame={() => {
                  setGameTrack("chapter1");
                  setStage("game");
                }}
                onLock={() => setStage("lock")}
              />
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
