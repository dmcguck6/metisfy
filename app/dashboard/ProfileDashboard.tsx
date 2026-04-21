"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { STORAGE_KEYS } from "../lib/moduleProgress";
import StreakWidget from "../components/StreakWidget";
import DailyChallenge from "../components/DailyChallenge";
import BadgeGrid from "../components/BadgeGrid";
import LeadershipValuesSection from "../components/LeadershipValuesCard";

// Dashboard upgrade overlay for gated sections
function DashboardUpgradeOverlay() {
  return (
    <div className="absolute inset-0 z-10">
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          background: "rgba(255, 255, 255, 0.7)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
        <div className="w-14 h-14 rounded-2xl bg-[#EDE9FE] flex items-center justify-center mb-5 shadow-lg">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <h3
          className="text-xl font-bold text-gray-900 text-center mb-2"
          style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
        >
          Unlock Your Full Profile
        </h3>
        <p className="text-sm text-gray-500 text-center mb-6 max-w-sm">
          Upgrade to see your complete leadership profile, development areas, learning path, and personalized insights.
        </p>
        <Link
          href="/join?source=dashboard-gate&plan=professional"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#7C3AED] text-white font-bold rounded-xl hover:bg-[#6D28D9] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#7C3AED]/25"
        >
          Upgrade to Pro
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
        <p className="mt-4 text-xs text-gray-400">
          Professional plan — $24/month
        </p>
      </div>
    </div>
  );
}

// ── Types ─────────────────────────────────────────────────────────────────────

type AssessmentData = {
  ratings: Record<string, number>;
  completedAt: string;
};

type ValueEntry = {
  "Value Name": string;
  Description: string;
  "Competency Lens Frame": string;
  "Problem Lens Frame": string;
  "Future Lens Frame": string;
};

type SearchResult = {
  title: string;
  category: string;
  description: string;
  actionableAdvice: string;
  whyItMatters?: string;
  source: string;
  score: number;
};

type WeakEntry = { name: string; rating: number; entry: SearchResult | null };

// ── Archetypes ────────────────────────────────────────────────────────────────

type Archetype = {
  id: string;
  title: string;
  badge: string;
  description: string;
  strengths: string[];
  blindSpots: string[];
  keywords: string[];
};

const ARCHETYPES: Archetype[] = [
  {
    id: "visionary",
    title: "The Visionary",
    badge: "Future-Focused",
    description:
      "You lead by seeing what others miss — future possibilities, emerging patterns, and the path ahead. You inspire through ideas and challenge the status quo with conviction.",
    strengths: [
      "Long-term strategic thinking",
      "Inspiring and motivating others",
      "Connecting ideas across domains",
      "Challenging conventional wisdom",
    ],
    blindSpots: [
      "May overlook short-term execution details",
      "Can move faster than the team is ready for",
      "May struggle to stay grounded in the present",
    ],
    keywords: ["vision", "innovat", "creat", "possibil", "future", "imagin", "insight", "inspir", "think", "idea"],
  },
  {
    id: "servant",
    title: "The Servant Leader",
    badge: "People-First",
    description:
      "You lead by putting people first — building deep trust, developing others, and creating the conditions where everyone consistently does their best work.",
    strengths: [
      "Deep empathy and active listening",
      "Building psychological safety",
      "Developing team capability",
      "Creating a genuine sense of belonging",
    ],
    blindSpots: [
      "May avoid necessary conflict",
      "Can over-prioritise others' needs at personal cost",
      "May delay difficult but important decisions",
    ],
    keywords: ["empath", "care", "service", "humil", "compassion", "support", "kind", "nurtur", "wellbeing", "listen"],
  },
  {
    id: "strategist",
    title: "The Strategist",
    badge: "Systems-Thinker",
    description:
      "You lead with clarity and precision — breaking down complexity, aligning resources, and building systems that deliver consistent, measurable results.",
    strengths: [
      "Analytical and structured thinking",
      "Clear goal-setting and prioritisation",
      "Building efficient, reliable processes",
      "Anticipating obstacles before they arise",
    ],
    blindSpots: [
      "May overplan at the cost of decisive action",
      "Can be inflexible when conditions shift",
      "May undervalue intuition and spontaneity",
    ],
    keywords: ["strateg", "analy", "plan", "logic", "precis", "excel", "disciplin", "focus", "structur", "execut"],
  },
  {
    id: "catalyst",
    title: "The Catalyst",
    badge: "Change-Driver",
    description:
      "You lead by sparking change — challenging assumptions, accelerating growth, and pushing teams beyond what they thought possible under pressure.",
    strengths: [
      "Driving transformation at pace",
      "High energy and urgency",
      "Challenging the status quo constructively",
      "Delivering results quickly under pressure",
    ],
    blindSpots: [
      "May exhaust the team through relentless pace",
      "Can overlook stability needs in pursuit of change",
      "May undervalue consolidation and reflection time",
    ],
    keywords: ["courag", "chang", "bold", "transform", "growth", "challeng", "drive", "ambit", "risk", "action"],
  },
  {
    id: "anchor",
    title: "The Anchor",
    badge: "Trust-Builder",
    description:
      "You lead through consistency and integrity — building deep trust, holding the line under pressure, and creating the stability that others rely on.",
    strengths: [
      "Building and sustaining deep trust",
      "Principled, values-driven decision-making",
      "Calm and composed under pressure",
      "Creating organizational stability",
    ],
    blindSpots: [
      "May resist necessary or beneficial change",
      "Can appear inflexible to others",
      "May over-value established ways of working",
    ],
    keywords: ["integr", "trust", "honest", "reliab", "consisten", "ethic", "character", "stabilit", "principl", "accountab"],
  },
  {
    id: "connector",
    title: "The Connector",
    badge: "Relationship-Builder",
    description:
      "You lead through relationships — weaving together diverse perspectives, building coalitions, and unlocking the collective intelligence that drives results.",
    strengths: [
      "Building diverse, high-trust networks",
      "Facilitating effective collaboration",
      "Bringing out others' best thinking",
      "Creating genuine shared purpose",
    ],
    blindSpots: [
      "May struggle with unpopular unilateral decisions",
      "Can lose focus when seeking consensus",
      "May avoid confrontation that would move things forward",
    ],
    keywords: ["collaborat", "communit", "relation", "connect", "belong", "curiosit", "open", "divers", "inclusive", "partner"],
  },
];

