"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FinalCTASection } from "../components/MidPageCTA";

type Skill = {
  "Skill Name": string;
  Description: string;
  "Knowledge Base": string;
};

function SkillCard({ skill }: { skill: Skill }) {
  const [open, setOpen] = useState(false);
  const related = skill["Knowledge Base"]
    ? skill["Knowledge Base"].split(/[,;]/).map((s) => s.trim()).filter(Boolean)
    : [];

  return (
    <div className={`bg-white rounded-xl border transition-all ${open ? "border-[#6B46C1] shadow-sm" : "border-gray-100 hover:border-gray-200"}`}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-4 px-6 py-5 text-left"
      >
        <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-gray-900 text-sm" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
            {skill["Skill Name"]}
          </p>
          {!open && (
            <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{skill.Description}</p>
          )}
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          className={`shrink-0 text-gray-300 transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="px-6 pb-6 space-y-4">
          <div className="h-px bg-gray-100" />
          <p className="text-sm text-gray-700 leading-relaxed">{skill.Description}</p>
          {related.length > 0 && (
            <div>
              <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-wider mb-2.5">Related Insights</p>
              <ul className="space-y-1.5">
                {related.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#6B46C1] opacity-60 shrink-0" />
                    <span className="text-sm text-gray-700">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function LibraryPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/hub-data?type=skills")
      .then((r) => r.json())
      .then((data) => { setSkills(data); setLoading(false); });
  }, []);

  const filtered = skills.filter((s) =>
    query.length < 2 || s["Skill Name"].toLowerCase().includes(query.toLowerCase()) || s.Description.toLowerCase().includes(query.toLowerCase())
  );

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
                  <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                </svg>
                {skills.length} leadership skills
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                Leadership Library
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Every leadership skill in the Metisfy framework — with descriptions, context, and linked knowledge base entries.
              </p>
              <div className="relative max-w-md">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search skills..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#6B46C1] focus:ring-2 focus:ring-[#6B46C1]/10 transition-all"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Skills grid */}
        <section className="bg-gray-50 py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {loading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="h-20 bg-gray-200 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : (
              <>
                {query.length >= 2 && (
                  <p className="text-sm text-gray-400 mb-5">{filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{query}"</p>
                )}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filtered.map((s) => <SkillCard key={s["Skill Name"]} skill={s} />)}
                </div>
                {filtered.length === 0 && (
                  <p className="text-center text-gray-400 py-16">No skills matched your search.</p>
                )}
              </>
            )}
          </div>
        </section>

        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
