"use client";

/**
 * Click-to-load YouTube facade for the @anaHr track.
 *
 * Nothing is requested from YouTube before the click. Playback uses the
 * official IFrame Player API on youtube-nocookie.com and progress is saved as
 * `video_progress` events on the learner's own device (track `anahr`).
 */

import { useEffect, useRef, useState } from "react";
import { AlertCircle, ExternalLink, Loader2, Play } from "lucide-react";
import { useCopy } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";
import YouTubeThumbnail from "@/components/YouTubeThumbnail";

type YTPlayer = {
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  setPlaybackRate: (rate: number) => void;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: { onReady?: () => void; onError?: () => void };
    },
  ) => YTPlayer;
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const RATES = [0.75, 1, 1.25, 1.5, 2] as const;

let ytApiPromise: Promise<boolean> | null = null;

function loadYouTubeIframeApi(timeoutMs = 10000): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.YT?.Player) return Promise.resolve(true);
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise<boolean>((resolve) => {
    const finish = (ok: boolean) => {
      window.clearTimeout(timer);
      resolve(ok);
    };
    const timer = window.setTimeout(() => finish(false), timeoutMs);
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      finish(true);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => finish(false);
    document.head.appendChild(script);
  });
  return ytApiPromise;
}

const COPY = {
  ar: {
    play: (title: string) => `شغّل الفيديو: ${title}`,
    loading: "جاري تحميل المشغّل…",
    errorTitle: "تعذر تحميل الفيديو داخل الصفحة",
    errorBody: "قد يمنع مانع الإعلانات أو الشبكة تشغيل المشغّل هنا. افتح الفيديو مباشرة على YouTube.",
    open: "افتح على YouTube",
    speed: "السرعة:",
    saved: "يُحفظ موضعك تلقائيًا",
    resume: (time: string) => `استئناف من ${time}`,
  },
  en: {
    play: (title: string) => `Play video: ${title}`,
    loading: "Loading the player…",
    errorTitle: "This video could not load inside the page",
    errorBody: "An ad blocker or network rule may be blocking the player. Open the video directly on YouTube.",
    open: "Open on YouTube",
    speed: "Speed:",
    saved: "Your position is saved automatically",
    resume: (time: string) => `Resume from ${time}`,
  },
} as const;

export default function AnahrVideoFacade({
  youtubeId,
  title,
  videoId,
  playlistId,
  watchUrl,
}: {
  youtubeId: string;
  title: string;
  videoId: string;
  playlistId: string;
  watchUrl: string;
}) {
  const c = useCopy(COPY);
  const { ready, file, saveVideoProgress } = useProgressStore();
  const [stage, setStage] = useState<"facade" | "loading" | "playing" | "error">("facade");
  const [apiFallback, setApiFallback] = useState(false);
  const [rate, setRate] = useState(1);
  const [savedPercent, setSavedPercent] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const lastSavedAtRef = useRef(0);

  const resumeSeconds = file.events
    .filter(
      (event) =>
        event.track === "anahr" && event.type === "video_progress" && event.itemId === videoId,
    )
    .map((event) => Number(event.payload?.seconds ?? 0))
    .reduce((a, b) => (b > a ? b : a), 0);

  useEffect(() => {
    if (stage !== "playing" || apiFallback) return;
    const interval = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      try {
        const seconds = player.getCurrentTime();
        const duration = player.getDuration();
        if (!Number.isFinite(seconds)) return;
        if (seconds - lastSavedAtRef.current < 5) return;
        lastSavedAtRef.current = seconds;
        const percent =
          duration > 0 ? Math.min(100, Math.round((seconds / duration) * 100)) : 0;
        saveVideoProgress("anahr", videoId, playlistId, {
          seconds: Math.round(seconds),
          duration: Math.round(duration),
          percent,
        });
        setSavedPercent(percent);
      } catch {
        /* player not ready yet */
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [stage, apiFallback, videoId, playlistId, saveVideoProgress]);

  const mountPlainEmbed = () => {
    if (!containerRef.current) return;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1&playsinline=1`;
    iframe.title = title;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.className = "absolute inset-0 h-full w-full";
    containerRef.current.appendChild(iframe);
  };

  const start = async () => {
    setStage("loading");
    const apiReady = await loadYouTubeIframeApi();
    if (!apiReady || !containerRef.current) {
      setApiFallback(true);
      setStage("playing");
      mountPlainEmbed();
      return;
    }
    try {
      playerRef.current = new window.YT!.Player(containerRef.current, {
        videoId: youtubeId,
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1, autoplay: 1 },
        events: {
          onReady: () => {
            setStage("playing");
            const resume = Math.max(0, Math.floor(resumeSeconds));
            if (resume > 10) {
              try {
                playerRef.current?.seekTo(resume, true);
                lastSavedAtRef.current = resume;
              } catch {
                /* resume is best-effort */
              }
            }
          },
          onError: () => setStage("error"),
        },
      });
      setStage("playing");
    } catch {
      setStage("error");
    }
  };

  const applyRate = (next: number) => {
    setRate(next);
    try {
      playerRef.current?.setPlaybackRate(next);
    } catch {
      /* ignored */
    }
  };

  if (stage === "error") {
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-center">
        <AlertCircle className="mx-auto h-8 w-8 text-rose-400" />
        <p className="mt-3 font-bold text-white">{c.errorTitle}</p>
        <p className="mt-2 text-sm text-slate-400">{c.errorBody}</p>
        <a
          href={watchUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rose-500/20 px-4 py-2 text-sm font-bold text-rose-200 hover:bg-rose-500/30"
        >
          <ExternalLink className="h-4 w-4" />
          {c.open}
        </a>
      </div>
    );
  }

  if (stage === "facade") {
    return (
      <button
        type="button"
        onClick={start}
        aria-label={c.play(title)}
        className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black text-start focus:outline-none focus:ring-2 focus:ring-cyan-400"
      >
        <YouTubeThumbnail
          youtubeId={youtubeId}
          alt={title}
          width={640}
          height={360}
          className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
        <span aria-hidden className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-400 text-ink-950 shadow-2xl transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
            <Play className="h-8 w-8 fill-current sm:h-9 sm:w-9" />
          </span>
        </span>
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
          <span dir="auto" className="line-clamp-2 max-w-[80%] text-sm font-semibold text-white sm:text-base">
            {title}
          </span>
          {ready && resumeSeconds > 10 && (
            <span className="shrink-0 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-cyan-300">
              {c.resume(
                `${Math.floor(resumeSeconds / 60)}:${String(
                  Math.floor(resumeSeconds % 60),
                ).padStart(2, "0")}`,
              )}
            </span>
          )}
        </span>
      </button>
    );
  }

  return (
    <div>
      <div className="etm-video-frame relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
        {stage === "loading" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-300">
            <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
            <p className="text-sm">{c.loading}</p>
          </div>
        )}
        <div ref={containerRef} className="absolute inset-0" />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2" role="group" aria-label={c.speed}>
          <span className="text-xs text-slate-400">{c.speed}</span>
          {RATES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => applyRate(value)}
              aria-pressed={rate === value}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                rate === value
                  ? "border-cyan-400 bg-cyan-500/20 text-cyan-300"
                  : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
              }`}
              dir="ltr"
            >
              {value}×
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-500">
          {savedPercent > 0
            ? `${c.saved} (${formatNumber(savedPercent)}%)`
            : c.saved}
        </span>
      </div>
    </div>
  );
}
