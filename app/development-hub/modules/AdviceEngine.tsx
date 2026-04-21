"use client";

import { useState, useEffect } from "react";
import { markModuleComplete } from "../../lib/moduleProgress";

type LeanEntry = {
  title: string;
  category: string;
  description: string;
  advice: string;
  why: string;
};

export function AdviceEngine() {
  const [categories, setCategories] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [entries, setEntries] = useState<LeanEntry[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [catsLoading, setCatsLoading] = useState(true);
  const [entriesLoading, setEntriesLoading] = useState(false);

  useEffect(() => {
    fetch("/api/hub-data?type=categories")
      .then((r) => r.json())
      .then((data: string[]) => {
        setCategories(data);
        setCatsLoading(false);
      });
  }, []);

  async function selectCategory(cat: string) {
    if (selected === cat) {
      setSelected(null);
      setEntries([]);
      return;
    }
    markModuleComplete("mod-4");
    setSelected(cat);
    setExpanded(null);
    setEntriesLoading(true);
    const r = await fetch(`/api/hub-data?type=kb-by-category&cat=${encodeURIComponent(cat)}`);
    const data: LeanEntry[] = await r.json();
    setEntries(data);
    setEntriesLoading(false);
  }

  // Parse advice into numbered steps (split on newline, numbered list markers, or sentences)
  function parseAdvice(raw: string): string[] {
    if (!raw) return [];
    // Try splitting on numbered list markers first
    const numbered = raw.split(/\d+\.\s+/).filter((s) => s.trim().length > 0);
    if (numbered.length > 1) return numbered.map((s) => s.trim());
    // Otherwise split on newlines
    const lines = raw.split(/\n+/).filter((s) => s.trim().length > 0);
    if (lines.length > 1) return lines;
    // Otherwise return as single step
    return [raw.trim()];
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-[#F5F3FF] to-white">
        <span className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest">
          Module 04
        </span>
        <h2
          className="text-2xl font-bold text-gray-900 mt-1"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Actionable Advice Engine
        </h2>
        <p className="text-sm text-gray-500 mt-1.5">
          Pick a leadership category and surface practical advice grounded in real data.
        </p>
      </div>

      <div className="p-8">
        {catsLoading ? (
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-8 w-24 bg-gray-100 rounded-full animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* Category picker */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => selectCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all ${
                    selected === cat
                      ? "bg-[#6B46C1] text-white border-[#6B46C1]"
                      : "bg-white text-gray-600 border-gray-200 hover:border-[#6B46C1] hover:text-[#6B46C1]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Entries */}
            {selected && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-px flex-1 bg-gray-100" />
                  <span className="text-xs text-gray-400 font-medium px-2">{selected}</span>
                  <div className="h-px flex-1 bg-gray-100" />
                </div>

                {entriesLoading ? (
                  <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />
                    ))}
                  </div>
                ) : entries.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-6">
                    No entries found for this category.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {entries.map((entry) => {
                      const isOpen = expanded === entry.title;
                      const steps = parseAdvice(entry.advice);

                      return (
                        <div
                          key={entry.title}
                          className={`border rounded-xl transition-all ${
                            isOpen ? "border-[#6B46C1]" : "border-gray-100 hover:border-gray-300"
                          }`}
                        >
                          <button
                            onClick={() => setExpanded(isOpen ? null : entry.title)}
                            className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left"
                          >
                            <div>
                              <p className="text-sm font-semibold text-gray-900 leading-snug">
                                {entry.title}
                              </p>
                              {!isOpen && (
                                <p className="text-xs text-gray-400 mt-1 line-clamp-1">
                                  {entry.description}
                                </p>
                              )}
                            </div>
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className={`shrink-0 mt-0.5 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                            >
                              <path d="M6 9l6 6 6-6" />
                            </svg>
                          </button>

                          {isOpen && (
                            <div className="px-5 pb-5 space-y-4">
                              <div className="h-px bg-gray-100" />
                              <p className="text-sm text-gray-600 leading-relaxed">
                                {entry.description}
                              </p>

                              {entry.why && (
                                <div className="bg-amber-50 border border-amber-100 rounded-lg px-4 py-3">
                                  <p className="text-xs font-semibold text-amber-700 mb-1">
                                    Why it matters
                                  </p>
                                  <p className="text-xs text-amber-800 leading-relaxed">
                                    {entry.why}
                                  </p>
                                </div>
                              )}

                              {steps.length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                                    Actionable steps
                                  </p>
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
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {!selected && (
              <p className="text-sm text-gray-400 text-center py-4">
                Choose a category to see actionable advice.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
