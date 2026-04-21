"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookmarkButton, { BookmarkItem } from "../components/BookmarkButton";

function parseAdvice(raw: string): string[] {
  if (!raw) return [];
  const numbered = raw.split(/\d+\.\s+/).filter((s) => s.trim());
  if (numbered.length > 1) return numbered.map((s) => s.trim()).slice(0, 4);
  const lines = raw.split(/\n+/).filter((s) => s.trim());
  return lines.length > 1 ? lines.slice(0, 4) : [raw.trim()];
}

function BookmarkCard({ item, onRemove }: { item: BookmarkItem; onRemove: () => void }) {
  const [open, setOpen] = useState(false);
  const steps = parseAdvice(item.advice);

  return (
    <div className={`bg-white rounded-2xl border transition-all ${open ? "border-[#6B46C1] shadow-md" : "border-gray-100 hover:border-gray-200 hover:shadow-sm"}`}>
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className="text-[10px] font-bold text-[#6B46C1] bg-[#F5F3FF] px-2.5 py-1 rounded-full border border-[#EDE9FE] shrink-0">
            {item.category}
          </span>
          <BookmarkButton item={item} />
        </div>
        <h3 className="text-base font-bold text-gray-900 mb-2 leading-snug" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
          {item.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{item.description}</p>
      </div>
      <div className="px-5 sm:px-6 pb-5">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-1.5 text-sm font-semibold text-[#6B46C1]"
        >
          {open ? "Collapse" : "View advice"}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className={`transition-transform ${open ? "rotate-180" : ""}`}>
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        {open && steps.length > 0 && (
          <div className="mt-4 bg-[#F5F3FF] rounded-xl p-4 border border-[#EDE9FE]">
            <p className="text-[10px] font-bold text-[#6B46C1] uppercase tracking-wider mb-3">Actionable advice</p>
            <ol className="space-y-2.5">
              {steps.map((step, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="w-5 h-5 rounded-full bg-[#6B46C1] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-sm text-gray-700 leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [mounted, setMounted] = useState(false);

  function load() {
    try {
      setBookmarks(JSON.parse(localStorage.getItem("metisfy_bookmarks") ?? "[]"));
    } catch {
      setBookmarks([]);
    }
  }

  useEffect(() => {
    load();
    setMounted(true);
    window.addEventListener("metisfy_bookmarks_changed", load);
    return () => window.removeEventListener("metisfy_bookmarks_changed", load);
  }, []);

  const grouped = bookmarks.reduce<Record<string, BookmarkItem[]>>((acc, b) => {
    const cat = b.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(b);
    return acc;
  }, {});

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 min-h-screen">
        <section className="bg-white border-b border-gray-100 py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-[11px] font-bold text-[#6B46C1] uppercase tracking-[0.22em] mb-2">Saved</p>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
                  Your Bookmarks
                </h1>
                <p className="mt-2 text-gray-500 text-sm">
                  {mounted ? `${bookmarks.length} saved insight${bookmarks.length !== 1 ? "s" : ""}` : "Loading…"}
                </p>
              </div>
              <Link href="/search" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:border-[#6B46C1] hover:text-[#6B46C1] transition-colors bg-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                Find more insights
              </Link>
            </div>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-6 py-10">
          {!mounted ? null : bookmarks.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center mb-5">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">No bookmarks yet</h3>
              <p className="text-sm text-gray-500 mb-6">Click the bookmark icon on any insight, search result, or knowledge base entry to save it here.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/search" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#6B46C1] text-white font-semibold rounded-xl text-sm hover:bg-[#553C9A] transition-colors">
                  Search the knowledge base
                </Link>
                <Link href="/insights" className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 text-gray-700 font-semibold rounded-xl text-sm hover:border-[#6B46C1] hover:text-[#6B46C1] transition-colors bg-white">
                  Browse insights
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-10">
              {Object.entries(grouped).map(([cat, items]) => (
                <div key={cat}>
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="text-sm font-bold text-gray-900">{cat}</h2>
                    <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{items.length}</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {items.map((item) => (
                      <BookmarkCard key={item.id} item={item} onRemove={load} />
                    ))}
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
