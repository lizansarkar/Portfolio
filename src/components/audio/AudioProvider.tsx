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
  isEnabled: boolean;
  toggleAudio: () => void;
  enableAudio: () => void;
  playZenChime: (pitchIndex?: number) => void;
}

const ZenAudioContext = createContext<AudioContextValue>({
  isPlaying: false,
  isEnabled: false,
  toggleAudio: () => {},
  enableAudio: () => {},
  playZenChime: () => {},
});

export function useZenAudio() {
  return useContext(ZenAudioContext);
}

const PENTATONIC_FREQUENCIES = [1046.5, 1174.66, 1318.51, 1567.98, 1760.0];

/**
 * Synthesizes a zero-KB delicate Zen wind-chime note via Web Audio API.
 */
function triggerWebAudioChime(
  ctx: AudioContext,
  pitchIndex?: number,
  volume = 0.045
) {
  if (ctx.state === "suspended") {
    void ctx.resume();
  }

  const now = ctx.currentTime;
  const freq =
    PENTATONIC_FREQUENCIES[
      Math.abs(pitchIndex ?? Math.floor(Math.random() * 5)) %
        PENTATONIC_FREQUENCIES.length
    ];

  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  harmonic.type = "triangle";
  harmonic.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

  osc.connect(gain);
  harmonic.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + 0.9);
  harmonic.stop(now + 0.9);
}

interface AudioProviderProps {
  audioSrc: string | null;
  children: React.ReactNode;
}

/**
 * Manages lazy-loaded ambient Zen breeze audio, smooth fade-in/fade-out transitions,
 * tab visibility pausing, and zero-KB Web Audio micro-SFX.
 */
export function AudioProvider({ audioSrc, children }: AudioProviderProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const webAudioCtxRef = useRef<AudioContext | null>(null);
  const ambientGainRef = useRef<GainNode | null>(null);
  const ambientNodesRef = useRef<{ stop: () => void } | null>(null);
  const fadeFrameRef = useRef<number>(0);
  const wasPlayingBeforeHideRef = useRef(false);

  const [isEnabled, setIsEnabled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPromptToast, setShowPromptToast] = useState(false);

  // Show gentle dismissible audio prompt briefly after first paint
  useEffect(() => {
    const dismissed =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("zen-audio-toast-dismissed") === "1";
    if (dismissed) return;

    const timer = window.setTimeout(() => {
      setShowPromptToast(true);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  const getOrCreateAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!webAudioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        webAudioCtxRef.current = new AudioCtx();
      }
    }
    return webAudioCtxRef.current;
  }, []);

  const stopProceduralBreeze = useCallback(() => {
    if (ambientNodesRef.current) {
      ambientNodesRef.current.stop();
      ambientNodesRef.current = null;
    }
    ambientGainRef.current = null;
  }, []);

  const startProceduralBreeze = useCallback(() => {
    const ctx = getOrCreateAudioContext();
    if (!ctx) return;

    if (ctx.state === "suspended") {
      void ctx.resume();
    }
    if (ambientNodesRef.current) return;

    // Gentle filtered pink-noise wind synthesizer (0 KB fallback when MP3/OGG is absent)
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.04;
    }

    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 380;
    filter.Q.value = 0.9;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.12;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.5);

    source.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    source.start();
    lfo.start();

    ambientGainRef.current = masterGain;
    ambientNodesRef.current = {
      stop: () => {
        try {
          source.stop();
          lfo.stop();
        } catch {
          // Ignore already-stopped source errors during cleanup
        }
      },
    };
  }, [getOrCreateAudioContext]);

  const fadeHtmlAudio = useCallback(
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
    setIsEnabled(true);
    setShowPromptToast(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("zen-audio-toast-dismissed", "1");
    }

    if (audioSrc && audioRef.current) {
      try {
        audioRef.current.volume = 0;
        await audioRef.current.play();
        setIsPlaying(true);
        fadeHtmlAudio(0.22, 1500);
        return;
      } catch {
        // Fall back to synthesized Zen breeze if browser blocks or asset fails
      }
    }

    startProceduralBreeze();
    setIsPlaying(true);
    const ctx = getOrCreateAudioContext();
    if (ctx) {
      triggerWebAudioChime(ctx, 2, 0.04);
    }
  }, [audioSrc, fadeHtmlAudio, getOrCreateAudioContext, startProceduralBreeze]);

  const stopPlayback = useCallback(() => {
    setIsPlaying(false);

    if (audioSrc && audioRef.current && !audioRef.current.paused) {
      fadeHtmlAudio(0, 650, () => {
        audioRef.current?.pause();
      });
    }

    if (ambientGainRef.current && webAudioCtxRef.current) {
      const ctx = webAudioCtxRef.current;
      ambientGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
      ambientGainRef.current.gain.linearRampToValueAtTime(
        0.0001,
        ctx.currentTime + 0.5
      );
      window.setTimeout(stopProceduralBreeze, 520);
    }
  }, [audioSrc, fadeHtmlAudio, stopProceduralBreeze]);

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      setIsEnabled(false);
      stopPlayback();
    } else {
      void startPlayback();
    }
  }, [isPlaying, startPlayback, stopPlayback]);

  const enableAudio = useCallback(() => {
    if (!isPlaying) {
      void startPlayback();
    }
  }, [isPlaying, startPlayback]);

  const playZenChime = useCallback(
    (pitchIndex?: number) => {
      if (!isEnabled && !isPlaying) return;
      const ctx = getOrCreateAudioContext();
      if (ctx) {
        triggerWebAudioChime(ctx, pitchIndex);
      }
    },
    [getOrCreateAudioContext, isEnabled, isPlaying]
  );

  // Auto-pause when tab is hidden and smoothly resume when returning
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        if (isPlaying) {
          wasPlayingBeforeHideRef.current = true;
          stopPlayback();
        }
      } else if (wasPlayingBeforeHideRef.current && isEnabled) {
        wasPlayingBeforeHideRef.current = false;
        void startPlayback();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isEnabled, isPlaying, startPlayback, stopPlayback]);

  useEffect(() => {
    return () => {
      window.cancelAnimationFrame(fadeFrameRef.current);
      stopProceduralBreeze();
    };
  }, [stopProceduralBreeze]);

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
        isEnabled,
        toggleAudio,
        enableAudio,
        playZenChime,
      }}
    >
      {audioSrc ? (
        <audio ref={audioRef} src={audioSrc} preload="none" loop />
      ) : null}

      {children}

      {/* Dismissible first-visit ambient Zen breeze prompt */}
      {showPromptToast && !isPlaying && (
        <div className="fixed bottom-6 left-6 z-40 max-w-xs sakura-pill px-4 py-2.5 flex items-center gap-3 shadow-lg animate-fade-in">
          <span className="text-xs sm:text-sm font-medium text-[#334155]">
            🌸 Enable ambient Zen breeze?
          </span>
          <button
            type="button"
            onClick={enableAudio}
            className="sakura-cta text-xs font-semibold px-3 py-1 rounded-full cursor-pointer"
          >
            Enable
          </button>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss ambient audio prompt"
            className="text-[#64748B] hover:text-[#1E293B] p-1 rounded-full cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </ZenAudioContext.Provider>
  );
}
