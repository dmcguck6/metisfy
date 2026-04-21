"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookmarkButton from "../components/BookmarkButton";
import { FinalCTASection } from "../components/MidPageCTA";

function isPaidTier(tier?: string): boolean {
  return tier === "pro" || tier === "professional" || tier === "enterprise";
}

type Entry = {
  title: string;
  category: string;
  description: string;
  advice: string;
  why: string;
};

function InsightCard({ entry }: { entry: Entry }) {
  const [open, setOpen] = useState(false);

  function parseAdvice(raw: string): string[] {
    if (!raw) return [];
    const numbered = raw.split(/\d+\.\s+/).filter((s) => s.trim());
    if (numbered.length > 1) return numbered.map((s) => s.trim()).slice(0, 4);
    const lines = raw.split(/\n+/).filter((s) => s.trim());
    return lines.length > 1 ? lines.slice(0, 4) : [raw.trim()];
  }

  return (
    <div
      className={`bg-white rounded-xl border transition-all duration-200 flex flex-col ${
        open ? "border-[#6B46C1] shadow-sm" : "border-gray-100 hover:border-gray-200 hover:shadow-sm"
      }`}
    >
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-3">
          <span className="text-[11px] font-bold text-[#6B46C1] bg-[#F5F3FF] px-2.5 py-1 rounded-full border border-[#EDE9FE] shrink-0">
            {entry.category}
          </span>
          <BookmarkButton item={{ id: `insight-${entry.title}`, title: entry.title, category: entry.category, description: entry.description, advice: entry.advice, source: "knowledge" }} />
        </div>
        <h3
          className="text-base font-bold text-gray-900 leading-snug"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          {entry.title}
        </h3>
        {entry.why && (
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{entry.why}</p>
        )}
      </div>

      <div className="px-6 pb-6">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-1.5 text-sm font-semibold text-[#6B46C1] hover:gap-3 transition-all"
        >
          {open ? "Collapse" : "Read insight"}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className={`transition-transform ${open ? "rotate-180" : ""}`}>
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="px-6 pb-6 border-t border-gray-100 pt-5 space-y-4">
          {entry.description && (
            <p className="text-sm text-gray-700 leading-relaxed">{entry.description}</p>
          )}
          {entry.advice && (
            <div>
              <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-wider mb-3">
                Put it into practice
              </p>
              <ol className="space-y-2">
                {parseAdvice(entry.advice).map((step, i) => (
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
}

function UpgradePrompt() {
  return (
    <section className="bg-gray-50 py-20 lg:py-28 min-h-[60vh] flex items-center">
      <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
        <div className="w-16 h-16 bg-[#F5F3FF] rounded-full flex items-center justify-center mx-auto mb-6">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <h2
          className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Unlock Leadership Insights
        </h2>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Access our full library of 1,000+ leadership insights, curated from 30+ years of experience. Upgrade to a paid plan to start learning.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center gap-2 bg-[#6B46C1] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#553C9A] transition-colors"
          >
            View Plans
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            href="/join"
            className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-lg font-semibold border border-gray-200 hover:border-gray-300 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function InsightsPage() {
  const { data: session, status } = useSession();
  const [categories, setCategories] = useState<string[]>([]);
  const [selected, setSelected] = useState<string>("__feed__");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  const hasPaidAccess = isPaidTier(session?.user?.tier);
  const isAuthLoading = status === "loading";

  useEffect(() => {
    // Only fetch data if user has paid access
    if (!hasPaidAccess) {
      setLoading(false);
      return;
    }

    Promise.all([
      fetch("/api/hub-data?type=categories").then((r) => r.json()),
      fetch("/api/hub-data?type=kb-feed").then((r) => r.json()),
    ]).then(([cats, feed]) => {
      setCategories(cats as string[]);
      setEntries(feed as Entry[]);
      setLoading(false);
    });
  }, [hasPaidAccess]);

  async function selectCategory(cat: string) {
    setSelected(cat);
    setLoading(true);
    if (cat === "__feed__") {
      const data = await fetch("/api/hub-data?type=kb-feed").then((r) => r.json());
      setEntries(data as Entry[]);
    } else {
      const data = await fetch(
        `/api/hub-data?type=kb-by-category&cat=${encodeURIComponent(cat)}&limit=20`
      ).then((r) => r.json());
      setEntries(data as Entry[]);
    }
    setLoading(false);
  }

  // Show loading state while checking auth
  if (isAuthLoading) {
    return (
      <>
        <Navbar />
        <main className="flex-1">
          <section className="bg-gray-50 py-20 min-h-[60vh] flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-[#6B46C1] border-t-transparent rounded-full animate-spin" />
          </section>
        </main>
        <Footer />
      </>
    );
  }

  // Show upgrade prompt for non-paid users
  if (!hasPaidAccess) {
    return (
      <>
        <Navbar />
        <main className="flex-1">
          <UpgradePrompt />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white py-16 lg:py-20 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-[#F5F3FF] text-[#6B46C1] px-3.5 py-1.5 rounded-full text-sm font-medium border border-[#EDE9FE] mb-5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                1,000+ insights
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                Leadership Insights
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Browse the full Metisfy knowledge base — curated from 30+ years of leadership experience. Filter by category, expand any card to read the full insight and actionable advice.
              </p>
            </div>
          </div>
        </section>

        {/* Filter + Grid */}
        <section className="bg-gray-50 py-12 lg:py-16 min-h-[60vh]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Category filters */}
            <div className="flex flex-wrap gap-2 mb-10">
              <button
                onClick={() => selectCategory("__feed__")}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                  selected === "__feed__"
                    ? "bg-[#6B46C1] text-white border-[#6B46C1]"
                    : "bg-white text-gray-600 border-gray-200 hover:border-[#6B46C1] hover:text-[#6B46C1]"
                }`}
              >
                Featured
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => selectCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                    selected === cat
                      ? "bg-[#6B46C1] text-white border-[#6B46C1]"
                      : "bg-white text-gray-600 border-gray-200 hover:border-[#6B46C1] hover:text-[#6B46C1]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            {loading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="h-44 bg-gray-200 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : entries.length === 0 ? (
              <p className="text-gray-400 text-center py-16">No insights found for this category.</p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {entries.map((e) => <InsightCard key={e.title} entry={e} />)}
              </div>
            )}
          </div>
        </section>

        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