function getArchetype(topValueNames: string[]): Archetype {
  const scores = ARCHETYPES.map((arch) => {
    let score = 0;
    for (const name of topValueNames) {
      const n = name.toLowerCase();
      for (const kw of arch.keywords) {
        if (n.includes(kw)) score += 2;
      }
    }
    return { arch, score };
  });
  scores.sort((a, b) => b.score - a.score);
  if (scores[0].score > 0) return scores[0].arch;
  // Deterministic fallback based on first value name
  const hash = (topValueNames[0]?.charCodeAt(0) ?? 0) % ARCHETYPES.length;
  return ARCHETYPES[hash];
}

// ── Module metadata ───────────────────────────────────────────────────────────

const MODULES = [
  { id: "mod-1", label: "01", name: "Values Explorer" },
  { id: "mod-2", label: "02", name: "Skills Library" },
  { id: "mod-3", label: "03", name: "Know Yourself" },
  { id: "mod-4", label: "04", name: "Advice Engine" },
  { id: "mod-5", label: "05", name: "Daily Insight" },
  { id: "mod-6", label: "06", name: "Strength Spotter" },
];

// ── Shared helpers ────────────────────────────────────────────────────────────

function parseAdvice(raw: string): string[] {
  if (!raw) return [];
  const numbered = raw.split(/\d+\.\s+/).filter((s) => s.trim().length > 0);
  if (numbered.length > 1) return numbered.map((s) => s.trim()).slice(0, 4);
  const lines = raw.split(/\n+/).filter((s) => s.trim().length > 0);
  if (lines.length > 1) return lines.slice(0, 4);
  return [raw.trim()];
}

function ProgressBar({ value, max = 5, color = "#6B46C1" }: { value: number; max?: number; color?: string }) {
  return (
    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
      <div
        className="h-2 rounded-full transition-all duration-700"
        style={{ width: `${Math.round((value / max) * 100)}%`, background: color }}
      />
    </div>
  );
}

// ── Stats row ─────────────────────────────────────────────────────────────────

