"use client";

import { useState, useEffect } from "react";
import { saveStrengthSpotter } from "../../lib/moduleProgress";

type ValueEntry = {
  "Value Name": string;
  Description: string;
};

type MatchedEntry = {
  title: string;
  category: string;
  description: string;
  why: string;
  skill: string;
};

const MAX_PICKS = 3;

export function StrengthSpotter() {
  const [values, setValues] = useState<ValueEntry[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [results, setResults] = useState<MatchedEntry[]>([]);
  const [step, setStep] = useState<"pick" | "results">("pick");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    fetch("/api/hub-data?type=values")
      .then((r) => r.json())
      .then((data: ValueEntry[]) => {
        setValues(data);
        setLoading(false);
      });
  }, []);

  function togglePick(name: string) {
    setPicked((prev) => {
      if (prev.includes(name)) return prev.filter((v) => v !== name);
      if (prev.length >= MAX_PICKS) return prev;
      return [...prev, name];
    });
  }

  async function findInsights() {
    if (picked.length === 0) return;
    setSearching(true);
    const r = await fetch(
      `/api/hub-data?type=strength&values=${encodeURIComponent(picked.join(","))}`
    );
    const data: MatchedEntry[] = await r.json();
    setResults(data);
    saveStrengthSpotter(picked);
    setStep("results");
    setSearching(false);
  }

  function reset() {
    setPicked([]);
    setResults([]);
    setStep("pick");
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-[#F5F3FF] to-white">
        <span className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest">
          Module 06
        </span>
        <h2
          className="text-2xl font-bold text-gray-900 mt-1"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Strength Spotter
        </h2>
        <p className="text-sm text-gray-500 mt-1.5">
          Pick up to 3 values that resonate with you — we'll surface your personalized reading list.
        </p>
      </div>

      <div className="p-8">
        {loading ? (
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-8 w-24 bg-gray-100 rounded-full animate-pulse" />
            ))}
          </div>
        ) : step === "pick" ? (
          <>
            {/* Selection counter */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                Select up to <span className="font-semibold text-[#6B46C1]">{MAX_PICKS}</span> values
              </p>
              <span className="text-sm font-semibold text-[#6B46C1]">
                {picked.length} / {MAX_PICKS}
              </span>
            </div>

            {/* Value grid */}
            <div className="flex flex-wrap gap-2 mb-8">
              {values.map((v) => {
                const isSelected = picked.includes(v["Value Name"]);
                const isDisabled = !isSelected && picked.length >= MAX_PICKS;

                return (
                  <button
                    key={v["Value Name"]}
                    onClick={() => togglePick(v["Value Name"])}
                    disabled={isDisabled}
                    title={v.Description}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all ${
                      isSelected
                        ? "bg-[#6B46C1] text-white border-[#6B46C1] shadow-sm"
                        : isDisabled
                        ? "bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed"
                        : "bg-white text-gray-600 border-gray-200 hover:border-[#6B46C1] hover:text-[#6B46C1]"
                    }`}
                  >
                    {v["Value Name"]}
                  </button>
                );
              })}
            </div>

            {/* Selected values preview */}
            {picked.length > 0 && (
              <div className="mb-6 p-4 bg-[#F5F3FF] rounded-xl border border-[#EDE9FE]">
                <p className="text-xs font-semibold text-[#6B46C1] mb-2">Your selected values</p>
                <div className="flex flex-wrap gap-2">
                  {picked.map((name) => (
                    <span
                      key={name}
                      className="px-3 py-1 bg-white text-[#6B46C1] text-xs font-semibold rounded-full border border-[#EDE9FE]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={findInsights}
              disabled={picked.length === 0 || searching}
              className="w-full py-3 bg-[#6B46C1] text-white font-semibold rounded-xl hover:bg-[#5a38a8] disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm flex items-center justify-center gap-2"
            >
              {searching ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-spin">
                    <path d="M23 4v6h-6" /><path d="M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                  </svg>
                  Finding insights...
                </>
              ) : (
                <>
                  Find my insights →
                </>
              )}
            </button>
          </>
        ) : (
          /* Results */
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3
                  className="text-lg font-bold text-gray-900"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  Your reading list
                </h3>
                <p className="text-sm text-gray-400 mt-0.5">
                  {results.length} insights matched to{" "}
                  {picked.map((v, i) => (
                    <span key={v}>
                      <span className="text-[#6B46C1] font-medium">{v}</span>
                      {i < picked.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </p>
              </div>
              <button
                onClick={reset}
                className="text-xs font-medium text-gray-400 hover:text-gray-700 transition-colors underline underline-offset-2"
              >
                Start over
              </button>
            </div>

            {results.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-sm text-gray-400 mb-4">
                  No direct matches found. Try different values.
                </p>
                <button
                  onClick={reset}
                  className="px-5 py-2.5 border border-[#6B46C1] text-[#6B46C1] text-sm font-semibold rounded-xl hover:bg-[#F5F3FF] transition-colors"
                >
                  Pick different values
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {results.map((entry, i) => (
                  <div
                    key={entry.title}
                    className="flex gap-4 border border-gray-100 rounded-xl p-5 hover:border-gray-200 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#F5F3FF] border border-[#EDE9FE] text-[#6B46C1] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-1.5">
                        <h4
                          className="text-sm font-bold text-gray-900 leading-snug"
                          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                        >
                          {entry.title}
                        </h4>
                        {entry.category && (
                          <span className="shrink-0 text-[10px] font-semibold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                            {entry.category}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        {entry.description}
                      </p>
                      {entry.why && (
                        <p className="text-xs text-[#6B46C1] mt-2 leading-relaxed border-l-2 border-[#6B46C1] pl-2.5 italic">
                          {entry.why}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={reset}
              className="w-full mt-6 py-3 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:border-[#6B46C1] hover:text-[#6B46C1] transition-colors text-sm"
            >
              ← Change my values
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
