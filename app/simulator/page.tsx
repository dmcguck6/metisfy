"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type Approach = {
  rank: number;
  title: string;
  description: string;
  pros: string;
  cons: string;
};

type Analysis = {
  whatReallyGoingOn: string;
  riskIfNothing: string;
  approaches: Approach[];
  openingLine: string;
};

const SITUATIONS = [
  "Difficult conversation",
  "Underperforming team member",
  "Competing priorities",
  "Stakeholder conflict",
  "Promotion decision",
];

function RankBadge({ rank }: { rank: number }) {
  const colors = ["bg-[#6B46C1] text-white", "bg-[#EDE9FE] text-[#6B46C1]", "bg-gray-100 text-gray-500"];
  const labels = ["Best approach", "Alternative", "Last resort"];
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${colors[rank - 1]}`}>
      {labels[rank - 1]}
    </span>
  );
}

export default function SimulatorPage() {
  const [situation, setSituation] = useState(SITUATIONS[0]);
  const [whoInvolved, setWhoInvolved] = useState("");
  const [whatHappened, setWhatHappened] = useState("");
  const [desiredOutcome, setDesiredOutcome] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Analysis | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!whatHappened.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/simulator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situationType: situation, whoInvolved, whatHappened, desiredOutcome }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);

      // Badge: simulator used
      try {
        const prev = JSON.parse(localStorage.getItem("metisfy_simulator_count") ?? "0");
        localStorage.setItem("metisfy_simulator_count", String(prev + 1));
      } catch {}
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        {/* Hero */}
        <section className="bg-white border-b border-gray-100 py-12 lg:py-16">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 bg-[#F5F3FF] text-[#6B46C1] px-3.5 py-1.5 rounded-full text-xs font-bold border border-[#EDE9FE] mb-4 uppercase tracking-wider">
              Leadership Simulator
            </div>
            <h1
              className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Rehearse before you act
            </h1>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              Describe your situation. Metisfy will analyze what&apos;s really going on, give you three ranked approaches, and write your opening line — so you walk in prepared.
            </p>
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-6 py-10 lg:py-14 space-y-8">
          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100">
              <h2 className="text-sm font-bold text-gray-900">Describe your situation</h2>
              <p className="text-xs text-gray-400 mt-0.5">The more specific you are, the better the analysis.</p>
            </div>
            <div className="p-6 space-y-5">
              {/* Situation type */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Situation type</label>
                <div className="flex flex-wrap gap-2">
                  {SITUATIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSituation(s)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border ${
                        situation === s
                          ? "bg-[#6B46C1] text-white border-[#6B46C1]"
                          : "bg-gray-50 text-gray-600 border-gray-100 hover:border-gray-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Who is involved */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  Who is involved? <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  value={whoInvolved}
                  onChange={(e) => setWhoInvolved(e.target.value)}
                  placeholder="e.g. a direct report, a peer, my manager, a key stakeholder"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-[#6B46C1] focus:ring-2 focus:ring-[#6B46C1]/10 transition-all"
                />
              </div>

              {/* What happened */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  What happened? <span className="text-[#6B46C1]">*</span>
                </label>
                <textarea
                  value={whatHappened}
                  onChange={(e) => setWhatHappened(e.target.value)}
                  placeholder="Describe the situation concretely. What did they say or do? What triggered this? What's the context?"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-[#6B46C1] focus:ring-2 focus:ring-[#6B46C1]/10 transition-all resize-none"
                  required
                />
              </div>

              {/* Desired outcome */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  What outcome do you want? <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  value={desiredOutcome}
                  onChange={(e) => setDesiredOutcome(e.target.value)}
                  placeholder="e.g. resolve the tension, agree a clear plan, address the behavior without damaging trust"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-[#6B46C1] focus:ring-2 focus:ring-[#6B46C1]/10 transition-all"
                />
              </div>

              {error && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading || !whatHappened.trim()}
                className="w-full py-3.5 bg-[#6B46C1] text-white font-bold rounded-xl hover:bg-[#5a38a8] disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Analysing your situation…
                  </>
                ) : (
                  <>
                    Run situation analysis
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Results */}
          {result && (
            <div className="space-y-5 animate-fade-up">
              {/* What's really going on */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] flex items-center justify-center shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900">What&apos;s really going on</h3>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{result.whatReallyGoingOn}</p>
              </div>

              {/* Risk */}
              <div className="bg-amber-50 rounded-2xl border border-amber-100 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                      <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-bold text-amber-900">Risk if you do nothing</h3>
                </div>
                <p className="text-sm text-amber-800 leading-relaxed">{result.riskIfNothing}</p>
              </div>

              {/* Three approaches */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-900">Three approaches, ranked by effectiveness</h3>
                {result.approaches?.map((a) => (
                  <div
                    key={a.rank}
                    className={`bg-white rounded-2xl border shadow-sm p-6 ${
                      a.rank === 1 ? "border-[#6B46C1]/30" : "border-gray-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                          style={{
                            background: a.rank === 1 ? "#6B46C1" : a.rank === 2 ? "#EDE9FE" : "#F3F4F6",
                            color: a.rank === 1 ? "white" : a.rank === 2 ? "#6B46C1" : "#6B7280",
                          }}
                        >
                          {a.rank}
                        </span>
                        <h4 className="font-bold text-gray-900 text-sm">{a.title}</h4>
                      </div>
                      <RankBadge rank={a.rank} />
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed mb-4">{a.description}</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="bg-emerald-50 rounded-xl px-4 py-3">
                        <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider mb-1">Upside</p>
                        <p className="text-xs text-emerald-800 leading-relaxed">{a.pros}</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl px-4 py-3">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Watch out for</p>
                        <p className="text-xs text-gray-600 leading-relaxed">{a.cons}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Opening line */}
              <div
                className="rounded-2xl p-6"
                style={{ background: "linear-gradient(135deg, #2D1B69 0%, #6B46C1 100%)" }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-bold text-white">Your opening line</h3>
                </div>
                <blockquote className="text-white text-base leading-relaxed font-medium border-l-2 border-white/30 pl-4 italic">
                  &ldquo;{result.openingLine}&rdquo;
                </blockquote>
                <p className="text-white/50 text-xs mt-3">Use this word-for-word, or adapt it to your voice.</p>
              </div>

              {/* Run again */}
              <div className="text-center">
                <button
                  onClick={() => { setResult(null); setWhatHappened(""); setWhoInvolved(""); setDesiredOutcome(""); }}
                  className="text-sm font-semibold text-[#6B46C1] hover:underline"
                >
                  ← Analyse a different situation
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