function StatsRow({
  completedCount,
  conversationCount,
}: {
  completedCount: number;
  conversationCount: number;
}) {
  const stats = [
    {
      label: "Pillars Completed",
      value: `${completedCount}/6`,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <path d="M22 4L12 14.01l-3-3" />
        </svg>
      ),
      bg: "bg-[#F5F3FF]",
      bar: Math.round((completedCount / 6) * 100),
      barColor: "#6B46C1",
    },
    {
      label: "Insights Read",
      value: "—",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
      bg: "bg-emerald-50",
      bar: null,
      barColor: "#059669",
      sub: "Explore the Library →",
      href: "/insights",
    },
    {
      label: "Conversations Had",
      value: conversationCount > 0 ? String(conversationCount) : "—",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
      bg: "bg-amber-50",
      bar: null,
      barColor: "#D97706",
      sub: conversationCount === 0 ? "Ask Metisfy to start" : undefined,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5 flex items-center gap-4">
          <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
            {s.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-400 font-medium mb-0.5">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 leading-none">{s.value}</p>
            {s.bar !== null && (
              <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${s.bar}%`, background: s.barColor }} />
              </div>
            )}
            {s.sub && s.href && (
              <a href={s.href} className="text-[10px] text-[#6B46C1] font-semibold mt-1 inline-block hover:underline">
                {s.sub}
              </a>
            )}
            {s.sub && !s.href && (
              <p className="text-[10px] text-gray-400 mt-1">{s.sub}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Section 1: Leadership Profile Card ───────────────────────────────────────

function LeadershipProfileCard({
  archetype,
  topValue,
  completionPct,
  assessmentDate,
}: {
  archetype: Archetype;
  topValue: string;
  completionPct: number;
  assessmentDate: string;
}) {
  const date = new Date(assessmentDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      className="rounded-2xl p-8 text-white relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #2D1B69 0%, #3D2490 55%, #4C2BAD 100%)",
      }}
    >
      {/* Background orbs */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.07) 0%, transparent 70%)",
          transform: "translate(25%, -25%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-56 h-56 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
          transform: "translate(-25%, 25%)",
        }}
      />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-8">
        {/* Left: identity */}
        <div className="flex items-start gap-5">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C8.5 2 5.5 4.5 5 8C4.5 11 6 13.5 8.5 15C9 15.3 9.5 15.8 9.5 16.5V18H14.5V16.5C14.5 15.8 15 15.3 15.5 15C18 13.5 19.5 11 19 8C18.5 4.5 15.5 2 12 2Z"
                fill="rgba(255,255,255,0.25)" />
              <rect x="9.5" y="18" width="5" height="1.5" rx="0.75" fill="white" />
              <rect x="10" y="20" width="4" height="1.5" rx="0.75" fill="white" />
            </svg>
          </div>

          <div>
            <span
              className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-2"
              style={{ background: "rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.9)" }}
            >
              {archetype.badge}
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {archetype.title}
            </h2>
            <p className="text-sm mt-2 leading-relaxed max-w-md" style={{ color: "rgba(255,255,255,0.72)" }}>
              {archetype.description.split(".")[0]}.
            </p>
            <p className="text-xs mt-2.5" style={{ color: "rgba(255,255,255,0.45)" }}>
              Leading value:{" "}
              <span className="font-semibold" style={{ color: "rgba(255,255,255,0.8)" }}>
                {topValue}
              </span>{" "}
              · Assessed {date}
            </p>
          </div>
        </div>

        {/* Right: completion */}
        <div className="shrink-0 sm:text-right">
          <p className="text-xs font-bold mb-1.5 tracking-widest" style={{ color: "rgba(255,255,255,0.5)" }}>
            PROFILE COMPLETION
          </p>
          <p className="text-4xl font-bold mb-2">{completionPct}%</p>
          <div className="w-full sm:w-40 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.18)" }}>
            <div
              className="h-2 rounded-full transition-all duration-700"
              style={{ width: `${completionPct}%`, background: "rgba(255,255,255,0.85)" }}
            />
          </div>
          <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.4)" }}>
            Complete all 6 pillars for 100%
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Section 2: Strengths & Weaknesses ────────────────────────────────────────

function StrengthsAndWeaknesses({
  topValues,
  weakEntries,
  ratings,
  loading,
}: {
  topValues: ValueEntry[];
  weakEntries: WeakEntry[];
  ratings: Record<string, number>;
  loading: boolean;
}) {
  const [expandedStrength, setExpandedStrength] = useState<string | null>(null);
  const [expandedWeak, setExpandedWeak] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 gap-6">
        {[0, 1].map((i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            <div className="h-4 bg-gray-100 rounded animate-pulse w-1/3" />
            {[0, 1, 2].map((j) => (
              <div key={j} className="space-y-2">
                <div className="h-3 bg-gray-100 rounded animate-pulse w-1/2" />
                <div className="h-2 bg-gray-100 rounded animate-pulse" />
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Left: Strengths */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <path d="M22 4L12 14.01l-3-3" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Your Top Strengths</h3>
            <p className="text-xs text-gray-400 mt-0.5">Tap any to expand full detail</p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {topValues.length === 0 ? (
            <p className="text-sm text-gray-400">No strength data yet.</p>
          ) : (
            topValues.map((v) => {
              const rating = ratings[v["Value Name"]] ?? 0;
              const isOpen = expandedStrength === v["Value Name"];
              return (
                <div key={v["Value Name"]}>
                  <button
                    className="w-full text-left"
                    onClick={() => setExpandedStrength(isOpen ? null : v["Value Name"])}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-gray-900">{v["Value Name"]}</span>
                      <span className="text-xs font-bold text-emerald-600">{rating}/5</span>
                    </div>
                    <ProgressBar value={rating} color="#059669" />
                  </button>

                  {isOpen && (
                    <div className="mt-3 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                      <p className="text-xs text-emerald-800 leading-relaxed mb-2.5">
                        {v.Description}
                      </p>
                      {v["Competency Lens Frame"] && (
                        <p className="text-xs text-emerald-700 italic border-l-2 border-emerald-300 pl-3">
                          {v["Competency Lens Frame"]}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right: Areas to develop */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Areas to Develop</h3>
            <p className="text-xs text-gray-400 mt-0.5">Tap any to see actionable steps</p>
          </div>
        </div>

        <div className="p-6 space-y-3">
          {weakEntries.length === 0 ? (
            <p className="text-sm text-gray-400">Complete the assessment to see development areas.</p>
          ) : (
            weakEntries.map(({ name, rating, entry }) => {
              const isOpen = expandedWeak === name;
              const steps = entry?.actionableAdvice ? parseAdvice(entry.actionableAdvice) : [];
              return (
                <div
                  key={name}
                  className={`border rounded-xl transition-all ${isOpen ? "border-amber-200" : "border-gray-100 hover:border-gray-200"}`}
                >
                  <button
                    className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left"
                    onClick={() => setExpandedWeak(isOpen ? null : name)}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                      <span className="text-sm font-semibold text-gray-900 truncate">{name}</span>
                      <span className="text-xs text-gray-400 shrink-0">{rating}/5</span>
                    </div>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      className={`shrink-0 text-gray-300 transition-transform ${isOpen ? "rotate-180" : ""}`}>
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-5">
                      <div className="h-px bg-gray-100 mb-3" />
                      {entry?.description && (
                        <p className="text-xs text-gray-500 leading-relaxed mb-3">{entry.description}</p>
                      )}
                      {steps.length > 0 ? (
                        <>
                          <p className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-2.5">
                            Actionable steps
                          </p>
                          <ol className="space-y-2">
                            {steps.map((step, i) => (
                              <li key={i} className="flex gap-2.5 items-start">
                                <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-700 text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  {i + 1}
                                </span>
                                <p className="text-xs text-gray-700 leading-relaxed">{step}</p>
                              </li>
                            ))}
                          </ol>
                        </>
                      ) : (
                        <p className="text-xs text-gray-400">
                          Visit the Advice Engine to explore steps for {name}.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

// ── Section 3: Personality Type Card ─────────────────────────────────────────

function PersonalityTypeCard({ archetype }: { archetype: Archetype }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-[#F5F3FF] to-white flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#6B46C1] flex items-center justify-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </div>
        <div>
          <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest">Personality Type</p>
          <h3
            className="text-xl font-bold text-gray-900 mt-0.5"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {archetype.title}
          </h3>
        </div>
        <span className="ml-auto text-xs font-bold bg-[#6B46C1] text-white px-3 py-1 rounded-full">
          {archetype.badge}
        </span>
      </div>

      <div className="p-8">
        <p className="text-sm text-gray-600 leading-relaxed mb-8 max-w-2xl text-center mx-auto">
          {archetype.description}
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Natural Strengths */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-emerald-100" />
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Natural Strengths</span>
              <div className="h-px flex-1 bg-emerald-100" />
            </div>
            <ul className="space-y-3">
              {archetype.strengths.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <p className="text-sm text-gray-700">{s}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Blind Spots */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-amber-100" />
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Blind Spots</span>
              <div className="h-px flex-1 bg-amber-100" />
            </div>
            <ul className="space-y-3">
              {archetype.blindSpots.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 8v4M12 16h.01" />
                    </svg>
                  </span>
                  <p className="text-sm text-gray-700">{s}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Section 4: Learning Path ──────────────────────────────────────────────────

function LearningPath({ results, loading }: { results: SearchResult[]; loading: boolean }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-[#F5F3FF] to-white">
        <span className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest">
          Recommended for you
        </span>
        <h3
          className="text-xl font-bold text-gray-900 mt-1"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Your Learning Path
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Knowledge Base entries personalized to your development areas.
        </p>
      </div>

      <div className="p-8">
        {loading ? (
          <div className="space-y-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : results.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">
            No personalized entries found. Complete the Know Yourself assessment to unlock your path.
          </p>
        ) : (
          <div className="space-y-3">
            {results.map((r, i) => {
              const isOpen = expanded === r.title;
              const steps = r.actionableAdvice ? parseAdvice(r.actionableAdvice) : [];
              return (
                <div
                  key={r.title}
                  className={`border rounded-xl transition-all ${isOpen ? "border-[#6B46C1]" : "border-gray-100 hover:border-gray-200"}`}
                >
                  <button
                    className="w-full flex items-start gap-4 px-5 py-4 text-left"
                    onClick={() => setExpanded(isOpen ? null : r.title)}
                  >
                    <span className="w-7 h-7 rounded-full bg-[#F5F3FF] text-[#6B46C1] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-1">
                        <p className="text-sm font-semibold text-gray-900 leading-snug">{r.title}</p>
                        {r.category && (
                          <span className="shrink-0 text-[10px] font-semibold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                            {r.category}
                          </span>
                        )}
                      </div>
                      {r.whyItMatters && (
                        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{r.whyItMatters}</p>
                      )}
                    </div>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      className={`shrink-0 text-gray-300 transition-transform mt-1 ${isOpen ? "rotate-180" : ""}`}>
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5">
                      <div className="h-px bg-gray-100 mb-4" />
                      {r.description && (
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">{r.description}</p>
                      )}
                      {steps.length > 0 && (
                        <>
                          <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-wider mb-3">
                            Actionable advice
                          </p>
                          <ol className="space-y-2.5">
                            {steps.map((step, j) => (
                              <li key={j} className="flex gap-3 items-start">
                                <span className="w-5 h-5 rounded-full bg-[#6B46C1] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  {j + 1}
                                </span>
                                <p className="text-sm text-gray-700 leading-relaxed">{step}</p>
                              </li>
                            ))}
                          </ol>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Section 5: Pillar Progress Tracker ───────────────────────────────────────

function ModuleProgressTracker({
  modules,
  completedCount,
}: {
  modules: Record<string, boolean>;
  completedCount: number;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-8 py-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest">Development Hub</p>
            <h3
              className="text-xl font-bold text-gray-900 mt-1"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Pillar Progress
            </h3>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-gray-900">
              {completedCount}
              <span className="text-xl text-gray-300">/6</span>
            </p>
            <p className="text-xs text-gray-400">pillars done</p>
          </div>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-2 bg-[#6B46C1] rounded-full transition-all duration-700"
            style={{ width: `${Math.round((completedCount / 6) * 100)}%` }}
          />
        </div>
      </div>

      <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {MODULES.map((mod) => {
          const done = modules[mod.id] === true;
          return (
            <Link
              key={mod.id}
              href={`/development-hub#${mod.id}`}
              className={`flex flex-col items-center gap-2.5 p-4 rounded-xl border transition-all text-center group ${
                done
                  ? "bg-[#F5F3FF] border-[#DDD6FE] hover:border-[#6B46C1]"
                  : "bg-gray-50 border-gray-100 hover:border-gray-300"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                  done ? "bg-[#6B46C1]" : "bg-gray-200 group-hover:bg-gray-300"
                }`}
              >
                {done ? (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                ) : (
                  <span className="text-xs font-bold text-gray-400">{mod.label}</span>
                )}
              </div>
              <p className={`text-[11px] font-semibold leading-tight ${done ? "text-[#6B46C1]" : "text-gray-400"}`}>
                {mod.name}
              </p>
            </Link>
          );
        })}
      </div>

      {completedCount < 6 && (
        <div className="px-6 pb-6">
          <Link
            href="/development-hub"
            className="flex items-center justify-center gap-2 w-full py-3 border-2 border-[#6B46C1] text-[#6B46C1] font-semibold rounded-xl hover:bg-[#F5F3FF] transition-colors text-sm"
          >
            Continue in Development Hub
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
}

// ── Goal Setting ─────────────────────────────────────────────────────────────

type Goal = { id: string; text: string; steps: string[]; doneSteps: boolean[]; createdAt: string };

function GoalSettingSection() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);
  const [loadingSugg, setLoadingSugg] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    try { setGoals(JSON.parse(localStorage.getItem("metisfy_goals") ?? "[]")); } catch {}
  }, []);

  function save(updated: Goal[]) {
    setGoals(updated);
    try { localStorage.setItem("metisfy_goals", JSON.stringify(updated)); } catch {}
  }

  async function addGoal() {
    if (!input.trim()) return;
    setLoadingSugg(true);
    let steps: string[] = [];
    let newSuggestions: SearchResult[] = [];
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(input)}&limit=3`);
      newSuggestions = (await res.json()).filter((r: SearchResult) => r.source === "knowledge");
      steps = newSuggestions.flatMap((r) => parseAdvice(r.actionableAdvice ?? "")).slice(0, 4);
    } catch {}
    setSuggestions(newSuggestions);
    const goal: Goal = { id: `goal-${Date.now()}`, text: input.trim(), steps, doneSteps: steps.map(() => false), createdAt: new Date().toISOString() };
    const updated = [goal, ...goals];
    save(updated);
    setInput("");
    setExpanded(goal.id);
    setLoadingSugg(false);
  }

  function toggleStep(goalId: string, stepIdx: number) {
    save(goals.map((g) => g.id === goalId ? { ...g, doneSteps: g.doneSteps.map((d, i) => i === stepIdx ? !d : d) } : g));
  }

  function deleteGoal(id: string) { save(goals.filter((g) => g.id !== id)); }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
          </svg>
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-900">Leadership Goals</h3>
          <p className="text-xs text-gray-400 mt-0.5">Set a focus area and get matched action steps</p>
        </div>
      </div>
      <div className="p-6 space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. Improve how I give feedback, delegate more effectively…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addGoal()}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none transition-all"
            onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
          />
          <button
            onClick={addGoal}
            disabled={loadingSugg || !input.trim()}
            className="px-4 py-2.5 rounded-xl font-bold text-sm text-white disabled:opacity-50 shrink-0"
            style={{ background: "#6B46C1" }}
          >
            {loadingSugg ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Add"}
          </button>
        </div>
        {suggestions.length > 0 && (
          <div className="bg-[#F5F3FF] rounded-xl p-3 border border-[#EDE9FE]">
            <p className="text-[10px] font-bold text-[#6B46C1] uppercase tracking-wider mb-1.5">Matched insights</p>
            {suggestions.map((s) => <p key={s.title} className="text-xs text-gray-700 font-medium mb-0.5">{s.title}</p>)}
          </div>
        )}
        {goals.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No goals yet — add one above to get matched action steps.</p>}
        <div className="space-y-3">
          {goals.map((g) => {
            const done = g.doneSteps.filter(Boolean).length;
            const isOpen = expanded === g.id;
            return (
              <div key={g.id} className={`border rounded-xl transition-all ${isOpen ? "border-[#6B46C1]" : "border-gray-100"}`}>
                <button className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left" onClick={() => setExpanded(isOpen ? null : g.id)}>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{g.text}</p>
                    {g.steps.length > 0 && <p className="text-xs text-gray-400 mt-0.5">{done}/{g.steps.length} steps done</p>}
                  </div>
                  {g.steps.length > 0 && (
                    <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden shrink-0">
                      <div className="h-full bg-[#6B46C1] rounded-full" style={{ width: `${Math.round((done / g.steps.length) * 100)}%` }} />
                    </div>
                  )}
                </button>
                {isOpen && g.steps.length > 0 && (
                  <div className="px-4 pb-4 space-y-2">
                    {g.steps.map((step, i) => (
                      <label key={i} className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" checked={g.doneSteps[i]} onChange={() => toggleStep(g.id, i)} className="mt-0.5 accent-[#6B46C1]" />
                        <span className={`text-xs leading-relaxed ${g.doneSteps[i] ? "text-gray-400 line-through" : "text-gray-700"}`}>{step}</span>
                      </label>
                    ))}
                    <button onClick={() => deleteGoal(g.id)} className="text-xs text-red-400 hover:text-red-600 mt-2">Delete goal</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Journal Widget ────────────────────────────────────────────────────────────

function JournalWidget() {
  const [entries, setEntries] = useState<{ id: string; date: string; title: string; body: string; tags: string[] }[]>([]);

  useEffect(() => {
    try { setEntries(JSON.parse(localStorage.getItem("metisfy_journal") ?? "[]")); } catch {}
  }, []);

  const recent = entries.slice(0, 3);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Leadership Journal</h3>
            <p className="text-xs text-gray-400 mt-0.5">Recent entries</p>
          </div>
        </div>
        <a href="/journal" className="text-xs font-semibold text-[#6B46C1] hover:underline shrink-0">View all →</a>
      </div>
      <div className="p-6">
        {recent.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-sm text-gray-400 mb-3">No journal entries yet.</p>
            <a href="/journal" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6B46C1] hover:underline">Write your first entry →</a>
          </div>
        ) : (
          <div className="space-y-3">
            {recent.map((e) => (
              <a key={e.id} href="/journal" className="block p-4 rounded-xl border border-gray-100 hover:border-[#DDD6FE] transition-all">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="text-sm font-semibold text-gray-900 truncate">{e.title}</p>
                  <span className="text-xs text-gray-400 shrink-0">{new Date(e.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2">{e.body}</p>
                {e.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {e.tags.slice(0, 3).map((t) => <span key={t} className="text-[10px] bg-[#F5F3FF] text-[#6B46C1] px-2 py-0.5 rounded-full">{t}</span>)}
                  </div>
                )}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Referral Widget ───────────────────────────────────────────────────────────

function ReferralWidget({ name }: { name: string }) {
  const [count, setCount] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!name) return;
    const clean = name.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 5).padEnd(3, "X");
    const num = Array.from(name).reduce((acc, c) => acc + c.charCodeAt(0), 0) % 900 + 100;
    const code = `${clean}${num}`;
    try {
      const stored = JSON.parse(localStorage.getItem(`metisfy_referral_code_${code}`) ?? "{}");
      setCount(stored.count ?? 0);
    } catch {}
  }, [name]);

  const shareUrl = name ? (() => {
    const clean = name.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 5).padEnd(3, "X");
    const num = Array.from(name).reduce((acc, c) => acc + c.charCodeAt(0), 0) % 900 + 100;
    return `https://metisfy.com/onboarding?ref=${clean}${num}`;
  })() : "";

  function copyLink() {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Referral Program</h3>
            <p className="text-xs text-gray-400 mt-0.5">Invite colleagues, earn free months</p>
          </div>
        </div>
        <a href="/referral" className="text-xs font-semibold text-[#6B46C1] hover:underline shrink-0">View details →</a>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-50 rounded-xl px-4 py-3 text-center">
            <p className="text-2xl font-bold text-gray-900">{count}</p>
            <p className="text-xs text-gray-400 mt-0.5">People referred</p>
          </div>
          <div className="bg-[#F5F3FF] rounded-xl px-4 py-3 text-center">
            <p className="text-2xl font-bold text-[#6B46C1]">{count}</p>
            <p className="text-xs text-gray-400 mt-0.5">Free months earned</p>
          </div>
        </div>
        <button
          onClick={copyLink}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:border-[#6B46C1] hover:text-[#6B46C1] transition-colors"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          {copied ? "Copied!" : "Copy referral link"}
        </button>
      </div>
    </div>
  );
}

