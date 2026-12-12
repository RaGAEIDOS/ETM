"use client";

/** Click-to-load official YouTube facade for the freeCodeCamp track. */

import { useEffect, useRef, useState } from "react";
import { useCopy } from "@/lib/i18n/context";
import { formatNumber } from "@/lib/i18n/config";
import { useProgressStore } from "@/lib/progress/store";
import YouTubeThumbnail from "@/components/YouTubeThumbnail";
import { ExternalLink, Loader2, Play } from "lucide-react";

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

let apiPromise: Promise<boolean> | null = null;

function loadApi(timeoutMs = 10_000): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.YT?.Player) return Promise.resolve(true);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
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
  return apiPromise;
}

const COPY = {
  ar: {
    play: (t: string) => `شغّل الفيديو: ${t}`,
    loading: "جاري تحميل المشغّل…",
    error: "تعذّر تحميل المشغّل — افتح الفيديو على YouTube",
    open: "افتح على YouTube",
    saved: "يُحفظ موضعك تلقائيًا",
    resume: (t: string) => `استئناف من ${t}`,
  },
  en: {
    play: (t: string) => `Play video: ${t}`,
    loading: "Loading the player…",
    error: "The player could not load — open the video on YouTube",
    open: "Open on YouTube",
    saved: "Your position is saved automatically",
    resume: (t: string) => `Resume from ${t}`,
  },
} as const;

export default function FreecodecampVideoFacade({
  youtubeId,
  title,
  videoId,
  courseId,
  watchUrl,
  start,
  end,
}: {
  youtubeId: string;
  title: string;
  videoId: string;
  courseId: string;
  watchUrl: string;
  start?: number;
  end?: number;
}) {
  const c = useCopy(COPY);
  const { ready, file, saveVideoProgress } = useProgressStore();
  const [stage, setStage] = useState<"facade" | "loading" | "playing" | "error">("facade");
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const lastSavedRef = useRef(0);

  const resumeSeconds = file.events
    .filter(
      (e) =>
        e.track === "freecodecamp" &&
        e.type === "video_progress" &&
        e.itemId === videoId,
    )
    .map((e) => Number(e.payload?.seconds ?? 0))
    .reduce((a, b) => (b > a ? b : a), 0);

  useEffect(() => {
    if (stage !== "playing") return;
    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      try {
        const seconds = player.getCurrentTime();
        const duration = player.getDuration();
        if (!Number.isFinite(seconds) || seconds - lastSavedRef.current < 5) return;
        lastSavedRef.current = seconds;
        const percent = duration > 0 ? Math.min(100, Math.round((seconds / duration) * 100)) : 0;
        saveVideoProgress("freecodecamp", videoId, courseId, {
          seconds: Math.round(seconds),
          duration: Math.round(duration),
          percent,
        });
      } catch {
        /* player not ready */
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, videoId, courseId, saveVideoProgress]);

  async function startPlayer() {
    setStage("loading");
    const ok = await loadApi();
    const container = containerRef.current;
    if (!container) {
      setStage("error");
      return;
    }
    if (!ok) {
      const iframe = document.createElement("iframe");
      const params = new URLSearchParams({ rel: "0", modestbranding: "1", playsinline: "1" });
      if (start !== undefined) params.set("start", String(start));
      if (end !== undefined) params.set("end", String(end));
      iframe.src = `https://www.youtube-nocookie.com/embed/${youtubeId}?${params}`;
      iframe.title = title;
      iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.className = "absolute inset-0 h-full w-full";
      container.appendChild(iframe);
      setStage("playing");
      return;
    }
    try {
      playerRef.current = new window.YT!.Player(container, {
        videoId,
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          autoplay: 1,
          ...(start !== undefined ? { start } : {}),
          ...(end !== undefined ? { end } : {}),
        },
        events: {
          onReady: () => {
            setStage("playing");
            const floor = start ?? 0;
            const resume = Math.max(floor, Math.floor(resumeSeconds));
            if (resume > 10 && (end === undefined || resume < end)) {
              try {
                playerRef.current?.seekTo(resume, true);
                lastSavedRef.current = resume;
              } catch {
                /* ignore */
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
  }

  if (stage === "error") {
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-center">
        <p className="font-bold text-white">{c.error}</p>
        <a
          href={watchUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-2 rounded-xl bg-rose-500/20 px-4 py-2 text-sm font-bold text-rose-200"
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
        onClick={startPlayer}
        aria-label={c.play(title)}
        className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black text-start"
      >
        <YouTubeThumbnail
          youtubeId={youtubeId}
          alt={title}
          width={640}
          height={360}
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        />
        <span aria-hidden className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400 text-ink-950 shadow-2xl">
            <Play className="h-8 w-8 fill-current" />
          </span>
        </span>
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <span dir="auto" className="line-clamp-2 max-w-[80%] text-sm font-semibold text-white">
            {title}
          </span>
          {ready && resumeSeconds > 10 && (
            <span className="shrink-0 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-emerald-300">
              {c.resume(
                `${Math.floor(resumeSeconds / 60)}:${String(Math.floor(resumeSeconds % 60)).padStart(2, "0")}`,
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
            <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
            <p className="text-sm">{c.loading}</p>
          </div>
        )}
        <div ref={containerRef} className="absolute inset-0" />
      </div>
      <p className="mt-3 text-xs text-slate-500">{c.saved}</p>
    </div>
  );
}
