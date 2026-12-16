import { useState } from "react";
import { Heart, Camera } from "lucide-react";

/**
 * Renders a memory photo with a graceful editorial Polaroid fallback
 * if the user hasn't dropped their .jpg files into public/images/ yet.
 */
export default function PhotoFrame({ photo, className = "", compact = false }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${
          photo.fallbackTone || "from-rose-100 via-amber-50 to-rose-200"
        } text-center select-none ${className}`}
      >
        {/* Soft decorative bokeh */}
        <div className="pointer-events-none absolute -top-6 -right-6 h-24 w-24 rounded-full bg-white/45 blur-xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-rose-300/30 blur-xl" />

        <div className="relative z-10 flex flex-col items-center px-4">
          <div
            className={`mb-2 flex items-center justify-center rounded-full bg-white/75 text-rose-500 shadow-sm backdrop-blur-sm ${
              compact ? "h-9 w-9" : "h-12 w-12"
            }`}
          >
            {photo.chapter === "us" ? (
              <Heart className={compact ? "h-4 w-4 fill-rose-400" : "h-5 w-5 fill-rose-400"} />
            ) : (
              <Camera className={compact ? "h-4 w-4" : "h-5 w-5"} />
            )}
          </div>
          <p
            className={`font-serif font-semibold text-rose-950/85 ${
              compact ? "text-sm" : "text-lg"
            }`}
          >
            {photo.chapter === "us" ? "Our Memory" : "My Favorite Girl"}
          </p>
          <p
            className={`mt-1 rounded-full bg-white/65 px-2.5 py-0.5 font-mono text-rose-800/80 ${
              compact ? "text-[10px]" : "text-xs"
            }`}
          >
            {photo.src.replace("/images/", "")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={encodeURI(photo.src)}
      alt={photo.caption}
      draggable={false}
      decoding="async"
      loading="eager"
      onError={() => setHasError(true)}
      className={`object-cover select-none ${className}`}
    />
  );
}