// ── Assessment Retake ─────────────────────────────────────────────────────────

function AssessmentRetakeCard({ assessmentDate }: { assessmentDate: string }) {
  const daysSince = Math.floor((Date.now() - new Date(assessmentDate).getTime()) / 86_400_000);
  const canRetake = daysSince >= 90;

  if (!canRetake) return null;

  return (
    <div className="bg-amber-50 rounded-2xl border border-amber-100 p-5 flex items-start gap-4">
      <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 4v6h-6M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </svg>
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold text-amber-900 mb-1">Time to retake your assessment</p>
        <p className="text-xs text-amber-700 leading-relaxed mb-3">
          It&rsquo;s been {daysSince} days since your last assessment. Leaders grow — your profile should too. Retake to see how your strengths and focus areas have shifted.
        </p>
        <a
          href="/development-hub#mod-3"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline"
        >
          Retake Know Yourself →
        </a>
      </div>
    </div>
  );
}

// ── Empty state ───────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div>
      <div className="max-w-md mx-auto text-center py-16 px-6">
        <div className="w-16 h-16 rounded-2xl bg-[#F5F3FF] flex items-center justify-center mx-auto mb-5">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <h3
          className="text-xl font-bold text-gray-900 mb-3"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Your leadership profile is waiting
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-8">
          Complete the <span className="font-semibold text-gray-700">Know Yourself</span> assessment in the
          Development Hub to unlock your personalized archetype, strengths, blind spots, and learning path.
        </p>
        <Link
          href="/development-hub#mod-3"
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#6B46C1] text-white font-semibold rounded-xl hover:bg-[#5a38a8] transition-colors text-sm shadow-sm"
        >
          Start Know Yourself Assessment
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
        <p className="text-xs text-gray-400 mt-4">Takes about 3 minutes · All data stays in your browser</p>
      </div>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────

