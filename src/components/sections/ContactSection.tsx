"use client";

import { useState, type FormEvent } from "react";
import { Check, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import { ParallaxBranch } from "@/components/botanical/ParallaxBranch";
import { SakuraBlossomGlyph } from "@/components/botanical/SakuraFallbackArt";
import { useZenAudio } from "@/components/audio/AudioProvider";

interface ContactSectionProps {
  branchSrc: string | null;
}

const DIGITAL_GARDENS = [
  { label: "GitHub", href: "https://github.com/lizansarkar" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lotifur-rahman-lizan",
  },
  { label: "Twitter / X", href: "https://x.com/lizansarkar" },
  { label: "Portfolio", href: "#hero" },
] as const;

/**
 * Contact section featuring a cascading weeping sakura branch on the left,
 * clipboard email copy feedback, digital garden links, and a validated contact form.
 */
export function ContactSection({ branchSrc }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { playZenChime } = useZenAudio();

  const handleCopyEmail = async () => {
    playZenChime(2);
    try {
      await navigator.clipboard.writeText("lizansarkar16@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy method if clipboard permissions are restricted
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

    playZenChime(4);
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

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 overflow-hidden scroll-mt-16"
    >
      {/* Warm subtle pink aura on the right background matching mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-[460px] w-[460px] rounded-full opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(251,207,232,0.5) 0%, rgba(253,248,248,0) 70%)",
        }}
      />

      {/* Cascading Weeping Sakura Branch on Left Edge */}
      <div className="absolute top-0 left-0 w-[62vw] sm:w-[40vw] lg:w-[28vw] max-w-[420px] h-[520px] sm:h-[680px] pointer-events-none z-10">
        <ParallaxBranch
          src={branchSrc}
          alt="Weeping cherry blossom branch cascading down the left edge"
          variant="contact"
          anchor="top-left"
          parallaxOffset={42}
          className="h-full w-full"
          imageClassName="object-left-top"
        />
      </div>

      <div className="relative z-20 mx-auto w-[94%] max-w-6xl">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 sakura-pill px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#475569] uppercase mb-4">
            <span className="text-[#EC4899]">✦</span>
            <span>LET&apos;S BUILD 10X FASTER TOGETHER</span>
          </div>

          <h2
            className="font-bold text-[#1E293B] text-4xl sm:text-5xl md:text-6xl leading-[1.08] mb-3"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            Get in Touch
          </h2>

          <p className="text-sm sm:text-base text-[#64748B] max-w-xl mx-auto leading-relaxed">
            Whether you want to build high-performance web apps, steer AI
            workflows, or say hello • お問い合わせ
          </p>
        </div>

        {/* 2-Column Frosted Glass Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (5 cols): 3 Stacked Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            {/* Card 1: Let's Collaborate */}
            <div className="sakura-glass p-6">
              <h3 className="text-lg font-bold text-[#1E293B] mb-1">
                Let&apos;s Collaborate
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] mb-4">
                Ready to accelerate your next product? Drop a line or connect
                directly.
              </p>

              {/* Copyable Email Box */}
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#FCE7F3]/55 border border-[#FBCFE8] px-3.5 py-3 mb-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-[#BE185D] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-[#1E293B] truncate">
                      lizansarkar16@gmail.com
                    </p>
                    <p className="text-[11px] text-[#64748B]">Direct email</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="sakura-pill shrink-0 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold text-[#4C1D3D] hover:bg-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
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

              <div className="space-y-3 text-sm">
                <a
                  href="https://wa.me/8801929562566"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-[#334155] hover:text-[#BE185D] transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#64748B] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#1E293B]">
                      +880 1929 562566
                    </p>
                    <p className="text-xs text-[#64748B]">
                      WhatsApp &amp; Direct Call
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-2.5 text-[#334155]">
                  <MapPin className="w-4 h-4 text-[#64748B] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#1E293B]">Bangladesh</p>
                    <p className="text-xs text-[#64748B]">
                      (Remote / Worldwide)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Connect on Digital Gardens */}
            <div className="sakura-glass relative overflow-hidden p-6">
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 opacity-20 pointer-events-none"
              >
                <SakuraBlossomGlyph size={68} />
              </div>

              <h3 className="text-base font-bold text-[#1E293B] mb-3">
                Connect on Digital Gardens
              </h3>

              <div className="flex flex-wrap gap-2">
                {DIGITAL_GARDENS.map((item, idx) => {
                  const isAnchor = item.href.startsWith("#");
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={isAnchor ? undefined : "_blank"}
                      rel={isAnchor ? undefined : "noopener noreferrer"}
                      onMouseEnter={() => playZenChime(idx)}
                      className="sakura-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#1E293B] hover:border-[#F472B6] hover:bg-white transition-all cursor-pointer"
                    >
                      <span aria-hidden="true">🌸</span>
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Card 3: Japanese Zen Blessing */}
            <div className="sakura-glass relative overflow-hidden p-5">
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 opacity-20 pointer-events-none"
              >
                <SakuraBlossomGlyph size={60} />
              </div>
              <h3 className="text-sm font-bold text-[#1E293B] mb-1">
                Japanese Zen Blessing
              </h3>
              <p className="text-xs sm:text-sm text-[#475569]">
                一期一会 — Ichigo Ichie (Every encounter is once-in-a-lifetime)
              </p>
            </div>
          </div>

          {/* Right Column (7 cols): Send a Message Form */}
          <div className="lg:col-span-7 sakura-glass relative overflow-hidden p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="absolute -top-5 -right-5 opacity-18 pointer-events-none"
            >
              <SakuraBlossomGlyph size={120} />
            </div>

            <h3 className="text-xl font-bold text-[#1E293B] mb-5 flex items-center gap-2">
              <span>Send a Message</span>
              <span aria-hidden="true">🌸</span>
            </h3>

            {submitted ? (
              <div className="rounded-2xl bg-white/80 border border-[#FBCFE8] p-6 text-center space-y-3">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FCE7F3] text-xl mx-auto">
                  🌸
                </div>
                <h4 className="text-lg font-bold text-[#1E293B]">
                  Arigatou gozaimasu, {name}!
                </h4>
                <p className="text-sm text-[#334155] max-w-md mx-auto leading-relaxed">
                  Your message has been prepared for Lizan. For instant
                  real-time delivery you can also open your mail client or reach
                  out directly on WhatsApp.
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
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs sm:text-sm font-semibold text-[#1E293B] mb-1.5"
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
                    className="w-full rounded-xl bg-white/85 border border-[#E2E8F0] focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]/60 px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#94A3B8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs sm:text-sm font-semibold text-[#1E293B] mb-1.5"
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
                    className="w-full rounded-xl bg-white/85 border border-[#E2E8F0] focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]/60 px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#94A3B8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs sm:text-sm font-semibold text-[#1E293B] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What are you building?"
                    className="w-full rounded-xl bg-white/85 border border-[#E2E8F0] focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]/60 px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#94A3B8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs sm:text-sm font-semibold text-[#1E293B] mb-1.5"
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
                    className="w-full rounded-xl bg-white/85 border border-[#E2E8F0] focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]/60 px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#94A3B8] resize-y"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-medium text-[#BE123C]" role="alert">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="sakura-cta w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full text-sm sm:text-base font-semibold disabled:opacity-70 cursor-pointer"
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

                <p className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs text-[#64748B] pt-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#EC4899]" />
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
    </section>
  );
}
