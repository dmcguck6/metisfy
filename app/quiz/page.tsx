"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// ─── Goleman's 6 leadership styles ───────────────────────────────────────────

type StyleKey = "coach" | "commander" | "democrat" | "visionary" | "pacesetter" | "affiliate";

type Style = {
  key: StyleKey;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  strengths: string[];
  blindSpots: string[];
  famous: string;
  famousNote: string;
  watchOuts: [string, string, string];
  color: string;
  bg: string;
  border: string;
};

const STYLES: Record<StyleKey, Style> = {
  visionary: {
    key: "visionary",
    name: "The Visionary",
    emoji: "🔭",
    tagline: "Move people toward shared dreams",
    description: "You lead by painting a compelling picture of the future. You inspire and mobilize — people follow not because they have to, but because they genuinely believe in where you're going.",
    strengths: ["Sets a clear, energising direction", "Motivates through meaning, not pressure", "Rallies diverse people around shared purpose"],
    blindSpots: ["Can underestimate execution complexity", "May frustrate detail-oriented team members", "Vision can outpace team capability"],
    famous: "Steve Jobs",
    famousNote: "Jobs didn't just sell products — he sold a vision of what technology could make possible. His 'think different' approach transformed Apple from a computer company into a cultural force.",
    watchOuts: [
      "Don't mistake inspiration for alignment — check people actually understand the plan",
      "Make space for sceptics. Dissent is often your early warning system",
      "Vision without milestones is just daydreaming. Ground it in concrete next steps",
    ],
    color: "#6B46C1",
    bg: "#F5F3FF",
    border: "#DDD6FE",
  },
  coach: {
    key: "coach",
    name: "The Coach",
    emoji: "🎯",
    tagline: "Develop people for the long game",
    description: "You see potential others miss and you invest in it. You lead through questions, challenge, and honest feedback — building capability that outlasts any single project or role.",
    strengths: ["Builds long-term team capability", "Creates genuine psychological safety", "Retains talent through authentic investment"],
    blindSpots: ["Can prioritise development over immediate results", "May struggle with low-potential performers", "Coaching takes time — can slow decision pace"],
    famous: "Bill Campbell",
    famousNote: "Known as 'The Coach of Silicon Valley', Campbell mentored Steve Jobs, Eric Schmidt and Jeff Bezos. He believed the most important thing a leader could do was invest in the people around them.",
    watchOuts: [
      "Not everyone wants to be coached. Read the room before you start asking Socratic questions",
      "Coaching is not the answer when someone needs a clear directive — know the difference",
      "Don't mistake niceness for coaching. Real coaches deliver hard truths",
    ],
    color: "#059669",
    bg: "#ECFDF5",
    border: "#A7F3D0",
  },
  commander: {
    key: "commander",
    name: "The Commander",
    emoji: "⚡",
    tagline: "Demand compliance and expect results",
    description: "You are decisive, direct and results-focused. When the situation demands clear authority, fast action or a course correction, you step forward and call it. You don't wait for consensus — you lead.",
    strengths: ["Decisive under pressure", "Creates clarity and accountability fast", "Effective in crisis or turnaround situations"],
    blindSpots: ["Can damage morale if overused", "May undervalue team input and creative thinking", "Creates compliance, not commitment"],
    famous: "Margaret Thatcher",
    famousNote: "Thatcher's command style was decisive and unapologetic. In a crisis — the Falklands, the miners' strike — it provided direction. Her challenge was that the style didn't flex when the situation changed.",
    watchOuts: [
      "Use command sparingly — it's high-calorie leadership. Effective in a crisis, costly as a default",
      "Always explain the 'why' even when you're not inviting debate. People execute better when they understand",
      "The most capable people leave command-heavy environments fastest. Watch your talent retention closely",
    ],
    color: "#DC2626",
    bg: "#FEF2F2",
    border: "#FECACA",
  },
  democrat: {
    key: "democrat",
    name: "The Democrat",
    emoji: "🤝",
    tagline: "Build consensus and generate commitment",
    description: "You lead by including. You believe the best decisions come from hearing the best thinking — and that people are more committed to outcomes they helped shape.",
    strengths: ["Builds genuine buy-in and commitment", "Surfaces diverse perspectives", "Creates high trust, high-agency teams"],
    blindSpots: ["Can slow decisions significantly", "Consensus can mask conflict rather than resolve it", "Ineffective in crisis or when expertise is unequal"],
    famous: "Nelson Mandela",
    famousNote: "Mandela's democratic style was visible in his approach to post-apartheid South Africa. He actively sought input from former enemies, built coalitions, and created shared ownership over the country's future.",
    watchOuts: [
      "Democratic leadership without a decision point is just endless meetings. Set a clear 'input deadline'",
      "Don't confuse consultation with abdication. You still own the decision",
      "Some team members will stay quiet in group settings. Build in ways to hear from everyone",
    ],
    color: "#2563EB",
    bg: "#EFF6FF",
    border: "#BFDBFE",
  },
  pacesetter: {
    key: "pacesetter",
    name: "The Pacesetter",
    emoji: "🏃",
    tagline: "Set high standards and expect others to follow",
    description: "You lead by example and expect excellence. You hold yourself to an exceptionally high standard and expect the same from your team — and when that works, it creates high-performing, self-driven teams.",
    strengths: ["Produces fast, high-quality results", "Models the standards expected", "Works well with highly motivated, skilled teams"],
    blindSpots: ["Can exhaust or demoralise teams over time", "May not develop team — just expects performance", "Standards become unclear when only modelled, not articulated"],
    famous: "Gordon Ramsay",
    famousNote: "Ramsay's kitchen culture sets extreme standards and expects them to be matched. In the right context — elite kitchens with experienced chefs — it produces excellence. In others, it creates burnout and turnover.",
    watchOuts: [
      "Pacesetters often have a small margin for error. When results slip, they respond by pushing harder — which often makes it worse",
      "Be explicit about standards. What's obvious to you is not obvious to someone at an earlier stage",
      "Check for quiet burnout regularly. People who meet your standards will exhaust themselves before they tell you",
    ],
    color: "#D97706",
    bg: "#FFFBEB",
    border: "#FDE68A",
  },
  affiliate: {
    key: "affiliate",
    name: "The Affiliate",
    emoji: "💛",
    tagline: "Create harmony and build emotional bonds",
    description: "You lead by putting relationships first. You invest in people as people — not just as performers. You create environments where people feel safe, valued and genuinely cared for.",
    strengths: ["Builds deep, loyal relationships", "Creates psychologically safe environments", "Highly effective at repairing damaged trust"],
    blindSpots: ["May avoid necessary performance conversations", "Harmony-seeking can mask problems", "Less effective when clarity and structure are needed"],
    famous: "Oprah Winfrey",
    famousNote: "Winfrey's leadership style is fundamentally affiliative — she builds trust through genuine human connection and creates environments where people open up. Her organization reflects this in its culture and retention.",
    watchOuts: [
      "Care without accountability is not leadership — it's popularity management",
      "Difficult conversations avoided in the name of harmony create bigger problems later",
      "The team needs to trust you to be honest, not just kind. Make sure your feedback lands as well as your warmth",
    ],
    color: "#DB2777",
    bg: "#FDF2F8",
    border: "#FBCFE8",
  },
};

