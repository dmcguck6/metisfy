"use client";

import { useEffect, useState, useMemo } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type Term = {
  title: string;
  category: string;
  description: string;
  actionableAdvice: string;
  example: string;
  whyItMatters: string;
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function GlossaryPage() {
  const [terms, setTerms] = useState<Term[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("");
  const [activeLetter, setActiveLetter] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/glossary")
      .then((r) => r.json())
      .then(({ terms, categories }) => {
        setTerms(terms);
        setCategories(categories);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    return terms.filter((t) => {
      if (activeCat && t.category !== activeCat) return false;
      if (activeLetter && !t.title.toUpperCase().startsWith(activeLetter)) return false;
      if (query) {
        const q = query.toLowerCase();
        return t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
      }
      return true;
    });
  }, [terms, activeCat, activeLetter, query]);

  const grouped = useMemo(() => {
    const map: Record<string, Term[]> = {};
    for (const t of filtered) {
      const letter = t.title[0]?.toUpperCase() ?? "#";
      if (!map[letter]) map[letter] = [];
      map[letter].push(t);
    }
    return map;
  }, [filtered]);

  const letters = Object.keys(grouped).sort();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50">
        {/* Hero */}
        <section className="bg-white border-b border-gray-100 py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 bg-[#F5F3FF] text-[#6B46C1] px-3.5 py-1.5 rounded-full text-xs font-bold border border-[#EDE9FE] mb-4 uppercase tracking-wider">
              Leadership Glossary
            </div>
            <h1
              className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Every term you need to lead with confidence
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xl mx-auto mb-8">
              Searchable A–Z of leadership frameworks, concepts and skills — drawn from our full knowledge base. Plain English. Practical context.
            </p>
            {/* Search */}
            <div className="relative max-w-lg mx-auto">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActiveLetter(""); }}
                placeholder="Search terms, frameworks, concepts…"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-[#6B46C1] focus:ring-2 focus:ring-[#6B46C1]/10 bg-white shadow-sm"
              />
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-6 py-10 lg:py-14">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setActiveCat("")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${!activeCat ? "bg-[#6B46C1] text-white border-[#6B46C1]" : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"}`}
            >
              All categories
            </button>
            {categories.slice(0, 12).map((c) => (
              <button
                key={c}
                onClick={() => { setActiveCat(c === activeCat ? "" : c); setActiveLetter(""); }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${activeCat === c ? "bg-[#6B46C1] text-white border-[#6B46C1]" : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"}`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* A-Z nav */}
          <div className="flex flex-wrap gap-1 mb-8">
            {ALPHABET.map((l) => {
              const has = !!grouped[l];
              return (
                <button
                  key={l}
                  disabled={!has && !activeLetter}
                  onClick={() => setActiveLetter(activeLetter === l ? "" : l)}
                  className={`w-7 h-7 text-xs font-bold rounded-lg transition-all ${
                    activeLetter === l
                      ? "bg-[#6B46C1] text-white"
                      : has
                      ? "bg-white text-gray-700 border border-gray-200 hover:border-[#6B46C1] hover:text-[#6B46C1]"
                      : "text-gray-200 cursor-default"
                  }`}
                >
                  {l}
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-20 bg-white rounded-2xl border border-gray-100 animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 text-sm">No terms match your search.</p>
              <button onClick={() => { setQuery(""); setActiveCat(""); setActiveLetter(""); }} className="mt-3 text-sm font-semibold text-[#6B46C1] hover:underline">Clear filters</button>
            </div>
          ) : (
            <div className="space-y-8">
              {letters.map((letter) => (
                <div key={letter}>
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-base font-bold text-[#6B46C1]"
                      style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)" }}
                    >
                      {letter}
                    </div>
                    <div className="h-px flex-1 bg-gray-100" />
                    <span className="text-xs text-gray-400">{grouped[letter].length} term{grouped[letter].length !== 1 ? "s" : ""}</span>
                  </div>

                  <div className="space-y-2">
                    {grouped[letter].map((term) => {
                      const isOpen = expanded === term.title;
                      return (
                        <div
                          key={term.title}
                          className={`bg-white rounded-2xl border transition-all shadow-sm ${isOpen ? "border-[#6B46C1]/30" : "border-gray-100"}`}
                        >
                          <button
                            className="w-full flex items-start justify-between gap-4 px-6 py-4 text-left"
                            onClick={() => setExpanded(isOpen ? null : term.title)}
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 flex-wrap mb-1">
                                <span className="font-bold text-gray-900 text-sm">{term.title}</span>
                                {term.category && (
                                  <span className="text-[10px] font-semibold bg-[#F5F3FF] text-[#6B46C1] px-2 py-0.5 rounded-full border border-[#EDE9FE]">
                                    {term.category}
                                  </span>
                                )}
                              </div>
                              <p className={`text-xs text-gray-500 leading-relaxed ${isOpen ? "" : "line-clamp-2"}`}>
                                {term.description}
                              </p>
                            </div>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                              className={`shrink-0 text-gray-300 transition-transform mt-1 ${isOpen ? "rotate-180" : ""}`}>
                              <path d="M6 9l6 6 6-6" />
                            </svg>
                          </button>

                          {isOpen && (
                            <div className="px-6 pb-5 space-y-4 border-t border-gray-50 pt-4">
                              {term.whyItMatters && (
                                <div>
                                  <p className="text-[11px] font-bold text-[#6B46C1] uppercase tracking-wider mb-1">Why it matters</p>
                                  <p className="text-sm text-gray-700 leading-relaxed">{term.whyItMatters}</p>
                                </div>
                              )}
                              {term.actionableAdvice && (
                                <div>
                                  <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider mb-1">How to use it</p>
                                  <p className="text-sm text-gray-700 leading-relaxed">{term.actionableAdvice}</p>
                                </div>
                              )}
                              {term.example && (
                                <div className="bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                                  <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">In context</p>
                                  <p className="text-sm text-gray-600 leading-relaxed italic">{term.example}</p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
