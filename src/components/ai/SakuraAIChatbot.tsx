"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { AnimatePresence, motion } from "motion/react";
import { RotateCcw, Send, Sparkles, X } from "lucide-react";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";
import { QUICK_PROMPT_ANSWERS } from "@/data/portfolio-context";

interface SakuraAIChatbotProps {
  blossomSrc: string | null;
}

const QUICK_PROMPTS = [
  "Tech Stack 🌸",
  "AI Workflow 🌸",
  "Hire Lizan 🌸",
] as const;

const WELCOME_ID = "lizan-welcome";

const INITIAL_ASSISTANT_MESSAGE: UIMessage = {
  id: WELCOME_ID,
  role: "assistant",
  parts: [
    {
      type: "text",
      text: "Hi! I'm Lizan's AI Career Assistant. Ask me anything about his **5x–10x AI workflow**, **ViewRoom 360°**, **EduPortal**, **Omnimate** experience, or how to hire him.",
    },
  ],
};

/**
 * Safely renders markdown links [label](url), inline **bold**, bare URLs, and emails as React elements.
 */
function renderInlineRichText(line: string): ReactNode[] {
  const tokenRegex =
    /(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|https?:\/\/[^\s,)]+|lizansarkar16@gmail\.com)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("[") && token.includes("](") && token.endsWith(")")) {
      const splitIdx = token.indexOf("](");
      const label = token.slice(1, splitIdx);
      const href = token.slice(splitIdx + 2, -1);
      parts.push(
        <a
          key={match.index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#9D174D] underline decoration-[#F472B6]/60 hover:text-[#BE185D] cursor-pointer"
        >
          {label}
        </a>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={match.index} className="font-bold text-[#1E293B]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("http")) {
      const displayUrl = token.replace(/^https?:\/\/(www\.)?/, "");
      parts.push(
        <a
          key={match.index}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#9D174D] underline decoration-[#F472B6]/60 hover:text-[#BE185D] cursor-pointer"
        >
          {displayUrl}
        </a>
      );
    } else {
      parts.push(
        <a
          key={match.index}
          href={`mailto:${token}`}
          className="font-semibold text-[#9D174D] underline decoration-[#F472B6]/60 hover:text-[#BE185D] cursor-pointer"
        >
          {token}
        </a>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}

function formatRichMessage(text: string): ReactNode {
  const lines = text.split("\n");
  return lines.map((line, i) => (
    <Fragment key={i}>
      {renderInlineRichText(line)}
      {i < lines.length - 1 && <br />}
    </Fragment>
  ));
}

interface SmoothTypedMessageProps {
  text: string;
  animate: boolean;
  streamActive: boolean;
  onProgress: () => void;
}

/**
 * Adaptive real-time typewriter renderer: reveals incoming stream characters immediately
 * at tactile typing cadence while speeding proportionally if chunks burst ahead.
 */
function SmoothTypedMessage({
  text,
  animate,
  streamActive,
  onProgress,
}: SmoothTypedMessageProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [revealedLen, setRevealedLen] = useState(() =>
    animate ? 0 : text.length
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!animate || reducedMotion) {
      setRevealedLen(text.length);
      return;
    }

    if (revealedLen >= text.length) return;

    const timer = window.setTimeout(() => {
      const lag = text.length - revealedLen;
      const step = lag > 48 ? Math.ceil(lag * 0.24) : lag > 16 ? 2 : 1;
      setRevealedLen((prev) => Math.min(text.length, prev + step));
      onProgress();
    }, 15);

    return () => window.clearTimeout(timer);
  }, [animate, onProgress, reducedMotion, revealedLen, text.length]);

  const visibleText =
    !animate || reducedMotion ? text : text.slice(0, revealedLen);
  const isActivelyTyping =
    (animate && !reducedMotion && revealedLen < text.length) || streamActive;

  return (
    <span className="whitespace-pre-wrap break-words leading-relaxed">
      {formatRichMessage(visibleText)}
      {isActivelyTyping && (
        <span
          aria-hidden="true"
          className="inline-block w-[3px] h-[0.95em] rounded-full bg-[#EC4899] ml-1 align-middle animate-pulse"
        />
      )}
    </span>
  );
}

/**
 * Floating standalone Sakura Blossom AI Career Assistant powered by live Gemini
 * streaming with adaptive real-time typewriter reveal and clickable career links.
 */
export default function SakuraAIChatbot({ blossomSrc }: SakuraAIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [blossomFailed, setBlossomFailed] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const { messages, setMessages, sendMessage, status, error, clearError } =
    useChat({
      messages: [INITIAL_ASSISTANT_MESSAGE],
      transport: new DefaultChatTransport({
        api: "/api/chat",
      }),
    });

  const isBusy = status === "submitted" || status === "streaming";

  const scrollToBottom = useCallback(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, scrollToBottom]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleToggleOpen = () => {
    setIsOpen((prev) => !prev);
  };

  const handleQuickPrompt = (promptLabel: string) => {
    if (isBusy) return;
    const cachedReply = QUICK_PROMPT_ANSWERS[promptLabel];
    if (!cachedReply) return;

    clearError();
    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const userMsg: UIMessage = {
      id: `quick-user-${suffix}`,
      role: "user",
      parts: [{ type: "text", text: promptLabel }],
    };
    const assistantMsg: UIMessage = {
      id: `quick-ai-${suffix}`,
      role: "assistant",
      parts: [{ type: "text", text: cachedReply }],
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
  };

  const handleResetChat = () => {
    if (isBusy) return;
    clearError();
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isBusy) return;
    clearError();
    void sendMessage({ text: trimmed });
    setInput("");
  };

  const showBlossomImage = Boolean(blossomSrc) && !blossomFailed;
  const lastMessage = messages[messages.length - 1];
  const lastTextLen =
    lastMessage?.parts
      .map((p) => (p.type === "text" ? p.text : ""))
      .join("").length ?? 0;
  const waitingForFirstToken =
    status === "submitted" ||
    (isBusy && lastMessage?.role === "assistant" && lastTextLen === 0);

  return (
    <>
      {/* Frosted Sakura Chat Window Opening Smoothly Above the Blossom */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="sakura-chat-window"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Lizan's AI Career Assistant"
            className="fixed bottom-28 right-4 sm:right-6 z-50 w-[92vw] sm:w-[395px] sakura-glass bg-[#FFF9FB]/95 backdrop-blur-xl rounded-3xl shadow-[0_20px_56px_rgba(244,114,182,0.22),0_8px_24px_rgba(30,41,59,0.08)] border border-[#FBCFE8] overflow-hidden flex flex-col max-h-[76vh]"
          >
            {/* Top-Right Delicate Sakura Accent */}
            <div
              aria-hidden="true"
              className="absolute -top-2 right-12 opacity-40 pointer-events-none flex items-center"
            >
              <SakuraBlossomGlyph size={34} />
              <SakuraBlossomGlyph size={22} className="-ml-2 mt-4" />
            </div>

            {/* Header with Living Aura Avatar & Live Tag */}
            <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-[#FBCFE8]/75 bg-white/65">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-0.5 rounded-full bg-gradient-to-tr from-[#EC4899]/45 to-[#FBCFE8]/55 animate-pulse"
                  />
                  <Image
                    src="/profile/lizan-avatar.avif"
                    alt="Lotifur Rahman (Lizan)"
                    width={34}
                    height={34}
                    quality={95}
                    className="relative w-[34px] h-[34px] rounded-full object-cover ring-2 ring-white"
                  />
                  <span
                    aria-label="Online"
                    className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white"
                  />
                </div>
                <div>
                  <span className="block text-sm font-bold text-[#1E293B] leading-tight">
                    Lizan&apos;s AI Assistant
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#9D174D]">
                    <Sparkles className="w-2.5 h-2.5 text-[#EC4899]" />
                    <span>Live AI • Instant Typing</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={handleResetChat}
                    disabled={isBusy}
                    title="Start fresh conversation"
                    aria-label="Start fresh conversation"
                    className="p-1.5 rounded-full text-[#475569] hover:text-[#9D174D] hover:bg-white/80 disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI Career Assistant"
                  className="p-1.5 rounded-full text-[#475569] hover:text-[#1E293B] hover:bg-white/80 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Messages */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3 min-h-[220px] max-h-[380px]"
            >
              {messages.map((message, idx) => {
                const isUser = message.role === "user";
                const textContent = message.parts
                  .map((part) => (part.type === "text" ? part.text : ""))
                  .join("");

                if (!isUser && !textContent) return null;

                const isLastMsg = idx === messages.length - 1;
                const shouldAnimate = !isUser && message.id !== WELCOME_ID;

                return (
                  <div
                    key={message.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] shadow-xs ${
                        isUser
                          ? "bg-gradient-to-br from-[#FCE7F3] to-[#FBCFE8]/80 border border-[#F472B6]/35 text-[#1E293B] font-medium rounded-br-sm"
                          : "bg-white/95 border border-[#FBCFE8]/75 text-[#334155] rounded-bl-sm flex items-start gap-2"
                      }`}
                    >
                      {!isUser && (
                        <span
                          aria-hidden="true"
                          className="shrink-0 mt-0.5 text-sm leading-none"
                        >
                          🌸
                        </span>
                      )}
                      {isUser ? (
                        <span className="whitespace-pre-wrap leading-relaxed">
                          {textContent}
                        </span>
                      ) : (
                        <SmoothTypedMessage
                          text={textContent}
                          animate={shouldAnimate}
                          streamActive={isLastMsg && isBusy}
                          onProgress={scrollToBottom}
                        />
                      )}
                    </div>
                  </div>
                );
              })}

              {waitingForFirstToken && (
                <div className="flex justify-start">
                  <div className="rounded-2xl bg-white/95 border border-[#FBCFE8]/75 px-3.5 py-2.5 text-xs text-[#64748B] flex items-center gap-2 shadow-xs">
                    <span>🌸</span>
                    <span className="flex items-center gap-1" aria-label="Thinking">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EC4899] animate-bounce [animation-delay:0ms]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F472B6] animate-bounce [animation-delay:150ms]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F9A8D4] animate-bounce [animation-delay:300ms]" />
                    </span>
                  </div>
                </div>
              )}

              {error && (
                <div className="rounded-2xl bg-rose-50/95 border border-rose-200 px-3.5 py-2 text-xs text-rose-800 flex items-center justify-between gap-2">
                  <span>
                    Unable to reach Gemini right now. Try a quick pill below or
                    email lizansarkar16@gmail.com.
                  </span>
                  <button
                    type="button"
                    onClick={() => clearError()}
                    className="shrink-0 font-semibold underline cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>

            {/* Quick-Prompt Zero-Latency Pills */}
            <div className="px-3.5 pt-2 pb-1.5 flex flex-wrap items-center gap-1.5 border-t border-[#FBCFE8]/45 bg-white/50">
              {QUICK_PROMPTS.map((promptLabel) => (
                <button
                  key={promptLabel}
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleQuickPrompt(promptLabel)}
                  className="sakura-pill px-2.5 py-1 text-[11px] font-semibold text-[#4C1D3D] bg-[#FCE7F3]/75 hover:bg-[#FCE7F3] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {promptLabel}
                </button>
              ))}
            </div>

            {/* Message Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="px-3.5 pb-3.5 pt-1.5 bg-white/65"
            >
              <div className="flex items-center gap-2 rounded-full bg-white border border-[#FBCFE8] px-3.5 py-1.5 shadow-inner focus-within:border-[#EC4899] focus-within:ring-2 focus-within:ring-[#FCE7F3]">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isBusy}
                  maxLength={600}
                  placeholder="Ask about projects, stack, AI workflow..."
                  aria-label="Ask Lizan's AI"
                  className="flex-1 bg-transparent text-xs sm:text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isBusy || !input.trim()}
                  aria-label="Send message"
                  className="p-1.5 rounded-full bg-[#FCE7F3]/80 text-[#9D174D] hover:bg-[#FBCFE8] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Spinning Sakura Blossom Launcher with clean Ask Lizan label underneath */}
      <button
        type="button"
        onClick={handleToggleOpen}
        aria-label={
          isOpen
            ? "Close Ask Lizan AI Assistant"
            : "Open Ask Lizan AI Assistant"
        }
        aria-expanded={isOpen}
        className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-1 bg-transparent border-0 p-0 focus:outline-none cursor-pointer group"
      >
        <span
          aria-hidden="true"
          className="relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center animate-blossom-spin transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_6px_18px_rgba(244,114,182,0.45)] group-hover:drop-shadow-[0_8px_26px_rgba(236,72,153,0.68)]"
        >
          {showBlossomImage && blossomSrc ? (
            <Image
              src={blossomSrc}
              alt=""
              fill
              quality={95}
              sizes="64px"
              onError={() => setBlossomFailed(true)}
              className="object-contain"
            />
          ) : (
            <SakuraBlossomGlyph size={58} />
          )}
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-white/88 backdrop-blur-md border border-[#FBCFE8]/85 shadow-[0_3px_10px_rgba(244,114,182,0.18)] text-[11px] font-bold tracking-wide text-[#4C1D3D] group-hover:bg-[#FFF5F7] group-hover:text-[#9D174D] transition-colors">
          Ask Lizan
        </span>
      </button>
    </>
  );
}
