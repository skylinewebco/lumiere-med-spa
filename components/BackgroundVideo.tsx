"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Props = {
  src: string;
  poster: string;
  className?: string;
  /** Gradient overlay classes layered above the video for text legibility. */
  overlayClassName?: string;
  /** Above-the-fold hero should load eagerly; secondary clips lazily. */
  priority?: boolean;
  /** Defer loading the video until it nears the viewport (perf for below-fold). */
  lazy?: boolean;
};

/**
 * A background video engineered to play CONTINUOUSLY and never stop:
 * - autoPlay + loop + muted + playsInline satisfies iOS Safari autoplay rules.
 * - We re-issue play() whenever the tab becomes visible again, whenever the
 *   element fires `pause`, and on the first user interaction — so scrolling
 *   away and back, tab-switching, or mobile power-saving never leave it frozen.
 * - The poster image renders instantly (and as a graceful fallback); the video
 *   fades in once it can play. Below-fold clips mount only when near the
 *   viewport so we never download two videos at once.
 */
export function BackgroundVideo({
  src,
  poster,
  className = "",
  overlayClassName,
  priority = false,
  lazy = false,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(!lazy);
  const [ready, setReady] = useState(false);

  // Lazily mount the <video> when the section approaches the viewport.
  useEffect(() => {
    if (mounted) return;
    const el = wrapRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !mounted) return;

    const play = () => {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible") play();
    };
    const onPause = () => play();
    const onEnded = () => {
      video.currentTime = 0;
      play();
    };
    const onReady = () => {
      setReady(true);
      play();
    };

    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);
    video.addEventListener("canplay", onReady);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", play);
    window.addEventListener("pageshow", play);
    document.addEventListener("touchstart", play, { once: true, passive: true });
    document.addEventListener("click", play, { once: true });

    play();

    return () => {
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("canplay", onReady);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", play);
      window.removeEventListener("pageshow", play);
    };
  }, [mounted]);

  return (
    <div ref={wrapRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Poster renders instantly and stays behind the video as a fallback. */}
      <Image
        src={poster}
        alt=""
        aria-hidden
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      {mounted && (
        <video
          ref={ref}
          autoPlay
          loop
          muted
          playsInline
          preload={priority ? "auto" : "metadata"}
          poster={poster}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
      <div
        className={
          overlayClassName ??
          "absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70"
        }
      />
    </div>
  );
}
