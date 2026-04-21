"use client";

import { useEffect, useState } from "react";

type Challenge = {
  title: string;
  action: string;
  category: string;
};

const FALLBACK: Challenge[] = [
  { title: "Have one conversation you've been avoiding", action: "Use the SBI model — Situation, Behavior, Impact. Keep it under 5 minutes and focus on one behavior only.", category: "Difficult Conversations" },
  { title: "Delegate something you'd normally keep", action: "Identify one task you're holding onto out of habit. Write down who could own it. Hand it over today.", category: "Delegation" },
  { title: "Give specific, unsolicited praise", action: "Tell one team member exactly what they did well this week and why it mattered. Name the behavior, not just the outcome.", category: "Recognition" },
  { title: "Ask before you tell", action: "In your next team interaction, ask a question before you offer your view. See what comes up when you create space first.", category: "Coaching" },
  { title: "Clarify one ambiguous expectation", action: "Pick one area where your team may be unclear on what 'good' looks like. Write it down in one sentence. Share it.", category: "Clarity" },
  { title: "Do a 5-minute team pulse", action: "Ask each team member one question: 'What's your biggest blocker right now?' Listen. Don't fix immediately.", category: "Team Health" },
  { title: "Reflect on a recent decision", action: "Think of a decision you made last week. What information did you use? What did you miss? What would you do differently?", category: "Reflection" },
];

function getDayChallenge(challenges: Challenge[]): Challenge & { index: number } {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86_400_000);
  const idx = dayOfYear % challenges.length;
  return { ...challenges[idx], index: idx };
}

export default function DailyChallenge() {
  const [challenge, setChallenge] = useState<(Challenge & { index: number }) | null>(null);
  const [done, setDone] = useState(false);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    // Load from API or fallback
    const fetchChallenge = async () => {
      try {
        const res = await fetch("/api/glossary?q=&category=");
        const { terms } = await res.json();
        const withAdvice = terms.filter((t: { actionableAdvice: string; title: string; category: string }) => t.actionableAdvice && t.actionableAdvice.length > 20);
        const pool: Challenge[] = withAdvice.length >= 10
          ? withAdvice.map((t: { title: string; actionableAdvice: string; category: string }) => ({ title: t.title, action: t.actionableAdvice, category: t.category }))
          : FALLBACK;
        setChallenge(getDayChallenge(pool));
      } catch {
        setChallenge(getDayChallenge(FALLBACK));
      }
    };
    fetchChallenge();

    // Load completion state
    try {
      const today = new Date().toDateString();
      const saved = JSON.parse(localStorage.getItem("metisfy_daily_challenge") ?? "{}");
      if (saved.date === today && saved.done) setDone(true);
      setStreak(Number(localStorage.getItem("metisfy_challenge_streak") ?? "0"));
    } catch {}
  }, []);

  function markDone() {
    setDone(true);
    try {
      const today = new Date().toDateString();
      const saved = JSON.parse(localStorage.getItem("metisfy_daily_challenge") ?? "{}");
      const yesterday = new Date(Date.now() - 86_400_000).toDateString();
      const newStreak = saved.date === yesterday ? streak + 1 : 1;
      localStorage.setItem("metisfy_daily_challenge", JSON.stringify({ date: today, done: true }));
      localStorage.setItem("metisfy_challenge_streak", String(newStreak));
      setStreak(newStreak);

      // Badges
      if (newStreak >= 7) {
        const badges = JSON.parse(localStorage.getItem("metisfy_badges") ?? "{}");
        badges.streak_7 = true;
        if (newStreak >= 30) badges.streak_30 = true;
        localStorage.setItem("metisfy_badges", JSON.stringify(badges));
      }
    } catch {}
  }

  if (!challenge) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Daily Challenge</h3>
            <p className="text-xs text-gray-400 mt-0.5">30 seconds to read · one action today</p>
          </div>
        </div>
        {streak > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold" style={{ background: "#FFF7ED", color: "#D97706" }}>
            🔥 {streak} day streak
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="mb-1">
          <span className="text-[10px] font-bold text-[#6B46C1] uppercase tracking-widest">{challenge.category}</span>
        </div>
        <h4
          className="text-base font-bold text-gray-900 mb-3"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          {challenge.title}
        </h4>
        <p className="text-sm text-gray-600 leading-relaxed mb-5">{challenge.action}</p>

        {done ? (
          <div className="flex items-center gap-2 py-3 px-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span className="text-sm font-semibold text-emerald-700">Done! Come back tomorrow for a new challenge.</span>
          </div>
        ) : (
          <button
            onClick={markDone}
            className="w-full py-3 bg-[#6B46C1] text-white font-semibold rounded-xl hover:bg-[#5a38a8] transition-colors text-sm flex items-center justify-center gap-2"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Mark complete
          </button>
        )}

        {streak >= 7 && (
          <p className="text-center text-xs text-amber-600 font-semibold mt-3">
            🏆 7-day badge unlocked! Check your dashboard.
          </p>
        )}
      </div>
    </div>
  );
}
