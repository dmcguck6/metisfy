"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookmarkButton from "../components/BookmarkButton";

type Result = {
  source: "knowledge" | "skill" | "value";
  title: string;
  category: string;
  description: string;
  actionableAdvice: string;
  example?: string;
  whyItMatters?: string;
  score: number;
};

const SUGGESTIONS = ["accountability", "conflict", "delegation", "motivation", "feedback", "trust", "decision making", "resilience"];

const SOURCE_LABELS: Record<string, string> = {
  knowledge: "Knowledge Base",
  skill: "Leadership Skill",
  value: "Leadership Value",
};

function parseAdvice(raw: string): string[] {
  if (!raw) return [];
  const numbered = raw.split(/\d+\.\s+/).filter((s) => s.trim());
  if (numbered.length > 1) return numbered.map((s) => s.trim()).slice(0, 5);
  const lines = raw.split(/\n+/).filter((s) => s.trim());
  return lines.length > 1 ? lines.slice(0, 5) : [raw.trim()];
}

function ResultCard({ r }: { r: Result }) {
  const [open, setOpen] = useState(false);
  const steps = r.actionableAdvice ? parseAdvice(r.actionableAdvice) : [];

  return (
    <div className={`bg-white rounded-2xl border transition-all ${open ? "border-[#6B46C1] shadow-md" : "border-gray-100 hover:border-gray-200 hover:shadow-sm"}`}>
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex flex-wrap gap-2">
            <span className="text-[10px] font-bold text-[#6B46C1] bg-[#F5F3FF] px-2.5 py-1 rounded-full border border-[#EDE9FE]">
              {r.category || SOURCE_LABELS[r.source]}
            </span>
            <span className="text-[10px] font-medium text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100">
              {SOURCE_LABELS[r.source]}
            </span>
          </div>
          <BookmarkButton
            item={{
              id: `${r.source}-${r.title}`,
              title: r.title,
              category: r.category || SOURCE_LABELS[r.source],
              description: r.description,
              advice: r.actionableAdvice,
              source: r.source,
            }}
          />
        </div>

        <h3 className="text-base font-bold text-gray-900 mb-2 leading-snug" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
          {r.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{r.description}</p>
      </div>

      <div className="px-5 sm:px-6 pb-5">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-1.5 text-sm font-semibold text-[#6B46C1]"
        >
          {open ? "Collapse" : "View advice"}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className={`transition-transform ${open ? "rotate-180" : ""}`}>
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {open && (
          <div className="mt-4 space-y-4">
            {r.whyItMatters && (
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                <p className="text-[10px] font-bold text-amber-700 uppercase tracking-wider mb-1.5">Why it matters</p>
                <p className="text-sm text-amber-900 leading-relaxed">{r.whyItMatters}</p>
              </div>
            )}
            {steps.length > 0 && (
              <div className="bg-[#F5F3FF] rounded-xl p-4 border border-[#EDE9FE]">
                <p className="text-[10px] font-bold text-[#6B46C1] uppercase tracking-wider mb-3">Actionable advice</p>
                <ol className="space-y-2.5">
                  {steps.map((step, i) => (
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
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [categories, setCategories] = useState<string[]>([]);

  const doSearch = useCallback(async (q: string) => {
    if (!q.trim()) { setResults([]); return; }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=50`);
      const data: Result[] = await res.json();
      setResults(data);
      const cats = ["All", ...Array.from(new Set(data.map((r) => r.category || SOURCE_LABELS[r.source]).filter(Boolean)))];
      setCategories(cats);
      setActiveCategory("All");
    } catch {}
    setLoading(false);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => doSearch(query), 300);
    return () => clearTimeout(t);
  }, [query, doSearch]);

  const filtered = activeCategory === "All"
    ? results
    : results.filter((r) => (r.category || SOURCE_LABELS[r.source]) === activeCategory);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 min-h-screen">
        {/* Header */}
        <section className="bg-white border-b border-gray-100 py-12 lg:py-16">
          <div className="max-w-3xl mx-auto px-6">
            <p className="text-[11px] font-bold text-[#6B46C1] uppercase tracking-[0.22em] mb-3">Knowledge Base Search</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
              Find the answer you need right now
            </h1>

            {/* Search bar */}
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for accountability, conflict, delegation..."
                autoFocus
                className="w-full pl-12 pr-4 py-4 text-base rounded-2xl border border-gray-200 text-gray-900 outline-none transition-all shadow-sm"
                onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
              />
              {loading && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-[#6B46C1] border-t-transparent rounded-full animate-spin" />
              )}
            </div>

            {/* Suggestions */}
            {!query && (
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-xs text-gray-400 mr-1 self-center">Try:</span>
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="text-xs font-medium px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-[#6B46C1] hover:text-[#6B46C1] transition-colors bg-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-6 py-8">
          {results.length > 0 && (
            <>
              {/* Category pills + count */}
              <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors"
                      style={{
                        background: activeCategory === cat ? "#6B46C1" : "#FFFFFF",
                        borderColor: activeCategory === cat ? "#6B46C1" : "#E5E7EB",
                        color: activeCategory === cat ? "#FFFFFF" : "#6B7280",
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-400 shrink-0">
                  {filtered.length} result{filtered.length !== 1 ? "s" : ""} found
                </p>
              </div>

              <div className="space-y-4">
                {filtered.map((r, i) => <ResultCard key={`${r.source}-${r.title}-${i}`} r={r} />)}
              </div>
            </>
          )}

          {/* Empty state */}
          {!loading && query && results.length === 0 && (
            <div className="text-center py-16">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
              </div>
              <p className="text-gray-500 font-medium mb-2">No results for &ldquo;{query}&rdquo;</p>
              <p className="text-sm text-gray-400">Try a different search term or one of the suggestions above.</p>
            </div>
          )}

          {!query && !loading && (
            <div className="text-center py-16 text-gray-400">
              <svg className="mx-auto mb-4" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <p className="text-sm">Start typing to search 1,000+ leadership insights</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
