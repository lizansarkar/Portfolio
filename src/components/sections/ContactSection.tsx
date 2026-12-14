"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Check, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import { SakuraFallbackArt } from "@/components/botanical/SakuraFallbackArt";
import {
  SakuraPetalDropLayer,
  type PetalDropOrigin,
} from "@/components/botanical/SakuraPetalDropLayer";
import { SakuraCardSprays } from "@/components/ui/SakuraCardSprays";

interface ContactSectionProps {
  branchSrc: string | null;
  branchBgSrc?: string | null;
  dropPetalSrc?: string | null;
  cardSpraySrc?: string | null;
}

const CONTACT_DROP_ORIGINS: readonly PetalDropOrigin[] = [
  {
    left: "44%",
    top: "48%",
    sizeClass: "w-4 h-4 sm:w-5 sm:h-5",
    arc: "right-a",
    delay: "1.9s",
  },
  {
    left: "24%",
    top: "78%",
    sizeClass: "w-4 h-4 sm:w-5 sm:h-5",
    arc: "right-b",
    delay: "6.4s",
  },
  {
    left: "70%",
    top: "58%",
    sizeClass: "w-3.5 h-3.5 sm:w-4 sm:h-4",
    arc: "right-c",
    delay: "10.6s",
    desktopOnly: true,
  },
];

const DIGITAL_GARDENS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lizan-sarkar" },
  { label: "GitHub", href: "https://github.com/lizansarkar" },
  { label: "Portfolio", href: "https://lizan-portfolio.pages.dev" },
  { label: "LeetCode", href: "https://leetcode.com/u/Z33VeyQvdf" },
  { label: "Facebook", href: "https://www.facebook.com/lizan.sarkar.2025" },
  { label: "X", href: "https://x.com/LizanIslam35436" },
] as const;

/**
 * Delicate fine line-art sakura blossom watermark matching the mockup cards.
 */
function CardLineWatermark({ sizeClass = "w-28 h-24" }: { sizeClass?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 130"
      className={`pointer-events-none absolute -top-2 right-1 opacity-25 ${sizeClass}`}
      fill="none"
    >
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={`main-${deg}`} transform={`rotate(${deg} 118 52)`}>
          <path
            d="M118 50C110 38 103 22 109 12C113 6 116 11 118 16C120 11 123 6 127 12C133 22 126 38 118 50Z"
            stroke="#F472B6"
            strokeWidth="1.2"
            fill="#FCE7F3"
            fillOpacity="0.32"
          />
        </g>
      ))}
      <circle cx="118" cy="52" r="4" stroke="#F472B6" strokeWidth="1" />
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={`sub-${deg}`} transform={`rotate(${deg} 64 88) scale(0.65)`}>
          <path
            d="M98 135C92 126 86 114 91 106C94 102 96 105 98 109C100 105 102 102 105 106C110 114 104 126 98 135Z"
            stroke="#F472B6"
            strokeWidth="1.2"
            fill="#FCE7F3"
            fillOpacity="0.24"
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Contact section matching the mockup 1:1 with a 4-layer 3D cascading sakura tree
 * emerging from the left viewport edge, clean Washi paper canvas (no pink background
 * gradient), offset 2-column 3D frosted cards, copyable email, and validated form.
 */
