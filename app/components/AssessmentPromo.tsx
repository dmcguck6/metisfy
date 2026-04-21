"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Preview mini chart data (sample scores for visual appeal)
const PREVIEW_VALUES = [
  { name: "Empathy", score: 14 },
  { name: "Courage", score: 13 },
  { name: "Authenticity", score: 13 },
  { name: "Purpose", score: 12 },
  { name: "Collaboration", score: 11 },
  { name: "Resilience", score: 10 },
  { name: "Trust", score: 7 },
  { name: "Adaptability", score: 6 },
];

const getScoreColor = (score: number) => {
  if (score >= 13) return "#7C3AED";
  if (score >= 9) return "#9CA3AF";
  return "#EF4444";
};

function PreviewBarChart() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-2">
      {PREVIEW_VALUES.map((v, i) => {
        const pct = Math.round((v.score / 15) * 100);
        const color = getScoreColor(v.score);
        return (
          <div
            key={v.name}
            className="flex items-center gap-2"
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? "translateX(0)" : "translateX(-10px)",
              transition: `all 0.4s ease ${i * 0.05}s`,
            }}
          >
            <span className="w-24 text-xs text-white/70 truncate">{v.name}</span>
            <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: animated ? `${pct}%` : "0%",
                  backgroundColor: color,
                  transitionDelay: `${i * 0.05 + 0.2}s`,
                }}
              />
            </div>
            <span className="w-6 text-xs text-white/50 text-right">{v.score}</span>
          </div>
        );
      })}
    </div>
  );
}

function PreviewTopValues() {
  const ranks = ["1st", "2nd", "3rd"];
  const top3 = PREVIEW_VALUES.slice(0, 3);

  return (
    <div className="grid grid-cols-3 gap-2">
      {top3.map((v, i) => (
        <div
          key={v.name}
          className="bg-white/10 backdrop-blur rounded-xl p-3 text-center"
        >
          <p className="text-[10px] uppercase tracking-wider text-purple-300 mb-1">
            {ranks[i]}
          </p>
          <p className="text-sm font-bold text-white mb-1">{v.name}</p>
          <p className="text-2xl font-black text-white">{v.score}</p>
          <p className="text-[10px] text-purple-300">out of 15</p>
        </div>
      ))}
    </div>
  );
}

export default function AssessmentPromo() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-gray-50 reveal">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-bold text-[#7C3AED] uppercase tracking-[0.2em] mb-3">
            Free Assessment
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight"
            style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
          >
            Discover your leadership values in 10 minutes
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            54 research-backed questions across 18 leadership values. See your
            top strengths and blind spots — no signup required.
          </p>
        </div>

        {/* Preview card */}
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-3xl overflow-hidden shadow-2xl shadow-[#7C3AED]/20"
            style={{
              background: "linear-gradient(135deg, #1E1333 0%, #2D1B69 50%, #4a2d8a 100%)",
            }}
          >
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left: Preview visualization */}
              <div className="p-8 lg:p-10 border-b md:border-b-0 md:border-r border-white/10">
                <p className="text-xs font-bold text-purple-300 uppercase tracking-widest mb-4">
                  Sample Results
                </p>
                <PreviewTopValues />
                <div className="mt-6">
                  <PreviewBarChart />
                </div>
              </div>

              {/* Right: Copy + CTA */}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <h3
                  className="text-xl font-bold text-white mb-4"
                  style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                >
                  Your Leadership Values Profile
                </h3>
                <ul className="space-y-3 mb-8">
                  {[
                    "See your top 3 leadership strengths",
                    "Identify your 3 biggest blind spots",
                    "Get personalized development insights",
                    "Unlock tailored chatbot advice",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#7C3AED] flex items-center justify-center shrink-0 mt-0.5">
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <span className="text-sm text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/assessment"
                  className="inline-flex items-center justify-center gap-2 w-full py-4 bg-white text-[#1E1333] font-bold rounded-xl hover:bg-gray-100 transition-all text-base shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                >
                  Take the free assessment
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>

                <p className="text-xs text-white/40 text-center mt-4">
                  10 minutes. No card required. Results saved locally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
