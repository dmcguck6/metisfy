"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// ─── Data ──────────────────────────────────────────────────────────────────────

const DAILY_QUESTIONS = [
  "Is there a conversation you've been avoiding this week? What would it take to start it today?",
  "Who on your team is most likely coasting right now — and what would re-engage them?",
  "What decision have you been delaying for more than a week? What information would actually change the outcome?",
  "Think of someone you manage who's underperforming. Have you been clear enough about what good looks like?",
  "When did you last publicly recognize someone on your team? What impact did it have?",
  "What's one thing you're doing that you should delegate — and what's stopping you?",
  "Who on your team would benefit most from more autonomy right now? What would it take to give it?",
  "What feedback have you been sitting on that someone needs to hear?",
  "In your last 1-to-1s, were you mostly listening or mostly talking?",
  "What assumption are you making about a team member that you haven't tested?",
  "If your best performer left tomorrow, what would you wish you'd done differently?",
  "What's one decision you made last week you'd change? What did you learn?",
  "Are you solving problems your team should be solving? What would help them own it instead?",
  "What does 'winning' look like for your team this quarter — and does everyone know it?",
  "Think about your most difficult relationship at work. What's one thing you could do differently?",
  "When were you last genuinely curious rather than certain in a conversation?",
  "What would your team say is your biggest blind spot as a leader?",
  "Is there anyone on your team who lacks clarity about what's expected of them?",
  "What's the one conversation that, if you had it this week, would change the most?",
  "What have you been tolerating that you should be addressing?",
  "Where are you creating dependency instead of building capability?",
  "What decision are you trying to make alone that your team could help with?",
];

const DAILY_INSIGHTS = [
  {
    title: "The 24-hour rule",
    body: "Before sending that frustrated message or making that reactive decision, wait 24 hours. Most urgency is manufactured. Most replies can wait.",
  },
  {
    title: "Clarity is kindness",
    body: "Being vague to avoid discomfort is not kindness — it's avoidance. The clearer your expectations, the fewer difficult conversations you'll need.",
  },
  {
    title: "Trust is built in small moments",
    body: "Trust isn't built in big gestures. It's built by consistently doing what you say you will, especially when it's inconvenient.",
  },
  {
    title: "Address the pattern, not the incident",
    body: "When someone underperforms, resist the urge to address only the latest failure. Address the pattern — calmly, specifically, and early.",
  },
  {
    title: "Silence can be agreement",
    body: "If you don't challenge a behavior, you've tacitly endorsed it. Your silence communicates standards whether you intend it to or not.",
  },
  {
    title: "Delegation is development",
    body: "Every time you do something your team could do, you're choosing your comfort over their growth. Delegation is an act of leadership, not laziness.",
  },
  {
    title: "The question before the answer",
    body: "Before giving advice, ask one more question. The most impactful guidance often comes from helping someone think clearly, not from telling them what to do.",
  },
  {
    title: "Curiosity over certainty",
    body: "The best leaders stay curious longer than others. The urge to be certain closes down options; the willingness to stay curious opens them.",
  },
  {
    title: "Name what's in the room",
    body: "When tension or ambiguity is making a meeting unproductive, naming it directly — calmly, without blame — almost always breaks the impasse.",
  },
  {
    title: "High standards without micromanagement",
    body: "Set the standard clearly. Define what good looks like. Then get out of the way. Micromanagement is almost always a symptom of unclear expectations, not inadequate supervision.",
  },
  {
    title: "Confidence is a skill",
    body: "Leadership confidence isn't something you have or don't have. It's built through taking action despite discomfort — repeatedly, until the discomfort shrinks.",
  },
  {
    title: "The most dangerous word in leadership",
    body: "'Fine.' When people say things are fine, probe further. 'Fine' is often what people say when they've stopped expecting things to change.",
  },
];

const STORAGE_KEY = "metisfy_streak";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function dayIndex() {
  return Math.floor(Date.now() / 86_400_000);
}

// ─── Component ─────────────────────────────────────────────────────────────────

export default function StreakWidget() {
  const [streak, setStreak] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const today = todayStr();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      let streakVal = 1;
      if (raw) {
        const d = JSON.parse(raw);
        const last = d.lastVisit ?? "";
        const prev = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
        if (last === today) {
          streakVal = d.streak ?? 1;
        } else if (last === prev) {
          streakVal = (d.streak ?? 1) + 1;
        } else {
          streakVal = 1;
        }
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ lastVisit: today, streak: streakVal }));
      setStreak(streakVal);
    } catch {
      setStreak(1);
    }
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const idx = dayIndex();
  const question = DAILY_QUESTIONS[idx % DAILY_QUESTIONS.length];
  const insight = DAILY_INSIGHTS[idx % DAILY_INSIGHTS.length];

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {/* Streak card */}
      <div
        className="rounded-2xl p-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #2D1B69 0%, #6B46C1 100%)" }}
      >
        <div
          className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
            transform: "translate(25%, -25%)",
          }}
        />
        <div className="relative">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🔥</span>
            <div>
              <p className="text-3xl font-bold text-white leading-none">{streak}</p>
              <p className="text-xs font-medium mt-0.5" style={{ color: "rgba(255,255,255,0.55)" }}>
                day streak
              </p>
            </div>
          </div>
          <p className="text-sm font-semibold text-white mb-1">
            {streak >= 7
              ? "You're building real momentum."
              : streak >= 3
              ? "You're showing up. Keep going."
              : "Day one of a new habit."}
          </p>
          <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
            {streak >= 7
              ? `${streak} days in a row. Most leaders quit before the habit sticks — you haven't.`
              : "Come back tomorrow to extend your streak."}
          </p>
        </div>
      </div>

      {/* Daily insight card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
            style={{ background: "#F5F3FF", color: "#6B46C1" }}
          >
            Today&rsquo;s Insight
          </span>
        </div>
        <p className="text-sm font-bold text-gray-900 mb-1.5">{insight.title}</p>
        <p className="text-sm text-gray-500 leading-relaxed flex-1">{insight.body}</p>
      </div>

      {/* Question of the Day — spans full width */}
      <div className="sm:col-span-2 bg-amber-50 rounded-2xl border border-amber-100 p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
        </div>
        <div className="flex-1">
          <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-1">
            Question of the Day
          </p>
          <p className="text-sm font-semibold text-gray-800 leading-relaxed">{question}</p>
        </div>
        <Link
          href="/ask-metisfy"
          className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-colors"
          style={{ background: "#D97706" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#B45309")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#D97706")}
        >
          Ask Metisfy
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