// ─── Questions ────────────────────────────────────────────────────────────────

type Question = {
  id: number;
  scenario: string;
  options: { text: string; style: StyleKey }[];
};

const QUESTIONS: Question[] = [
  {
    id: 1,
    scenario: "Your top performer is clashing badly with a new hire. Tension is affecting the whole team. You:",
    options: [
      { text: "Sit them both down together and facilitate a direct, structured conversation", style: "democrat" },
      { text: "Tell the top performer their behavior needs to change — immediately", style: "commander" },
      { text: "Have individual check-ins with each to understand what's really driving it", style: "coach" },
      { text: "Make a point of bringing the team together socially to rebuild warmth", style: "affiliate" },
    ],
  },
  {
    id: 2,
    scenario: "A critical project has fallen two weeks behind. The deadline is fixed. You:",
    options: [
      { text: "Roll up your sleeves and work alongside the team to recover lost ground", style: "pacesetter" },
      { text: "Gather the team to diagnose what went wrong and solve it together", style: "democrat" },
      { text: "Reframe the pressure as part of a bigger story the team believes in", style: "visionary" },
      { text: "Work through each person's blockers 1:1 and coach them through", style: "coach" },
    ],
  },
  {
    id: 3,
    scenario: "A team member asks for feedback on an important presentation they're preparing. You:",
    options: [
      { text: "Give them a direct, honest critique — they asked, so you don't hold back", style: "commander" },
      { text: "Ask how they think it's going first, then build on their self-assessment", style: "coach" },
      { text: "Focus on what's working well to build their confidence going in", style: "affiliate" },
      { text: "Show them your own work as a benchmark and challenge them to match it", style: "pacesetter" },
    ],
  },
  {
    id: 4,
    scenario: "You face a major strategic decision with significant uncertainty and no obvious right answer. You:",
    options: [
      { text: "Trust your read on where things are heading and decide — speed matters", style: "visionary" },
      { text: "Consult your team and key stakeholders before deciding", style: "democrat" },
      { text: "Analyse available data carefully and make the most defensible call", style: "commander" },
      { text: "Work through it 1:1 with the people most affected and make a thoughtful call", style: "coach" },
    ],
  },
  {
    id: 5,
    scenario: "A team member is consistently underperforming — missing deadlines, disengaged. You:",
    options: [
      { text: "Have a direct, structured performance conversation without delay", style: "commander" },
      { text: "Invest time understanding their situation and coach them back to performance", style: "coach" },
      { text: "Set very clear targets and monitor closely — performance speaks for itself", style: "pacesetter" },
      { text: "Have an honest conversation about whether the role is the right fit for them", style: "affiliate" },
    ],
  },
  {
    id: 6,
    scenario: "Your team disagrees with a decision you've made. Several people have pushed back directly. You:",
    options: [
      { text: "Explain your reasoning clearly but hold the decision — you see further ahead", style: "visionary" },
      { text: "Listen carefully and genuinely reconsider if the feedback has merit", style: "democrat" },
      { text: "Use it as a coaching opportunity — help them understand the thinking behind it", style: "coach" },
      { text: "Acknowledge their frustration, sit with them to hear them out fully", style: "affiliate" },
    ],
  },
  {
    id: 7,
    scenario: "You're told a major initiative must be delivered in half the expected time. You:",
    options: [
      { text: "Strip it to the essentials immediately and start executing — no time to waste", style: "commander" },
      { text: "Work with the team to decide what's possible, then push hard within that", style: "democrat" },
      { text: "Set the bar high and model the pace you need others to match", style: "pacesetter" },
      { text: "Connect the team to the purpose behind it — generate energy through meaning", style: "visionary" },
    ],
  },
  {
    id: 8,
    scenario: "A new team member is struggling to settle in. They seem anxious and uncertain. You:",
    options: [
      { text: "Pair them with a strong team member and schedule regular 1:1 check-ins yourself", style: "coach" },
      { text: "Give them a clear 30-60-90 day plan and hold them to it with regular check-ins", style: "commander" },
      { text: "Make extra effort to include them — team lunches, informal intros, a warm welcome", style: "affiliate" },
      { text: "Tell the story of where the team is going — help them see why it matters to be here", style: "visionary" },
    ],
  },
  {
    id: 9,
    scenario: "How do you prefer to run a team meeting?",
    options: [
      { text: "Structured agenda, clear actions, efficient — I respect everyone's time", style: "commander" },
      { text: "Open discussion where everyone has a voice before any decision is made", style: "democrat" },
      { text: "Focus on energy and momentum — get people excited about what's ahead", style: "visionary" },
      { text: "Check-ins matter most — the real depth happens in 1:1s, not group settings", style: "coach" },
    ],
  },
  {
    id: 10,
    scenario: "What do you most want people to say about your leadership five years from now?",
    options: [
      { text: "\"They always knew where we were going — and made us believe it too.\"", style: "visionary" },
      { text: "\"They held an incredibly high standard. Working for them made us better.\"", style: "pacesetter" },
      { text: "\"Every voice was heard. We made decisions together and owned them.\"", style: "democrat" },
      { text: "\"They genuinely cared about us as people, not just as performers.\"", style: "affiliate" },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getResult(answers: StyleKey[]): Style {
  const counts: Record<StyleKey, number> = {
    coach: 0, commander: 0, democrat: 0, visionary: 0, pacesetter: 0, affiliate: 0,
  };
  for (const a of answers) counts[a]++;
  const top = (Object.entries(counts) as [StyleKey, number][]).sort((a, b) => b[1] - a[1])[0][0];
  return STYLES[top];
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<StyleKey[]>([]);
  const [selected, setSelected] = useState<StyleKey | null>(null);
  const [result, setResult] = useState<Style | null>(null);
  const [copied, setCopied] = useState(false);

  function handleOption(style: StyleKey) {
    setSelected(style);
  }

  function handleNext() {
    if (!selected) return;
    const newAnswers = [...answers, selected];
    if (current < QUESTIONS.length - 1) {
      setAnswers(newAnswers);
      setSelected(null);
      setCurrent(current + 1);
    } else {
      const style = getResult(newAnswers);
      setResult(style);
      try {
        localStorage.setItem("metisfy_quiz_result", style.key);
        localStorage.setItem("metisfy_quiz_completed", "true");
        // badges
        const prev = JSON.parse(localStorage.getItem("metisfy_badges") ?? "{}");
        prev.quiz_completed = true;
        localStorage.setItem("metisfy_badges", JSON.stringify(prev));
      } catch {}
    }
  }

  function handleShare() {
    const text = `I just discovered I'm ${result?.name} — find your leadership style at metisfy.com/quiz`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const q = QUESTIONS[current];
  const progress = ((current) / QUESTIONS.length) * 100;

  if (result) {
    return (
      <>
        <Navbar />
        <main className="flex-1 bg-gray-50">
          <div className="max-w-2xl mx-auto px-6 py-12 lg:py-16">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Result header */}
              <div
                className="px-8 py-10 text-center"
                style={{ background: `linear-gradient(135deg, ${result.color}15, ${result.color}25)`, borderBottom: `1px solid ${result.border}` }}
              >
                <div className="text-5xl mb-4">{result.emoji}</div>
                <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: result.color }}>
                  Your leadership style
                </p>
                <h1
                  className="text-3xl font-bold text-gray-900 mb-3"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {result.name}
                </h1>
                <p className="text-sm font-semibold mb-4" style={{ color: result.color }}>{result.tagline}</p>
                <p className="text-sm text-gray-600 leading-relaxed max-w-md mx-auto">{result.description}</p>
              </div>

              <div className="p-8 space-y-8">
                {/* Strengths + Blind spots */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3">Strengths</p>
                    <ul className="space-y-2">
                      {result.strengths.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span className="text-sm text-gray-700 leading-snug">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-3">Blind spots</p>
                    <ul className="space-y-2">
                      {result.blindSpots.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                            <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
                          </svg>
                          <span className="text-sm text-gray-700 leading-snug">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Famous leader */}
                <div className="rounded-xl border p-5" style={{ background: result.bg, borderColor: result.border }}>
                  <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: result.color }}>Famous leader with your style</p>
                  <p className="font-bold text-gray-900 mb-2">{result.famous}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{result.famousNote}</p>
                </div>

                {/* Watch outs */}
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">3 things to watch out for</p>
                  <div className="space-y-3">
                    {result.watchOuts.map((w, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                        <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-600 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                        <p className="text-sm text-gray-700 leading-relaxed">{w}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Share + CTA */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={handleShare}
                    className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-gray-300 transition-colors text-sm"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                    </svg>
                    {copied ? "Copied to clipboard!" : "Share my result"}
                  </button>
                  <Link
                    href="/dashboard"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#6B46C1] text-white font-semibold rounded-xl hover:bg-[#5a38a8] transition-colors text-sm"
                  >
                    View on dashboard
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>

                <button
                  onClick={() => { setCurrent(0); setAnswers([]); setSelected(null); setResult(null); }}
                  className="w-full text-xs text-gray-400 hover:text-gray-600 transition-colors"
                >
                  Retake the quiz
                </button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        <div className="max-w-2xl mx-auto px-6 py-12 lg:py-16">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-[#F5F3FF] text-[#6B46C1] px-3.5 py-1.5 rounded-full text-xs font-bold border border-[#EDE9FE] mb-4 uppercase tracking-wider">
              Leadership Style Quiz
            </div>
            <h1
              className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              What kind of leader are you?
            </h1>
            <p className="text-sm text-gray-500">10 scenarios · 3 minutes · Backed by Goleman&apos;s leadership research</p>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span>Question {current + 1} of {QUESTIONS.length}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#6B46C1] rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
            <p className="text-base sm:text-lg font-semibold text-gray-900 leading-relaxed mb-6">
              {q.scenario}
            </p>
            <div className="space-y-3">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleOption(opt.style)}
                  className={`w-full text-left px-5 py-4 rounded-xl border-2 text-sm leading-relaxed transition-all ${
                    selected === opt.style
                      ? "border-[#6B46C1] bg-[#F5F3FF] text-gray-900 font-medium"
                      : "border-gray-100 bg-gray-50 text-gray-700 hover:border-gray-200 hover:bg-white"
                  }`}
                >
                  <span className="font-bold text-gray-400 mr-2">{String.fromCharCode(65 + i)}.</span>
                  {opt.text}
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={!selected}
              className="mt-6 w-full py-3.5 bg-[#6B46C1] text-white font-bold rounded-xl hover:bg-[#5a38a8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm flex items-center justify-center gap-2"
            >
              {current < QUESTIONS.length - 1 ? "Next question" : "See my result"}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
