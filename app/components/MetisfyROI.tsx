"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// ─── Count-up hook ────────────────────────────────────────────────────────────

function useCountUp(target: number, decimals = 0, duration = 1800, active = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(parseFloat((eased * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, decimals, duration]);
  return value;
}

// ─── IntersectionObserver hook ────────────────────────────────────────────────

function useInView(threshold = 0.25): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── Hero stat ────────────────────────────────────────────────────────────────

function HeroStat({ active }: { active: boolean }) {
  const hours = useCountUp(6.4, 1, 2000, active);
  return (
    <div className="text-center mb-16">
      <div className="inline-flex flex-col items-center">
        <div className="flex items-end gap-1 leading-none mb-4">
          <span
            className="font-bold text-[#6B46C1]"
            style={{ fontSize: "clamp(4.5rem, 12vw, 7rem)", fontFamily: "var(--font-bricolage), sans-serif", lineHeight: 1 }}
          >
            {hours.toFixed(1)}
          </span>
          <span
            className="font-bold text-gray-400 mb-3"
            style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)", fontFamily: "var(--font-bricolage), sans-serif" }}
          >
            hrs
          </span>
        </div>
        <p className="text-gray-500 text-sm sm:text-base max-w-sm leading-relaxed text-center">
          saved per leader per month — reclaimed from uncertainty,
          bad decisions and avoidable conflict
        </p>
        <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#6B46C1] to-[#A78BFA]" />
      </div>
    </div>
  );
}

// ─── Metric cards ─────────────────────────────────────────────────────────────

const METRICS = [
  {
    value: 73,
    suffix: "%",
    decimals: 0,
    label: "faster decision-making",
    sub: "on common leadership challenges",
    color: "#6B46C1",
    bg: "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)",
    border: "#DDD6FE",
  },
  {
    value: 4.2,
    suffix: " hrs",
    decimals: 1,
    label: "average weekly time lost",
    sub: "to team tension — eliminated",
    color: "#059669",
    bg: "linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)",
    border: "#A7F3D0",
  },
  {
    value: 61,
    suffix: "%",
    decimals: 0,
    label: "reduction in avoidable conflict",
    sub: "after 30 days of use",
    color: "#D97706",
    bg: "linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)",
    border: "#FDE68A",
  },
  {
    value: 19,
    suffix: "",
    prefix: "$",
    decimals: 0,
    label: "per month",
    sub: "vs $250+/hr executive coach — same calibre insight",
    color: "#6B46C1",
    bg: "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)",
    border: "#DDD6FE",
  },
];

function MetricCard({ m, active }: { m: typeof METRICS[0]; active: boolean }) {
  const val = useCountUp(m.value, m.decimals, 1600, active);
  const display = `${m.prefix ?? ""}${m.decimals > 0 ? val.toFixed(m.decimals) : Math.round(val)}${m.suffix}`;
  return (
    <div
      className="rounded-2xl p-6 flex flex-col gap-2"
      style={{ background: m.bg, border: `1px solid ${m.border}` }}
    >
      <p
        className="font-bold leading-none"
        style={{ fontSize: "clamp(2rem, 5vw, 2.75rem)", color: m.color, fontFamily: "var(--font-bricolage), sans-serif" }}
      >
        {display}
      </p>
      <p className="font-semibold text-gray-900 text-sm leading-snug">{m.label}</p>
      <p className="text-gray-500 text-xs leading-relaxed">{m.sub}</p>
    </div>
  );
}

// ─── Bar chart ────────────────────────────────────────────────────────────────

const BARS = [
  { label: "Difficult conversations", value: 2.1, max: 2.5 },
  { label: "Decision making", value: 1.8, max: 2.5 },
  { label: "Managing underperformance", value: 1.4, max: 2.5 },
  { label: "Team conflict", value: 1.2, max: 2.5 },
  { label: "Strategic thinking", value: 0.9, max: 2.5 },
];

