"use client";

import { useState, useRef, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type Source = {
  database: string;
  entry: string;
  professor: string;
  institution: string;
};

type Response = {
  question: string;
  reply: string;
  sources: Source[];
  databases: { knowledge: boolean; skill: boolean; value: boolean };
  matchCount: number;
};

const QUICK_TOPICS = [
  { label: "Difficult conversation", query: "I have a difficult conversation to have with a team member" },
  { label: "Team alignment", query: "My team seems misaligned and we're not moving in the same direction" },
  { label: "Giving feedback", query: "How do I give constructive feedback without demotivating someone" },
  { label: "Delegation", query: "How do I delegate effectively without losing control of quality" },
  { label: "New to leadership", query: "I just got promoted to manager and don't know where to start" },
  { label: "Team conflict", query: "Two team members are clashing and it's affecting the whole team" },
];

function parseResponse(text: string): {
  challenge?: string;
  pros?: string[];
  watchOut?: string[];
  advice?: string;
  example?: string;
  doToday?: string;
} {
  const sections: Record<string, string> = {};
  let currentSection = "";
  let currentContent: string[] = [];

  const lines = text.split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.match(/^\*?\*?YOUR CHALLENGE\*?\*?$/i)) {
      if (currentSection) sections[currentSection] = currentContent.join("\n").trim();
      currentSection = "challenge";
      currentContent = [];
    } else if (trimmed.match(/^✅|^\*?\*?✅?\s*PROS\*?\*?$/i)) {
      if (currentSection) sections[currentSection] = currentContent.join("\n").trim();
      currentSection = "pros";
      currentContent = [];
    } else if (trimmed.match(/^⚠️|^\*?\*?⚠️?\s*WATCH OUT FOR\*?\*?$/i)) {
      if (currentSection) sections[currentSection] = currentContent.join("\n").trim();
      currentSection = "watchOut";
      currentContent = [];
    } else if (trimmed.match(/^💡|^\*?\*?💡?\s*THE ADVICE\*?\*?$/i)) {
      if (currentSection) sections[currentSection] = currentContent.join("\n").trim();
      currentSection = "advice";
      currentContent = [];
    } else if (trimmed.match(/^📖|^\*?\*?📖?\s*EXAMPLE\*?\*?$/i)) {
      if (currentSection) sections[currentSection] = currentContent.join("\n").trim();
      currentSection = "example";
      currentContent = [];
    } else if (trimmed.match(/^⚡|^\*?\*?⚡?\s*DO THIS TODAY\*?\*?$/i)) {
      if (currentSection) sections[currentSection] = currentContent.join("\n").trim();
      currentSection = "doToday";
      currentContent = [];
    } else if (trimmed && currentSection) {
      currentContent.push(trimmed);
    }
  }
  if (currentSection) sections[currentSection] = currentContent.join("\n").trim();

  const parseBullets = (text: string): string[] => {
    return text.split("\n").map(line => line.replace(/^[-•*]\s*/, "").trim()).filter(line => line.length > 0);
  };

  return {
    challenge: sections.challenge,
    pros: sections.pros ? parseBullets(sections.pros) : undefined,
    watchOut: sections.watchOut ? parseBullets(sections.watchOut) : undefined,
    advice: sections.advice,
    example: sections.example,
    doToday: sections.doToday,
  };
}

