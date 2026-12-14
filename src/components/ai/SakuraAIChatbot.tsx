"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { AnimatePresence, motion } from "motion/react";
import { Send, X } from "lucide-react";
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

const INITIAL_ASSISTANT_MESSAGE: UIMessage = {
  id: "lizan-welcome",
  role: "assistant",
  parts: [
    {
      type: "text",
      text: "Hi! I'm Lizan's AI Career Assistant. Ask me about his 5x–10x AI workflow, ViewRoom 360°, full-stack skills, or how to hire him.",
    },
  ],
};

/**
 * Floating standalone Sakura Blossom AI Career Assistant.
 * Uses instant 0ms cached responses for quick-prompt pills and streams custom
 * recruiter queries via Vercel AI SDK + Gemini 2.5 Flash.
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

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isOpen]);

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
    const cachedReply = QUICK_PROMPT_ANSWERS[promptLabel];
    if (!cachedReply) return;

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isBusy) return;
    clearError();
    void sendMessage({ text: trimmed });
    setInput("");
  };

  const showBlossomImage = Boolean(blossomSrc) && !blossomFailed;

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
            className="fixed bottom-28 right-4 sm:right-6 z-50 w-[92vw] sm:w-[380px] sakura-glass bg-[#FFF9FB]/92 backdrop-blur-xl rounded-3xl shadow-2xl border border-[#FBCFE8] overflow-hidden flex flex-col max-h-[70vh]"
          >
            {/* Top-Right Delicate Sakura Accent */}
            <div
              aria-hidden="true"
              className="absolute -top-2 right-7 opacity-40 pointer-events-none flex items-center"
            >
              <SakuraBlossomGlyph size={34} />
              <SakuraBlossomGlyph size={22} className="-ml-2 mt-4" />
            </div>

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-[#FBCFE8]/75 bg-white/55">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <Image
                    src="/profile/lizan-avatar.avif"
                    alt="Lotifur Rahman (Lizan)"
                    width={32}
                    height={32}
                    quality={95}
                    className="w-8 h-8 rounded-full object-cover ring-1 ring-[#FBCFE8]"
                  />
                  <span
                    aria-label="Online"
                    className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white"
                  />
                </div>
                <span className="text-sm font-bold text-[#1E293B]">
                  Lizan&apos;s AI Career Assistant
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Career Assistant"
                className="p-1.5 rounded-full text-[#475569] hover:text-[#1E293B] hover:bg-white/75 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Messages */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3 min-h-[210px] max-h-[340px]"
            >
              {messages.map((message) => {
                const isUser = message.role === "user";
                const textContent = message.parts
                  .map((part) => (part.type === "text" ? part.text : ""))
                  .join("");

                return (
                  <div
                    key={message.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                        isUser
                          ? "bg-[#FCE7F3]/90 border border-[#FBCFE8] text-[#1E293B] rounded-br-sm"
                          : "bg-white/92 border border-[#FBCFE8]/70 text-[#334155] rounded-bl-sm flex items-start gap-2"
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
                      <span className="whitespace-pre-wrap">{textContent}</span>
                    </div>
                  </div>
                );
              })}

              {isBusy && (
                <div className="flex justify-start">
                  <div className="rounded-2xl bg-white/90 border border-[#FBCFE8]/70 px-3.5 py-2 text-xs text-[#64748B] flex items-center gap-2">
                    <span>🌸</span>
                    <span className="animate-pulse">Thinking...</span>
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
            <div className="px-3.5 pt-2 pb-1.5 flex flex-wrap items-center gap-1.5 border-t border-[#FBCFE8]/45 bg-white/45">
              {QUICK_PROMPTS.map((promptLabel) => (
                <button
                  key={promptLabel}
                  type="button"
                  onClick={() => handleQuickPrompt(promptLabel)}
                  className="sakura-pill px-2.5 py-1 text-[11px] font-semibold text-[#4C1D3D] bg-[#FCE7F3]/75 hover:bg-[#FCE7F3] transition-colors cursor-pointer"
                >
                  {promptLabel}
                </button>
              ))}
            </div>

            {/* Message Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="px-3.5 pb-3.5 pt-1.5 bg-white/55"
            >
              <div className="flex items-center gap-2 rounded-full bg-white/95 border border-[#FBCFE8] px-3.5 py-1.5 shadow-inner focus-within:border-[#F472B6]">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isBusy}
                  maxLength={600}
                  placeholder="Ask Lizan's AI..."
                  aria-label="Ask Lizan's AI"
                  className="flex-1 bg-transparent text-xs sm:text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isBusy || !input.trim()}
                  aria-label="Send message"
                  className="p-1.5 rounded-full text-[#9D174D] hover:bg-[#FCE7F3] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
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
