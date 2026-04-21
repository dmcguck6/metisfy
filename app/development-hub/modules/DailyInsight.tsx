"use client";

import { useState, useEffect } from "react";
import { markModuleComplete } from "../../lib/moduleProgress";

type DailyEntry = {
  title: string;
  category: string;
  description: string;
  advice: string;
  why: string;
};

export function DailyInsight() {
  const [entry, setEntry] = useState<DailyEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    markModuleComplete("mod-5");
    loadDaily();
  }, []);

  async function loadDaily() {
    const r = await fetch("/api/hub-data?type=daily");
    const data: DailyEntry = await r.json();
    setEntry(data);
    setLoading(false);
  }

  async function nextInsight() {
    setRefreshing(true);
    const r = await fetch("/api/hub-data?type=random");
    const data: DailyEntry = await r.json();
    setEntry(data);
    setRefreshing(false);
  }

  // Format today's date
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Parse advice into steps
  function parseAdvice(raw: string): string[] {
    if (!raw) return [];
    const numbered = raw.split(/\d+\.\s+/).filter((s) => s.trim().length > 0);
    if (numbered.length > 1) return numbered.map((s) => s.trim());
    const lines = raw.split(/\n+/).filter((s) => s.trim().length > 0);
    if (lines.length > 1) return lines;
    return [raw.trim()];
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-[#F5F3FF] to-white">
        <span className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest">
          Module 05
        </span>
        <h2
          className="text-2xl font-bold text-gray-900 mt-1"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Daily Leadership Insight
        </h2>
        <p className="text-sm text-gray-500 mt-1.5">
          One insight, every day. Grounded in 1,000+ leadership knowledge entries.
        </p>
      </div>

      <div className="p-8">
        {loading ? (
          <div className="space-y-4">
            <div className="h-6 bg-gray-100 rounded animate-pulse w-1/3" />
            <div className="h-8 bg-gray-100 rounded-xl animate-pulse" />
            <div className="h-20 bg-gray-100 rounded-xl animate-pulse" />
            <div className="h-16 bg-gray-100 rounded-xl animate-pulse" />
          </div>
        ) : entry ? (
          <div className={`transition-opacity duration-300 ${refreshing ? "opacity-40" : "opacity-100"}`}>
            {/* Date + category */}
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs text-gray-400">{today}</span>
              {entry.category && (
                <span className="text-xs font-semibold bg-[#F5F3FF] text-[#6B46C1] px-3 py-1 rounded-full border border-[#EDE9FE]">
                  {entry.category}
                </span>
              )}
            </div>

            {/* Title */}
            <h3
              className="text-2xl font-bold text-gray-900 leading-tight mb-4"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {entry.title}
            </h3>

            {/* Description */}
            {entry.description && (
              <p className="text-sm text-gray-600 leading-relaxed mb-5">
                {entry.description}
              </p>
            )}

            {/* Why it matters */}
            {entry.why && (
              <div className="bg-amber-50 border border-amber-100 rounded-xl px-5 py-4 mb-5">
                <p className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-2">
                  Why it matters
                </p>
                <p className="text-sm text-amber-800 leading-relaxed">{entry.why}</p>
              </div>
            )}

            {/* Actionable advice */}
            {entry.advice && (
              <div className="bg-[#F5F3FF] border border-[#EDE9FE] rounded-xl px-5 py-4 mb-6">
                <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-wider mb-3">
                  Put it into practice
                </p>
                <ol className="space-y-2.5">
                  {parseAdvice(entry.advice).map((step, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="w-5 h-5 rounded-full bg-[#6B46C1] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="text-sm text-gray-700 leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Next button */}
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400">
                Your daily insight refreshes each day.
              </p>
              <button
                onClick={nextInsight}
                disabled={refreshing}
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:border-[#6B46C1] hover:text-[#6B46C1] transition-colors disabled:opacity-50"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={refreshing ? "animate-spin" : ""}
                >
                  <path d="M23 4v6h-6" />
                  <path d="M1 20v-6h6" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                </svg>
                Next insight
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-gray-400 text-center py-8">
            Failed to load insight. Try refreshing.
          </p>
        )}
      </div>
    </div>
  );
}
