import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Unlock, Sparkles, Heart, RotateCcw } from "lucide-react";
import confetti from "canvas-confetti";
import { HER_BIRTHDAY, LOCK_SCREEN_COPY } from "../data/birthdayData";

export default function PasscodeLock({ onUnlock, onPrepareGame }) {
  const [digits, setDigits] = useState("");
  const [status, setStatus] = useState("idle"); // 'idle' | 'error' | 'unlocked'
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  const validateCode = useCallback(
    (code) => {
      if (code === HER_BIRTHDAY) {
        setStatus("unlocked");
        inputRef.current?.blur();
        onPrepareGame?.();
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.45 },
          colors: ["#EC4899", "#F472B6", "#38BDF8", "#7DD3FC", "#FCE7F3"],
        });
        setTimeout(() => {
          onUnlock();
        }, 950);
      } else {
        setStatus("error");
        setTimeout(() => { 
          setDigits("");
          inputRef.current?.focus();
        }, 550);
      }
    },
    [onUnlock, onPrepareGame]
  );

  const handleInputChange = (e) => {
    if (status === "unlocked") return;
    if (status === "error") setStatus("idle");

    const cleaned = e.target.value.replace(/\D/g, "").slice(0, 8);
    setDigits(cleaned);

    if (cleaned.length === 8) {
      setTimeout(() => validateCode(cleaned), 120);
    }
  };

  const handleClear = () => {
    if (status === "unlocked") return;
    setStatus("idle");
    setDigits("");
    inputRef.current?.focus();
  };

  const renderSlotGroup = (startIndex, length, placeholderChars) => (
    <div className="flex items-center gap-1">
      {Array.from({ length }).map((_, offset) => {
        const idx = startIndex + offset;
        const char = digits[idx];
        const isActive =
          isFocused && digits.length === idx && status !== "unlocked";
        const isFilled = Boolean(char);

        return (
          <motion.div
            key={idx}
            animate={
              isFilled
                ? { scale: [1, 1.08, 1] }
                : isActive
                ? {
                    borderColor: [
                      "rgba(236,72,153,0.45)",
                      "rgba(56,189,248,0.9)",
                      "rgba(236,72,153,0.45)",
                    ],
                  }
                : {}
            }
            transition={
              isActive
                ? { repeat: Infinity, duration: 1.4 }
                : { duration: 0.18 }
            }
            className={`flex h-12 w-8.5 items-center justify-center rounded-xl border text-lg font-semibold transition-colors ${
              status === "unlocked"
                ? "border-sky-300 bg-sky-50/90 text-sky-700"
                : status === "error"
                ? "border-pink-400 bg-pink-50 text-pink-600"
                : isFilled
                ? "border-sky-200 bg-white text-[#2B2233] shadow-sm"
                : isActive
                ? "border-pink-400 bg-white/95 text-sky-400 shadow-sm"
                : "border-sky-200/70 bg-white/60 text-sky-400/80"
            }`}
          >
            {char || (
              <span className="text-[11px] font-medium tracking-wider opacity-65">
                {placeholderChars[offset]}
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="flex min-h-full flex-col justify-center px-5 py-10"
    >
      {/* Top Romantic Lock Header */}
      <div className="flex flex-col items-center text-center">
        <motion.div
          animate={
            status === "unlocked"
              ? { scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] }
              : { y: [0, -3, 0] }
          }
          transition={
            status === "unlocked"
              ? { duration: 0.55 }
              : { repeat: Infinity, duration: 3.5, ease: "easeInOut" }
          }
          className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border shadow-sm backdrop-blur-md transition-colors ${
            status === "unlocked"
              ? "border-sky-300 bg-gradient-to-br from-pink-500 to-sky-500 text-white shadow-sky-200"
              : "border-white/90 bg-gradient-to-br from-pink-50 via-white to-sky-50 text-pink-500 shadow-sky-100/80"
          }`}
        >
          {status === "unlocked" ? (
            <Unlock className="h-7 w-7" />
          ) : (
            <Lock className="h-7 w-7" />
          )}
        </motion.div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/80 bg-white/75 px-3 py-1 text-[11px] font-semibold tracking-widest text-sky-700 uppercase backdrop-blur-sm">
          <Sparkles className="h-3 w-3 text-pink-500" />
          {LOCK_SCREEN_COPY.eyebrow}
        </span>

        <h1 className="mt-3.5 font-serif text-4xl font-semibold tracking-tight text-[#2B2233]">
          {LOCK_SCREEN_COPY.title}
        </h1>
        <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-[#645A73]">
          {LOCK_SCREEN_COPY.subtitle}
        </p>
      </div>

      {/* MM / DD / YYYY Interactive Slots (opens native mobile keyboard on tap) */}
      <div className="mt-8 flex flex-col items-center">
        <motion.div
          animate={
            status === "error"
              ? { x: [0, -10, 10, -8, 8, -4, 4, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.42 }}
          onClick={() => inputRef.current?.focus()}
          className="relative flex cursor-text items-center gap-1.5 rounded-2xl border border-white/90 bg-gradient-to-r from-pink-50/70 via-white/80 to-sky-50/70 px-3.5 py-3.5 shadow-[0_12px_30px_-12px_rgba(90,115,165,0.2)] backdrop-blur-md"
        >
          {/* Transparent native numeric input covering the slots for reliable mobile keyboard trigger */}
          <input
            ref={inputRef}
            type="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="off"
            autoFocus
            maxLength={8}
            value={digits}
            onChange={handleInputChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            disabled={status === "unlocked"}
            aria-label="Enter birthday in MMDDYYYY format"
            className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
          />

          {renderSlotGroup(0, 2, "MM")}
          <span className="px-0.5 text-sm font-semibold text-sky-300">/</span>
          {renderSlotGroup(2, 2, "DD")}
          <span className="px-0.5 text-sm font-semibold text-pink-300">/</span>
          {renderSlotGroup(4, 4, "YYYY")}
        </motion.div>

        {/* Feedback / Hint Message */}
        <div className="mt-4 flex min-h-8 items-center justify-center">
          <AnimatePresence mode="wait">
            {status === "error" && (
              <motion.p
                key="error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="rounded-full bg-pink-100/90 px-3.5 py-1 text-xs font-medium text-pink-700"
              >
                {LOCK_SCREEN_COPY.errorHint}
              </motion.p>
            )}
            {status === "unlocked" && (
              <motion.p
                key="unlocked"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-500 to-sky-500 px-4 py-1 text-xs font-semibold text-white shadow-sm"
              >
                <Heart className="h-3.5 w-3.5 fill-white" />
                {LOCK_SCREEN_COPY.successMessage}
              </motion.p>
            )}
            {status === "idle" && (
              <motion.p
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs font-medium tracking-wide text-[#6E6780]"
              >
                {isFocused
                  ? "Type your birth date (MM / DD / YYYY)"
                  : "Tap above to enter your birth date"}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Subtle Clear action when digits are entered */}
        <div className="mt-3 h-7">
          {digits.length > 0 && status !== "unlocked" && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/80 bg-white/80 px-3 py-1 text-xs font-medium text-[#5E5A75] shadow-xs backdrop-blur-sm transition-colors hover:bg-white"
            >
              <RotateCcw className="h-3 w-3 text-pink-500" />
              Clear
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
