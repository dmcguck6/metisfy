"use client";

import Link from "next/link";

interface MidPageCTAProps {
  headline?: string;
  cta?: string;
  source?: string;
  variant?: "light" | "dark";
}

export default function MidPageCTA({
  headline = "Ready to lead with more clarity?",
  cta = "Start Free",
  source = "mid-page",
  variant = "light",
}: MidPageCTAProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={`py-12 ${isDark ? "bg-[#2D1B69]" : "bg-[#F5F3FF]"}`}
      style={isDark ? { background: "linear-gradient(135deg, #1a0845 0%, #2D1B69 100%)" } : undefined}
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p
          className={`text-lg sm:text-xl font-semibold mb-5 ${isDark ? "text-white" : "text-gray-800"}`}
          style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
        >
          {headline}
        </p>
        <Link
          href={`/join?source=${source}`}
          className={`inline-flex items-center gap-2 px-7 py-3.5 font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] text-sm ${
            isDark
              ? "bg-white text-[#7C3AED] hover:bg-gray-50 shadow-xl shadow-black/20"
              : "bg-[#7C3AED] text-white hover:bg-[#6D28D9] shadow-lg shadow-[#7C3AED]/25"
          }`}
        >
          {cta}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  );
}

// Final CTA section (dark, before footer)
export function FinalCTASection() {
  return (
    <section
      className="relative overflow-hidden py-20 lg:py-28"
      style={{ background: "linear-gradient(135deg, #120730 0%, #2D1B69 50%, #4a2d8a 100%)" }}
    >
      {/* Dot texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <p className="text-xs font-bold text-[#A78BFA] uppercase tracking-[0.25em] mb-5">
          Start today
        </p>
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
          style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
        >
          Your team is waiting for
          <br />
          a better version of you
        </h2>
        <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Start with 5 free questions. No card needed.
        </p>
        <Link
          href="/join?source=final-cta"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#7C3AED] font-bold rounded-xl hover:bg-gray-50 transition-all text-base shadow-xl shadow-black/30 hover:scale-[1.02] active:scale-[0.98]"
        >
          Build My Plan
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
        <p className="text-white/30 text-sm mt-6">
          No credit card required · 2 minutes to set up · Cancel anytime
        </p>
      </div>
    </section>
  );
}