function DatabaseIndicator({ name, searched }: { name: string; searched: boolean }) {
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium ${
      searched ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-400"
    }`}>
      {searched ? (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ) : (
        <span className="w-3 h-3 rounded-full border border-gray-300" />
      )}
      {name}
    </div>
  );
}

function StructuredResponse({ response, isPaidUser }: { response: Response; isPaidUser: boolean }) {
  const parsed = parseResponse(response.reply);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      {/* Database indicators */}
      <div className="px-8 py-4 bg-gray-50 border-b border-gray-100 flex flex-wrap items-center gap-3">
        <span className="text-xs text-gray-400 mr-2">Searched:</span>
        <DatabaseIndicator name="Knowledge Base" searched={response.databases.knowledge} />
        <DatabaseIndicator name="Skills Library" searched={response.databases.skill} />
        <DatabaseIndicator name="Values Index" searched={response.databases.value} />
        {response.matchCount > 0 && (
          <span className="ml-auto text-xs text-gray-400">
            {response.matchCount} research {response.matchCount === 1 ? "match" : "matches"}
          </span>
        )}
      </div>

      {/* Response content */}
      <div className="p-8 space-y-6">
        {parsed.challenge && (
          <div className="pb-6 border-b border-gray-100">
            <h3 className="text-xs uppercase tracking-wider font-medium text-gray-400 mb-3">Your Challenge</h3>
            <p className="text-gray-700 leading-relaxed">{parsed.challenge}</p>
          </div>
        )}

        {parsed.pros && parsed.pros.length > 0 && (
          <div className="pb-6 border-b border-gray-100">
            <h3 className="text-xs uppercase tracking-wider font-medium text-gray-900 mb-4">Pros</h3>
            <ul className="space-y-3">
              {parsed.pros.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-700">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2" className="shrink-0 mt-1">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {parsed.watchOut && parsed.watchOut.length > 0 && (
          <div className="pb-6 border-b border-gray-100">
            <h3 className="text-xs uppercase tracking-wider font-medium text-gray-900 mb-4">Watch Out For</h3>
            <ul className="space-y-3">
              {parsed.watchOut.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-700">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2" className="shrink-0 mt-1">
                    <path d="M12 9v4M12 17h.01" />
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {parsed.advice && (
          <div className="pb-6 border-b border-gray-100">
            <h3 className="text-xs uppercase tracking-wider font-medium text-gray-900 mb-4">The Advice</h3>
            <p className="text-gray-700 leading-relaxed">{parsed.advice}</p>
          </div>
        )}

        {parsed.example && (
          <div className="pb-6 border-b border-gray-100">
            <h3 className="text-xs uppercase tracking-wider font-medium text-gray-900 mb-4">Example</h3>
            <p className="text-gray-600 leading-relaxed italic">{parsed.example}</p>
          </div>
        )}

        {parsed.doToday && (
          <div className="pb-6 border-b border-gray-100">
            <h3 className="text-xs uppercase tracking-wider font-medium text-gray-900 mb-4">Do This Today</h3>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-800 font-medium">{parsed.doToday}</p>
            </div>
          </div>
        )}

        {/* Sources - only show for paid users */}
        {isPaidUser && response.sources.length > 0 && (
          <div className="pt-2">
            <h3 className="text-xs uppercase tracking-wider font-medium text-gray-400 mb-4 flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              Sources
            </h3>
            <ul className="space-y-2">
              {response.sources.map((source, i) => (
                <li key={i} className="text-sm text-gray-500">
                  <span className="font-medium text-gray-600">{source.database}</span>
                  {" — "}
                  <span className="italic">"{source.entry}"</span>
                  {" "}
                  <span className="text-gray-400">({source.professor}, {source.institution})</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Upgrade prompt for free users */}
        {!isPaidUser && response.matchCount > 0 && (
          <div className="pt-2">
            <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700">
                  {response.matchCount} research sources found
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Upgrade to Pro to see detailed source citations
                </p>
              </div>
              <Link
                href="/join"
                className="shrink-0 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors"
              >
                Upgrade
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-400">
          Sourced from Metisfy's proprietary research base — not the internet.
        </p>
      </div>
    </div>
  );
}

// Authentication gate component
function AuthGate({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gray-900 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Require authentication
  if (!session) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <main className="pt-32 pb-20">
          <div className="max-w-lg mx-auto px-6 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-8">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="1.5">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>

            <h1 className="text-3xl font-semibold text-gray-900 tracking-tight mb-4">
              Sign in to continue
            </h1>

            <p className="text-gray-500 mb-10 leading-relaxed">
              Create a free account to access research-backed leadership advice from 100+ professors.
            </p>

            <div className="space-y-4">
              <Link
                href="/join"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors"
              >
                Start Free Trial
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>

              <p className="text-sm text-gray-400">
                Already have an account?{" "}
                <Link href="/join" className="text-gray-900 hover:text-gray-600 font-medium">
                  Sign in
                </Link>
              </p>
            </div>

            {/* Trust indicators */}
            <div className="mt-16 pt-10 border-t border-gray-100">
              <div className="flex items-center justify-center gap-8 text-gray-400">
                <div className="flex items-center gap-2 text-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Cited sources
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  24/7 access
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  100+ professors
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return <>{children}</>;
}

function AskMetisfyContent() {
  const { data: session } = useSession();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<Response | null>(null);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // TODO: Check actual subscription status from database
  const isPaidUser = false;

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "80px";
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px";
    }
  }, [query]);

  async function handleSubmit(customQuery?: string) {
    const q = (customQuery ?? query).trim();
    if (!q || loading) return;

    setLoading(true);
    setResponse(null);
    setError(null);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q, history: [] }),
      });

      const data = await res.json();

      // Handle rate limiting
      if (res.status === 429) {
        setError(data.error || "Rate limit exceeded. Please try again later.");
        return;
      }

      // Handle auth errors
      if (res.status === 401) {
        setError("Please sign in to continue.");
        return;
      }

      setResponse({
        question: q,
        reply: data.reply ?? "Something went wrong.",
        sources: data.sources ?? [],
        databases: data.databases ?? { knowledge: false, skill: false, value: false },
        matchCount: data.matchCount ?? 0,
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleQuickTopic(topic: typeof QUICK_TOPICS[0]) {
    setQuery(topic.query);
    handleSubmit(topic.query);
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-32 pb-20">
        {/* Header */}
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-gray-50 text-gray-600 px-4 py-2 rounded-full text-sm mb-10 border border-gray-100">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Every answer cites its sources
          </div>

          <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 tracking-tight">
            Ask Metisfy
          </h1>

          <p className="text-xl text-gray-500 mt-6 max-w-xl mx-auto">
            Research-backed advice for your specific leadership challenge.
          </p>

          {/* User indicator */}
          {session?.user?.email && (
            <p className="text-sm text-gray-400 mt-4">
              Signed in as {session.user.email}
            </p>
          )}

          {/* Input area */}
          <div className="mt-12 max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border-2 border-gray-200 focus-within:border-gray-900 transition-colors">
              <textarea
                ref={textareaRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder="Describe your leadership challenge..."
                className="w-full px-6 py-5 text-gray-900 placeholder-gray-400 bg-transparent resize-none focus:outline-none"
                style={{ minHeight: "80px" }}
              />
              <div className="flex items-center justify-between px-6 pb-4">
                <p className="text-xs text-gray-400 hidden sm:block">
                  Searches 3 research databases · 100+ professors
                </p>
                <button
                  onClick={() => handleSubmit()}
                  disabled={!query.trim() || loading}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-full transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Searching...
                    </>
                  ) : (
                    <>
                      Ask
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Error display */}
          {error && (
            <div className="mt-6 max-w-2xl mx-auto">
              <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            </div>
          )}

          {/* Quick topics */}
          {!response && !loading && !error && (
            <div className="mt-8 max-w-2xl mx-auto">
              <div className="flex flex-wrap justify-center gap-2">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic.label}
                    onClick={() => handleQuickTopic(topic)}
                    className="px-4 py-2 bg-gray-50 text-gray-600 text-sm font-medium rounded-full border border-gray-100 hover:border-gray-200 hover:bg-gray-100 transition-all"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Response area */}
        <div className="max-w-4xl mx-auto px-6 mt-12">
          {loading && (
            <div className="bg-gray-50 rounded-2xl p-12 text-center">
              <div className="inline-flex items-center gap-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-gray-900 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 rounded-full bg-gray-900 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 rounded-full bg-gray-900 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
                <span className="text-sm text-gray-500">Searching research databases...</span>
              </div>
            </div>
          )}

          {response && <StructuredResponse response={response} isPaidUser={isPaidUser} />}

          {response && (
            <div className="mt-8 text-center">
              <button
                onClick={() => {
                  setResponse(null);
                  setQuery("");
                  setError(null);
                  textareaRef.current?.focus();
                }}
                className="text-sm text-gray-600 font-medium hover:text-gray-900 transition-colors"
              >
                Ask another question
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function AskMetisfyPage() {
  return (
    <AuthGate>
      <AskMetisfyContent />
    </AuthGate>
  );
}