export function ProfileDashboard() {
  const [ready, setReady] = useState(false);
  const [assessment, setAssessment] = useState<AssessmentData | null>(null);
  const [moduleProgress, setModuleProgress] = useState<Record<string, boolean>>({});
  const [allValues, setAllValues] = useState<ValueEntry[]>([]);
  const [weakEntries, setWeakEntries] = useState<WeakEntry[]>([]);
  const [learningPath, setLearningPath] = useState<SearchResult[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [conversationCount, setConversationCount] = useState(0);
  const [isFreeUser, setIsFreeUser] = useState(true);

  // Read localStorage synchronously on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.assessment);
      const modRaw = localStorage.getItem(STORAGE_KEYS.modules);
      const chatRaw = localStorage.getItem("metisfy_chat_count");
      const tier = localStorage.getItem("metisfy_user_tier");
      if (raw) setAssessment(JSON.parse(raw));
      if (modRaw) setModuleProgress(JSON.parse(modRaw));
      if (chatRaw) setConversationCount(Number(chatRaw) || 0);
      setIsFreeUser(!tier || tier === "free");
    } catch {}
    setReady(true);
  }, []);

  // Fetch values + KB entries once assessment is loaded
  useEffect(() => {
    if (!assessment) return;
    setDataLoading(true);

    const { ratings } = assessment;
    // Sort ascending to find weakest values
    const sortedAsc = Object.entries(ratings).sort((a, b) => a[1] - b[1]);
    const weakNames = sortedAsc.slice(0, 3).map(([name]) => name);

    const fetches: Promise<unknown>[] = [
      fetch("/api/hub-data?type=values").then((r) => r.json()),
      ...weakNames.map((v) =>
        fetch(`/api/search?q=${encodeURIComponent(v)}`)
          .then((r) => r.json())
          .catch(() => [] as SearchResult[])
      ),
    ];

    Promise.all(fetches).then((results) => {
      const [values, ...searchArrays] = results as [ValueEntry[], ...SearchResult[][]];
      setAllValues(values);

      // Pair each weak value name with its best KB match
      const paired: WeakEntry[] = weakNames.map((name, i) => ({
        name,
        rating: ratings[name] ?? 0,
        entry: (searchArrays[i] as SearchResult[]).find((r) => r.source === "knowledge") ?? null,
      }));
      setWeakEntries(paired);

      // Build learning path from all search results, deduped
      const flat = (searchArrays as SearchResult[][])
        .flat()
        .filter((r) => r.source === "knowledge");
      const seen = new Set<string>();
      const unique = flat.filter((r) => {
        if (seen.has(r.title)) return false;
        seen.add(r.title);
        return true;
      });
      setLearningPath(unique.slice(0, 5));
      setDataLoading(false);
    });
  }, [assessment]);

  const [onboardingName, setOnboardingName] = useState("");

  useEffect(() => {
    try {
      const ob = JSON.parse(localStorage.getItem("metisfy_onboarding") ?? "{}");
      setOnboardingName(ob.name ?? "");
    } catch {}
  }, []);

  if (!ready) return null;
  if (!assessment) return <EmptyState />;

  const { ratings } = assessment;
  const sortedDesc = Object.entries(ratings).sort((a, b) => b[1] - a[1]);
  const topValueNames = sortedDesc.slice(0, 3).map(([n]) => n);

  const topValueEntries = topValueNames
    .map((n) => allValues.find((v) => v["Value Name"] === n))
    .filter((v): v is ValueEntry => v !== undefined);

  const archetype = getArchetype(topValueNames);
  const completedCount = Object.values(moduleProgress).filter(Boolean).length;
  const completionPct = Math.round((completedCount / 6) * 100);

  return (
    <div className="space-y-6">
      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Ask Metisfy", href: "/ask-metisfy", icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          ), primary: true },
          { label: "Continue Hub", href: "/development-hub", icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          ), primary: false },
          { label: "View Insights", href: "/insights", icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          ), primary: false },
        ].map((action) => (
          <a
            key={action.label}
            href={action.href}
            className={`flex flex-col items-center justify-center gap-2 py-4 rounded-2xl border text-center text-xs font-semibold transition-all hover:-translate-y-0.5 ${
              action.primary
                ? "bg-[#6B46C1] border-[#6B46C1] text-white shadow-lg shadow-[#6B46C1]/20 hover:bg-[#5a38a8]"
                : "bg-white border-gray-100 text-gray-600 hover:border-[#DDD6FE] hover:text-[#6B46C1]"
            }`}
          >
            {action.icon}
            {action.label}
          </a>
        ))}
      </div>

      <StreakWidget />

      <LeadershipValuesSection />

      <AssessmentRetakeCard assessmentDate={assessment.completedAt} />

      <LeadershipProfileCard
        archetype={archetype}
        topValue={topValueNames[0] ?? ""}
        completionPct={completionPct}
        assessmentDate={assessment.completedAt}
      />

      <StatsRow completedCount={completedCount} conversationCount={conversationCount} />

      {/* Show only top 2 strengths for free users */}
      <StrengthsAndWeaknesses
        topValues={isFreeUser ? topValueEntries.slice(0, 2) : topValueEntries}
        weakEntries={isFreeUser ? [] : weakEntries}
        ratings={ratings}
        loading={dataLoading}
      />

      {/* Free user teaser banner */}
      {isFreeUser && (
        <div className="bg-gradient-to-r from-[#F5F3FF] to-[#EDE9FE] border border-[#DDD6FE] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm">See your full leadership profile</p>
              <p className="text-xs text-gray-500 mt-0.5">Unlock development areas, learning paths, and personalized insights</p>
            </div>
          </div>
          <Link
            href="/join?source=dashboard-teaser&plan=professional"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7C3AED] text-white font-bold rounded-xl hover:bg-[#6D28D9] transition-all text-sm whitespace-nowrap"
          >
            Upgrade to Pro
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}

      {/* Gated sections for free users */}
      <div className={`relative space-y-6 ${isFreeUser ? "min-h-[600px]" : ""}`}>
        {isFreeUser && <DashboardUpgradeOverlay />}
        <div className={isFreeUser ? "pointer-events-none select-none" : ""}>
          <GoalSettingSection />

          <div className="mt-6">
            <PersonalityTypeCard archetype={archetype} />
          </div>

          <div className="mt-6">
            <LearningPath results={learningPath} loading={dataLoading} />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <JournalWidget />
            <ReferralWidget name={onboardingName} />
          </div>

          <div className="mt-6">
            <ModuleProgressTracker modules={moduleProgress} completedCount={completedCount} />
          </div>

          <div className="mt-6">
            <DailyChallenge />
          </div>

          <div className="mt-6">
            <BadgeGrid />
          </div>
        </div>
      </div>
    </div>
  );
}