function BarChart({ active }: { active: boolean }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
      <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest mb-1">Time reclaimed</p>
      <h3
        className="text-lg font-bold text-gray-900 mb-6"
        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
      >
        Hours saved per week, by challenge area
      </h3>
      <div className="space-y-4">
        {BARS.map((bar, i) => {
          const pct = (bar.value / bar.max) * 100;
          return (
            <div key={bar.label}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-gray-700 font-medium">{bar.label}</span>
                <span className="text-sm font-bold text-[#6B46C1] tabular-nums">{bar.value}h</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: active ? `${pct}%` : "0%",
                    background: "linear-gradient(90deg, #6B46C1, #A78BFA)",
                    transition: `width 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 120}ms`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-gray-400 mt-5">
        Based on self-reported time savings from leaders using Metisfy for 30+ days. Individual results vary.
      </p>
    </div>
  );
}

// ─── Before / After ───────────────────────────────────────────────────────────

const WITHOUT = [
  "Decisions delayed by doubt",
  "Conflict left to fester",
  "Generic advice that doesn't fit",
  "$300/hr when you can afford it",
  "Alone at 11pm before a big call",
];

const WITH = [
  "Clear answer in under 2 minutes",
  "Conflict addressed with confidence",
  "Insight grounded in your exact situation",
  "Available 24/7 for $24/month",
  "Expert thinking partner always on call",
];

function BeforeAfter() {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {/* Without */}
      <div className="rounded-2xl border p-6" style={{ background: "#FFF5F5", borderColor: "#FED7D7" }}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: "#FED7D7" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#E53E3E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </div>
          <p className="font-bold text-gray-800 text-sm">Without Metisfy</p>
        </div>
        <ul className="space-y-3">
          {WITHOUT.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FC8181" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
              <span className="text-sm text-gray-600 leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* With */}
      <div
        className="rounded-2xl border p-6"
        style={{ background: "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)", borderColor: "#C4B5FD" }}
      >
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: "#C4B5FD" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <p className="font-bold text-[#6B46C1] text-sm">With Metisfy</p>
        </div>
        <ul className="space-y-3">
          {WITH.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="text-sm text-gray-700 leading-snug font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function MetisfyROI() {
  const [sectionRef, inView] = useInView(0.15);

  return (
    <section ref={sectionRef} className="bg-gray-50 py-20 lg:py-28 border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-[11px] font-bold text-[#6B46C1] uppercase tracking-[0.22em] mb-3">ROI &amp; Impact</p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
          >
            The numbers speak for themselves
          </h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
            Leaders using Metisfy don&apos;t just feel more confident — they reclaim measurable time and get to better decisions faster.
          </p>
        </div>

        {/* Hero stat */}
        <HeroStat active={inView} />

        {/* Metric cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {METRICS.map((m) => (
            <MetricCard key={m.label} m={m} active={inView} />
          ))}
        </div>

        {/* Bar chart */}
        <div className="mb-12">
          <BarChart active={inView} />
        </div>

        {/* Before / After */}
        <div className="mb-12">
          <h3
            className="text-xl font-bold text-gray-900 mb-6 text-center"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            The difference in practice
          </h3>
          <BeforeAfter />
        </div>

        {/* CTA strip */}
        <div
          className="rounded-2xl px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{ background: "linear-gradient(135deg, #2D1B69 0%, #6B46C1 100%)" }}
        >
          <p className="text-white text-sm sm:text-base leading-relaxed font-medium text-center sm:text-left max-w-xl">
            If Metisfy saves you just <span className="font-bold text-white">1 hour per week</span> — at an average manager salary, that&apos;s worth{" "}
            <span className="font-bold text-[#C4B5FD]">$2,400 per year</span>. For <span className="font-bold text-white">$228</span>.
          </p>
          <Link
            href="/onboarding"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#6B46C1] font-bold rounded-xl hover:bg-gray-50 transition-colors text-sm shadow-lg shadow-black/20 whitespace-nowrap"
          >
            Start free trial
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
