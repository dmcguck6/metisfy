"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  loadAssessmentResults,
  generateNarrative,
  VALUE_DESCRIPTIONS,
  type AssessmentResults,
} from "../lib/assessments";

// Score color
const getScoreColor = (score: number) => {
  if (score >= 13) return "#7C3AED";
  if (score >= 9) return "#9CA3AF";
  return "#EF4444";
};

// Mini bar chart component
function MiniBarChart({ scores, allRanked }: { scores: Record<string, number>; allRanked: [string, number][] }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-1.5">
      {allRanked.slice(0, 8).map(([name, score]) => {
        const pct = Math.round((score / 15) * 100);
        const color = getScoreColor(score);
        return (
          <div key={name} className="flex items-center gap-2">
            <span className="w-20 text-[10px] text-gray-500 truncate">{name}</span>
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: animated ? `${pct}%` : "0%",
                  backgroundColor: color,
                }}
              />
            </div>
            <span className="w-6 text-[10px] text-gray-400 text-right">{score}</span>
          </div>
        );
      })}
      {allRanked.length > 8 && (
        <p className="text-[10px] text-gray-400 text-center mt-2">
          +{allRanked.length - 8} more values
        </p>
      )}
    </div>
  );
}

// Assessment prompt banner for users who haven't completed
export function AssessmentBanner() {
  const [hasResults, setHasResults] = useState<boolean | null>(null);

  useEffect(() => {
    const results = loadAssessmentResults();
    setHasResults(results !== null);
  }, []);

  if (hasResults === null || hasResults) return null;

  return (
    <div className="bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] rounded-2xl p-6 text-white mb-6 shadow-lg shadow-[#7C3AED]/20">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
            Complete your Leadership Values Assessment
          </h3>
          <p className="text-white/80 text-sm mb-4 leading-relaxed">
            Discover your top values and blind spots. Takes 10 minutes — unlocks your full personalized profile.
          </p>
          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#7C3AED] font-bold rounded-xl hover:bg-white/90 transition-all text-sm"
          >
            Take Assessment
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

// Full card showing assessment results
export function LeadershipValuesCard() {
  const [results, setResults] = useState<AssessmentResults | null>(null);

  useEffect(() => {
    setResults(loadAssessmentResults());
  }, []);

  if (!results) return null;

  const narrative = generateNarrative(results);
  const completedDate = new Date(results.completedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-[#F5F3FF] to-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#7C3AED] uppercase tracking-widest">
              Leadership Values
            </p>
            <h3
              className="text-lg font-bold text-gray-900 mt-1"
              style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
            >
              Your Values Profile
            </h3>
          </div>
          <Link
            href="/assessment"
            className="text-xs text-[#7C3AED] font-medium hover:underline"
          >
            Retake
          </Link>
        </div>
      </div>

      <div className="p-6">
        {/* Top 3 and Bottom 3 badges */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Top values */}
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-2">
              Your Strengths
            </p>
            <div className="flex flex-wrap gap-1.5">
              {results.top3.map((value) => (
                <span
                  key={value}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#7C3AED] text-white text-[11px] font-semibold rounded-full"
                >
                  {value}
                  <span className="text-white/70">{results.scores[value]}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Growth areas */}
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-2">
              Growth Areas
            </p>
            <div className="flex flex-wrap gap-1.5">
              {results.bottom3.map((value) => (
                <span
                  key={value}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-600 text-[11px] font-semibold rounded-full"
                >
                  {value}
                  <span className="text-gray-400">{results.scores[value]}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Mini bar chart */}
        <div className="mb-5">
          <MiniBarChart scores={results.scores} allRanked={results.allRanked} />
        </div>

        {/* Narrative */}
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <p className="text-sm text-gray-600 leading-relaxed">{narrative}</p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <p className="text-[10px] text-gray-400">Completed {completedDate}</p>
          <Link
            href="/assessment"
            className="text-xs text-[#7C3AED] font-medium hover:underline flex items-center gap-1"
          >
            View full results
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

// Combined component that shows banner OR card
export default function LeadershipValuesSection() {
  const [results, setResults] = useState<AssessmentResults | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setResults(loadAssessmentResults());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (!results) {
    return <AssessmentBanner />;
  }

  return <LeadershipValuesCard />;
}