export function ContactSection({
  branchSrc,
  branchBgSrc = null,
  dropPetalSrc = null,
  cardSpraySrc = null,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fgFailed, setFgFailed] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("lizansarkar16@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = "lizansarkar16@gmail.com";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError("Please fill in your name, email, and project message.");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSubmitted(false);
    setFormError(null);
  };

  const showBg = Boolean(branchBgSrc) && !bgFailed;
  const showFg = Boolean(branchSrc) && !fgFailed;

  return (
    <section
      id="contact"
      className="relative pt-14 sm:pt-20 pb-20 sm:pb-24 scroll-mt-16"
    >
      {/* Layer 1: Distant Out-of-Focus Sakura Canopy & Weeping Echo */}
      {showBg && branchBgSrc && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 left-0 z-10 w-[64vw] sm:w-[46vw] lg:w-[35vw] max-w-[505px] aspect-[781/1487] opacity-25 md:opacity-95 translate-x-2 translate-y-1"
        >
          <div className="relative -ml-2 -mt-2 w-[calc(100%+8px)] h-[calc(100%+8px)] animate-tree-breeze-gentle">
            <Image
              src={branchBgSrc}
              alt=""
              fill
              quality={95}
              sizes="(max-width: 768px) 64vw, 35vw"
              onError={() => setBgFailed(true)}
              className="object-contain object-left-top"
            />
          </div>
        </div>
      )}

      {/* Layers 2–4: Foreground 3D Cast-Shadowed Trunk, Arching Canopy & Cascading Weeping Sprays */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 left-0 z-10 w-[62vw] sm:w-[44vw] lg:w-[34vw] max-w-[490px] aspect-[781/1487] opacity-30 md:opacity-100"
      >
        <div className="relative -ml-2.5 -mt-2 w-[calc(100%+10px)] h-[calc(100%+10px)] animate-breeze-left">
          {showFg && branchSrc ? (
            <Image
              src={branchSrc}
              alt="3D layered weeping Japanese cherry blossom tree emerging from left edge"
              fill
              quality={95}
              sizes="(max-width: 768px) 62vw, 34vw"
              onError={() => setFgFailed(true)}
              className="object-contain object-left-top"
            />
          ) : (
            <SakuraFallbackArt variant="contact" />
          )}

          {showFg && (
            <SakuraPetalDropLayer
              petalSrc={dropPetalSrc}
              origins={CONTACT_DROP_ORIGINS}
            />
          )}
        </div>
      </div>

      <div className="relative z-20 mx-auto w-[92%] max-w-[1160px]">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F4EDE7]/95 border border-[#E2D6CE] shadow-2xs px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-[#475569] uppercase mb-4">
            <span className="text-[#64748B]">✦</span>
            <span>LET&apos;S BUILD 10X FASTER TOGETHER</span>
          </div>

          <h2
            className="font-bold text-[#1E293B] text-5xl sm:text-6xl leading-[1.06] mb-3"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            Get in Touch
          </h2>

          <p className="text-sm sm:text-[15px] text-[#475569] max-w-xl mx-auto leading-relaxed">
            Whether you want to build high-performance web apps, steer AI
            <span className="block">
              workflows, or say hello
            </span>
          </p>
        </div>

        {/* Offset 2-Column Frosted Glass Layout leaving left 20% open for 3D Sakura Tree */}
        <div className="lg:pl-[20%] max-w-[1060px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column (5 cols): 3 Stacked 3D-Elevated Frosted Cards */}
            <div className="lg:col-span-5 space-y-4">
              {/* Card 1: Let's Collaborate */}
              <div className="relative overflow-hidden rounded-[22px] bg-[#FFFDFD]/88 backdrop-blur-md border border-[#E8D5DC]/90 shadow-[0_14px_38px_rgba(30,41,59,0.06),0_4px_14px_rgba(244,114,182,0.08)] p-5 sm:p-6">
                <SakuraCardSprays spraySrc={cardSpraySrc} variant="subtle" />
                <div className="relative z-10">
                  <h3 className="text-[17px] font-bold text-[#1E293B] mb-1">
                    Let&apos;s Collaborate
                  </h3>
                  <p className="text-xs text-[#64748B] mb-4 leading-relaxed">
                    Ready to accelerate your next product? Drop a line or connect
                    directly.
                  </p>

                  {/* Highlighted Copyable Email Box */}
                  <div className="flex items-center justify-between gap-2.5 rounded-2xl bg-[#FCE7F3]/50 border border-[#FBCFE8]/85 px-3 py-2.5 mb-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Mail className="w-4 h-4 text-[#64748B] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#1E293B] truncate">
                          lizansarkar16@gmail.com
                        </p>
                        <p className="text-[11px] text-[#64748B]">Direct email</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white/95 hover:bg-white border border-[#FBCFE8] px-2.5 py-1 text-[11px] font-semibold text-[#1E293B] shadow-2xs transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <span aria-hidden="true">🌸</span>
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-3 text-xs sm:text-[13px]">
                    <a
                      href="https://wa.me/8801929562566"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2.5 text-[#334155] hover:text-[#BE185D] transition-colors cursor-pointer"
                    >
                      <Phone className="w-4 h-4 text-[#64748B] mt-0.5 shrink-0" />
                      <div>
                        <p className="font-bold text-[#1E293B]">
                          +880 1929 562566
                        </p>
                        <p className="text-[11px] text-[#64748B]">
                          Bangladesh • WhatsApp
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-2.5 text-[#334155]">
                      <MapPin className="w-4 h-4 text-[#64748B] mt-0.5 shrink-0" />
                      <div>
                        <p className="font-bold text-[#1E293B]">Bangladesh</p>
                        <p className="text-[11px] text-[#64748B]">
                          (Remote / Worldwide)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Connect on Digital Gardens */}
              <div className="relative overflow-hidden rounded-[22px] bg-[#FFFDFD]/88 backdrop-blur-md border border-[#E8D5DC]/90 shadow-[0_14px_38px_rgba(30,41,59,0.06),0_4px_14px_rgba(244,114,182,0.08)] p-5">
                <SakuraCardSprays spraySrc={cardSpraySrc} variant="subtle" />
                <CardLineWatermark sizeClass="w-24 h-20" />

                <h3 className="relative z-10 text-sm sm:text-[15px] font-bold text-[#1E293B] mb-3">
                  Connect on Digital Gardens
                </h3>

                <div className="relative z-10 flex flex-wrap gap-2">
                  {DIGITAL_GARDENS.map((item) => {
                    const isAnchor = item.href.startsWith("#");
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={isAnchor ? undefined : "_blank"}
                        rel={isAnchor ? undefined : "noopener noreferrer"}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FFF5F7] hover:bg-white border border-[#FBCFE8] px-3 py-1 text-[11px] font-semibold text-[#1E293B] shadow-2xs transition-colors cursor-pointer"
                      >
                        <span aria-hidden="true">🌸</span>
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Card 3: Engineering Philosophy */}
              <div className="relative overflow-hidden rounded-[22px] bg-[#FFFDFD]/88 backdrop-blur-md border border-[#E8D5DC]/90 shadow-[0_14px_38px_rgba(30,41,59,0.06),0_4px_14px_rgba(244,114,182,0.08)] p-5">
                <SakuraCardSprays spraySrc={cardSpraySrc} variant="subtle" />
                <CardLineWatermark sizeClass="w-24 h-20" />
                <h3 className="relative z-10 text-sm font-bold text-[#1E293B] mb-1">
                  Engineering Philosophy
                </h3>
                <p className="relative z-10 text-xs text-[#475569] leading-relaxed">
                  Every collaboration is built with clarity, speed, and lasting craftsmanship.
                </p>
              </div>
            </div>

            {/* Right Column (7 cols): Send a Message Form */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-[24px] bg-[#FFFDFD]/88 backdrop-blur-md border border-[#E8D5DC]/90 shadow-[0_14px_38px_rgba(30,41,59,0.06),0_4px_14px_rgba(244,114,182,0.08)] p-6 sm:p-7">
              <SakuraCardSprays spraySrc={cardSpraySrc} variant="subtle" />
              <CardLineWatermark sizeClass="w-36 h-28" />

              <h3 className="relative z-10 text-lg font-bold text-[#1E293B] mb-4 flex items-center gap-2">
                <span>Send a Message</span>
                <span aria-hidden="true">🌸</span>
              </h3>

              {submitted ? (
                <div className="relative z-10 rounded-2xl bg-white/90 border border-[#FBCFE8] p-6 text-center space-y-3">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FCE7F3] text-xl mx-auto">
                    🌸
                  </div>
                  <h4 className="text-lg font-bold text-[#1E293B]">
                    Thank you, {name}!
                  </h4>
                  <p className="text-sm text-[#334155] max-w-md mx-auto leading-relaxed">
                    Your message has been prepared for Lizan. For instant
                    real-time delivery you can also open your mail client or
                    reach out directly on WhatsApp.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`mailto:lizansarkar16@gmail.com?subject=${encodeURIComponent(
                        subject || `Portfolio Inquiry from ${name}`
                      )}&body=${encodeURIComponent(
                        `From: ${name} (${email})\n\n${message}`
                      )}`}
                      className="sakura-cta px-5 py-2 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      Open in Mail Client ↗
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="sakura-pill px-4 py-2 text-xs sm:text-sm font-semibold text-[#334155] cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="relative z-10 space-y-3.5"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-[#1E293B] mb-1"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-white/95 border border-[#E2E8F0] focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]/55 px-3.5 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-[#1E293B] mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full rounded-xl bg-white/95 border border-[#E2E8F0] focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]/55 px-3.5 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-bold text-[#1E293B] mb-1"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="What are you building?"
                      className="w-full rounded-xl bg-white/95 border border-[#E2E8F0] focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]/55 px-3.5 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-[#1E293B] mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, timeline, or idea..."
                      className="w-full rounded-xl bg-white/95 border border-[#E2E8F0] focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]/55 px-3.5 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8] resize-y"
                    />
                  </div>

                  {formError && (
                    <p
                      className="text-xs font-medium text-[#BE123C]"
                      role="alert"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="sakura-cta w-full inline-flex items-center justify-center gap-2 py-2.5 px-6 rounded-full text-sm font-semibold disabled:opacity-70 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#4C1D3D] border-t-transparent" />
                        <span>Routing message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message 🌸</span>
                      </>
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B] pt-0.5">
                    <Sparkles className="w-3 h-3 text-[#64748B]" />
                    <span>
                      Powered by AI-assisted routing — average response within 2
                      hours
                    </span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
