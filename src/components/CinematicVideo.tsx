import { useEffect, useRef, useState } from "react";

export const FINCORE_HERO_VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260809_132544_b6ef0174-ed95-45ad-9a2f-ccb8acfbdce8.mp4";

interface CinematicVideoProps {
  variant?: "hero" | "subtle";
  includeFilterDefinition?: boolean;
  className?: string;
}

export default function CinematicVideo({
  variant = "hero",
  includeFilterDefinition = false,
  className = "",
}: CinematicVideoProps) {
  const primaryRef = useRef<HTMLVideoElement>(null);
  const secondaryRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();

    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const primary = primaryRef.current;
    const secondary = secondaryRef.current;

    if (!primary) return;

    if (reducedMotion) {
      primary.pause();
      secondary?.pause();
      return;
    }

    const tryPlay = (video: HTMLVideoElement | null) => {
      if (!video) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Autoplay may be blocked in constrained browsers; fall back silently
        });
      }
    };

    tryPlay(primary);
    tryPlay(secondary);

    if (variant !== "hero" || !secondary) return;

    const syncLayers = () => {
      if (!primary || !secondary) return;
      if (Math.abs(primary.currentTime - secondary.currentTime) > 0.12) {
        secondary.currentTime = primary.currentTime;
      }
      if (primary.paused && !secondary.paused) {
        secondary.pause();
      } else if (!primary.paused && secondary.paused) {
        tryPlay(secondary);
      }
    };

    primary.addEventListener("timeupdate", syncLayers);
    primary.addEventListener("seeked", syncLayers);
    primary.addEventListener("play", syncLayers);
    primary.addEventListener("pause", syncLayers);

    return () => {
      primary.removeEventListener("timeupdate", syncLayers);
      primary.removeEventListener("seeked", syncLayers);
      primary.removeEventListener("play", syncLayers);
      primary.removeEventListener("pause", syncLayers);
    };
  }, [reducedMotion, variant]);

  if (hasError) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[#050505] ${className}`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#050505] ${className}`}
    >
      {includeFilterDefinition && (
        <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
          <defs>
            <filter id="fincore-cinematic-grade" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="
                  1.10 0.00 0.00 0 -0.02
                  0.00 1.02 0.00 0 -0.01
                  0.00 0.00 0.96 0 -0.01
                  0    0    0    1  0
                "
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Primary video layer */}
      <video
        ref={primaryRef}
        src={FINCORE_HERO_VIDEO_URL}
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="auto"
        onError={() => setHasError(true)}
        className={
          variant === "hero"
            ? "hero-video"
            : "hero-video opacity-22"
        }
      />

      {/* Secondary graded atmospheric lift layer preserving natural red/black contrast */}
      {variant === "hero" && !reducedMotion && (
        <video
          ref={secondaryRef}
          src={FINCORE_HERO_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => {}}
          className="hero-video video-secondary"
        />
      )}

      {/* Directional scrim blending typography into #050505 while keeping right side vivid */}
      {variant === "hero" ? (
        <div className="hero-scrim pointer-events-none absolute inset-0" />
      ) : (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/82 to-[#050505]" />
      )}
    </div>
  );
}
