"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { X } from "lucide-react";

interface AudioContextValue {
  isPlaying: boolean;
  hasTrack: boolean;
  toggleAudio: () => void;
  enableAudio: () => void;
}

const ZenAudioContext = createContext<AudioContextValue>({
  isPlaying: false,
  hasTrack: false,
  toggleAudio: () => {},
  enableAudio: () => {},
});

export function useZenAudio() {
  return useContext(ZenAudioContext);
}

interface AudioProviderProps {
  audioSrc: string | null;
  children: React.ReactNode;
}

/**
 * Lightweight user-initiated HTML5 background audio player with preload="none"
 * (zero initial load cost), smooth volume fade transitions, and automatic
 * pause/resume when switching browser tabs.
 */
export function AudioProvider({ audioSrc, children }: AudioProviderProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number>(0);
  const userWantedPlayRef = useRef(false);
  const pausedByVisibilityRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [showPromptToast, setShowPromptToast] = useState(false);
  const hasTrack = Boolean(audioSrc);

  // Offer a gentle dismissible prompt on first visit only when a track exists
  useEffect(() => {
    if (!hasTrack) return;
    const dismissed =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("zen-audio-toast-dismissed") === "1";
    if (dismissed) return;

    const timer = window.setTimeout(() => {
      setShowPromptToast(true);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [hasTrack]);

  const fadeVolume = useCallback(
    (targetVolume: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) {
        onComplete?.();
        return;
      }

      window.cancelAnimationFrame(fadeFrameRef.current);
      const startVolume = audio.volume;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        audio.volume = Math.max(
          0,
          Math.min(1, startVolume + (targetVolume - startVolume) * progress)
        );
        if (progress < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(step);
        } else {
          onComplete?.();
        }
      };

      fadeFrameRef.current = window.requestAnimationFrame(step);
    },
    []
  );

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audioSrc || !audio) return;

    userWantedPlayRef.current = true;
    setShowPromptToast(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("zen-audio-toast-dismissed", "1");
    }

    try {
      audio.volume = 0;
      await audio.play();
      setIsPlaying(true);
      fadeVolume(0.28, 1400);
    } catch {
      userWantedPlayRef.current = false;
      setIsPlaying(false);
    }
  }, [audioSrc, fadeVolume]);

  const stopPlayback = useCallback(
    (preservePreference = false) => {
      if (!preservePreference) {
        userWantedPlayRef.current = false;
      }
      setIsPlaying(false);

      const audio = audioRef.current;
      if (audio && !audio.paused) {
        fadeVolume(0, 500, () => {
          audioRef.current?.pause();
        });
      }
    },
    [fadeVolume]
  );

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      stopPlayback(false);
    } else {
      void startPlayback();
    }
  }, [isPlaying, startPlayback, stopPlayback]);

  const enableAudio = useCallback(() => {
    if (!isPlaying) {
      void startPlayback();
    }
  }, [isPlaying, startPlayback]);

  // Automatically pause while tab is hidden and resume smoothly on return
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        if (audioRef.current && !audioRef.current.paused) {
          pausedByVisibilityRef.current = true;
          stopPlayback(true);
        }
      } else if (pausedByVisibilityRef.current && userWantedPlayRef.current) {
        pausedByVisibilityRef.current = false;
        void startPlayback();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [startPlayback, stopPlayback]);

  useEffect(() => {
    const audioEl = audioRef.current;
    return () => {
      window.cancelAnimationFrame(fadeFrameRef.current);
      audioEl?.pause();
    };
  }, []);

  const dismissToast = () => {
    setShowPromptToast(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("zen-audio-toast-dismissed", "1");
    }
  };

  return (
    <ZenAudioContext.Provider
      value={{
        isPlaying,
        hasTrack,
        toggleAudio,
        enableAudio,
      }}
    >
      {audioSrc ? (
        <audio ref={audioRef} src={audioSrc} preload="none" loop />
      ) : null}

      {children}

      {/* Dismissible first-visit audio prompt */}
      {hasTrack && showPromptToast && !isPlaying && (
        <div className="fixed bottom-6 left-6 z-40 max-w-xs sakura-pill px-4 py-2.5 flex items-center gap-3 shadow-lg">
          <span className="text-xs sm:text-sm font-medium text-[#334155]">
            🌸 Play ambient music?
          </span>
          <button
            type="button"
            onClick={enableAudio}
            className="sakura-cta text-xs font-semibold px-3 py-1 rounded-full cursor-pointer"
          >
            Play
          </button>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss ambient music prompt"
            className="text-[#64748B] hover:text-[#1E293B] p-1 rounded-full cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </ZenAudioContext.Provider>
  );
}
