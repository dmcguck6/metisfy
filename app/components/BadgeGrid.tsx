"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Badge = {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  bg: string;
  border: string;
  check: (state: BadgeState) => boolean;
};

type BadgeState = {
  badges: Record<string, boolean>;
  chatCount: number;
  moduleCount: number;
  streak: number;
  simulatorCount: number;
  referralCount: number;
};

const BADGES: Badge[] = [
  {
    id: "first_question",
    name: "First Question",
    description: "Asked your first question to Metisfy",
    icon: "💬",
    color: "#6B46C1",
    bg: "#F5F3FF",
    border: "#DDD6FE",
    check: (s) => s.chatCount >= 1,
  },
  {
    id: "quiz_completed",
    name: "Self-Aware Leader",
    description: "Completed the Leadership Style Quiz",
    icon: "🎯",
    color: "#2563EB",
    bg: "#EFF6FF",
    border: "#BFDBFE",
    check: (s) => !!s.badges.quiz_completed,
  },
  {
    id: "streak_7",
    name: "7-Day Streak",
    description: "Completed daily challenges for 7 days straight",
    icon: "🔥",
    color: "#D97706",
    bg: "#FFFBEB",
    border: "#FDE68A",
    check: (s) => s.streak >= 7,
  },
  {
    id: "all_modules",
    name: "Full Program",
    description: "Completed all 6 Leadership Pillars",
    icon: "🏆",
    color: "#059669",
    bg: "#ECFDF5",
    border: "#A7F3D0",
    check: (s) => s.moduleCount >= 6,
  },
  {
    id: "simulator_3",
    name: "Situation Master",
    description: "Used the Leadership Simulator 3 times",
    icon: "🎭",
    color: "#DB2777",
    bg: "#FDF2F8",
    border: "#FBCFE8",
    check: (s) => s.simulatorCount >= 3,
  },
  {
    id: "streak_30",
    name: "30-Day Streak",
    description: "Completed daily challenges for 30 days straight",
    icon: "⚡",
    color: "#7C3AED",
    bg: "#F5F3FF",
    border: "#C4B5FD",
    check: (s) => s.streak >= 30,
  },
  {
    id: "conversations_50",
    name: "Deep Thinker",
    description: "Had 50 conversations with Metisfy",
    icon: "🧠",
    color: "#0891B2",
    bg: "#ECFEFF",
    border: "#A5F3FC",
    check: (s) => s.chatCount >= 50,
  },
  {
    id: "referral",
    name: "Community Builder",
    description: "Referred a colleague to Metisfy",
    icon: "🤝",
    color: "#059669",
    bg: "#ECFDF5",
    border: "#A7F3D0",
    check: (s) => s.referralCount >= 1,
  },
];

export default function BadgeGrid() {
  const [state, setState] = useState<BadgeState | null>(null);

  useEffect(() => {
    try {
      const badges = JSON.parse(localStorage.getItem("metisfy_badges") ?? "{}");
      const chatCount = Number(localStorage.getItem("metisfy_chat_count") ?? "0");
      const moduleProgress = JSON.parse(localStorage.getItem("metisfy_modules") ?? "{}");
      const moduleCount = Object.values(moduleProgress).filter(Boolean).length;
      const streak = Number(localStorage.getItem("metisfy_challenge_streak") ?? "0");
      const simulatorCount = Number(localStorage.getItem("metisfy_simulator_count") ?? "0");
      const referralCount = Number(localStorage.getItem("metisfy_referral_count") ?? "0");
      setState({ badges, chatCount, moduleCount, streak, simulatorCount, referralCount });
    } catch {
      setState({ badges: {}, chatCount: 0, moduleCount: 0, streak: 0, simulatorCount: 0, referralCount: 0 });
    }
  }, []);

  if (!state) return null;

  const earned = BADGES.filter((b) => b.check(state));
  const locked = BADGES.filter((b) => !b.check(state));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Achievements</h3>
            <p className="text-xs text-gray-400 mt-0.5">{earned.length} of {BADGES.length} earned</p>
          </div>
        </div>
        {earned.length === BADGES.length && (
          <Link href="/certificate" className="text-xs font-semibold text-[#6B46C1] hover:underline shrink-0">View certificate →</Link>
        )}
      </div>

      <div className="p-6">
        {/* Earned */}
        {earned.length > 0 && (
          <div className="mb-5">
            <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider mb-3">Earned</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {earned.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border p-4 flex flex-col items-center gap-2 text-center"
                  style={{ background: b.bg, borderColor: b.border }}
                >
                  <span className="text-2xl">{b.icon}</span>
                  <p className="text-xs font-bold leading-tight" style={{ color: b.color }}>{b.name}</p>
                  <p className="text-[10px] text-gray-500 leading-tight">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Locked */}
        {locked.length > 0 && (
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">Locked — keep going</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {locked.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-gray-100 bg-gray-50 p-4 flex flex-col items-center gap-2 text-center opacity-50"
                >
                  <span className="text-2xl grayscale">{b.icon}</span>
                  <p className="text-xs font-bold text-gray-400 leading-tight">{b.name}</p>
                  <p className="text-[10px] text-gray-400 leading-tight">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
