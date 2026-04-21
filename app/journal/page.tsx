"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookmarkButton from "../components/BookmarkButton";

type JournalEntry = {
  id: string;
  date: string;
  title: string;
  body: string;
  tags: string[];
  insight?: { title: string; category: string; description: string; advice: string } | null;
};

const TAGS = [
  "Communication", "Decision Making", "Team Management", "Conflict",
  "Delegation", "Feedback", "Motivation", "Strategy", "Self-Awareness",
  "Difficult Conversations", "Change Management", "Culture", "Performance",
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function EntryCard({ entry, onDelete }: { entry: JournalEntry; onDelete: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`bg-white rounded-2xl border transition-all ${open ? "border-[#6B46C1]" : "border-gray-100 hover:border-gray-200"}`}>
      <button className="w-full text-left p-5 sm:p-6" onClick={() => setOpen((v) => !v)}>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex flex-wrap gap-1.5">
            {entry.tags.map((t) => (
              <span key={t} className="text-[10px] font-bold text-[#6B46C1] bg-[#F5F3FF] px-2 py-0.5 rounded-full border border-[#EDE9FE]">{t}</span>
            ))}
          </div>
          <span className="text-xs text-gray-400 shrink-0">{formatDate(entry.date)}</span>
        </div>
        <h3 className="text-base font-bold text-gray-900 mb-1 leading-snug" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
          {entry.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{entry.body}</p>
      </button>

      {open && (
        <div className="px-5 sm:px-6 pb-5 border-t border-gray-100 pt-4 space-y-4">
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{entry.body}</p>

          {entry.insight && (
            <div className="bg-[#F5F3FF] rounded-xl p-4 border border-[#EDE9FE]">
              <div className="flex items-start justify-between gap-3 mb-2">
                <p className="text-[10px] font-bold text-[#6B46C1] uppercase tracking-wider">Related insight</p>
                <BookmarkButton item={{
                  id: `journal-insight-${entry.id}`,
                  title: entry.insight.title,
                  category: entry.insight.category,
                  description: entry.insight.description,
                  advice: entry.insight.advice,
                  source: "knowledge",
                }} />
              </div>
              <p className="text-sm font-semibold text-gray-900 mb-1">{entry.insight.title}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{entry.insight.description}</p>
            </div>
          )}

          <button
            onClick={(e) => { e.stopPropagation(); onDelete(entry.id); }}
            className="text-xs font-medium text-red-400 hover:text-red-600 transition-colors"
          >
            Delete entry
          </button>
        </div>
      )}
    </div>
  );
}

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [writing, setWriting] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<string>("All");
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      setEntries(JSON.parse(localStorage.getItem("metisfy_journal") ?? "[]"));
    } catch {}
  }, []);

  function saveEntries(updated: JournalEntry[]) {
    setEntries(updated);
    try { localStorage.setItem("metisfy_journal", JSON.stringify(updated)); } catch {}
  }

  function deleteEntry(id: string) {
    saveEntries(entries.filter((e) => e.id !== id));
  }

  function toggleTag(t: string) {
    setSelectedTags((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);
  }

  async function handleSave() {
    if (!title.trim() || !body.trim()) return;
    setSaving(true);

    // Search for a relevant insight from the KB
    let insight = null;
    const searchQuery = [...selectedTags, title].join(" ");
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}&limit=3`);
      const results = await res.json();
      const match = results.find((r: { source: string }) => r.source === "knowledge");
      if (match) {
        insight = { title: match.title, category: match.category, description: match.description, advice: match.actionableAdvice };
      }
    } catch {}

    const newEntry: JournalEntry = {
      id: `journal-${Date.now()}`,
      date: new Date().toISOString(),
      title: title.trim(),
      body: body.trim(),
      tags: selectedTags,
      insight,
    };

    saveEntries([newEntry, ...entries]);
    setTitle(""); setBody(""); setSelectedTags([]); setWriting(false);
    setSaving(false);
  }

  const allTags = ["All", ...Array.from(new Set(entries.flatMap((e) => e.tags)))];
  const filtered = filter === "All" ? entries : entries.filter((e) => e.tags.includes(filter));

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 min-h-screen">
        {/* Header */}
        <section className="bg-white border-b border-gray-100 py-10 lg:py-14">
          <div className="max-w-3xl mx-auto px-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-[11px] font-bold text-[#6B46C1] uppercase tracking-[0.22em] mb-2">Private · All data stays in your browser</p>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
                  Leadership Journal
                </h1>
                <p className="mt-2 text-sm text-gray-500">Log situations, decisions, and reflections. Get a relevant insight after each entry.</p>
              </div>
              {!writing && (
                <button
                  onClick={() => { setWriting(true); setTimeout(() => bodyRef.current?.focus(), 100); }}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white transition-colors"
                  style={{ background: "#6B46C1" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#553C9A")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#6B46C1")}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  New entry
                </button>
              )}
            </div>
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">
          {/* Write form */}
          {writing && (
            <div className="bg-white rounded-2xl border-2 border-[#6B46C1] shadow-lg p-6 space-y-4">
              <h2 className="font-bold text-gray-900">New journal entry</h2>

              <input
                type="text"
                placeholder="Give this entry a title…"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-900 outline-none transition-all"
                onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
              />

              <textarea
                ref={bodyRef}
                rows={6}
                placeholder="What happened? What decision did you make? What are you reflecting on?&#10;&#10;Be as specific as possible — the more detail, the better the insight Metisfy can surface."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 leading-relaxed outline-none resize-none transition-all"
                onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
              />

              {/* Tags */}
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2">Tag this entry</p>
                <div className="flex flex-wrap gap-2">
                  {TAGS.map((t) => (
                    <button
                      key={t}
                      onClick={() => toggleTag(t)}
                      className="text-xs font-medium px-3 py-1.5 rounded-full border transition-colors"
                      style={{
                        background: selectedTags.includes(t) ? "#6B46C1" : "#FFFFFF",
                        borderColor: selectedTags.includes(t) ? "#6B46C1" : "#E5E7EB",
                        color: selectedTags.includes(t) ? "#FFFFFF" : "#6B7280",
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSave}
                  disabled={saving || !title.trim() || !body.trim()}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white transition-colors disabled:opacity-50"
                  style={{ background: "#6B46C1" }}
                >
                  {saving ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Finding insight…
                    </>
                  ) : "Save entry"}
                </button>
                <button
                  onClick={() => { setWriting(false); setTitle(""); setBody(""); setSelectedTags([]); }}
                  className="px-5 py-3 rounded-xl font-semibold text-sm text-gray-600 border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Filter pills */}
          {entries.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {allTags.map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors"
                  style={{
                    background: filter === t ? "#6B46C1" : "#FFFFFF",
                    borderColor: filter === t ? "#6B46C1" : "#E5E7EB",
                    color: filter === t ? "#FFFFFF" : "#6B7280",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          )}

          {/* Entries */}
          {filtered.length === 0 && !writing && (
            <div className="text-center py-16">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
              </div>
              <p className="text-gray-500 font-medium mb-1">No entries yet</p>
              <p className="text-sm text-gray-400">Start logging your leadership moments — situations, decisions, reflections. Metisfy surfaces a relevant insight from the knowledge base after each entry.</p>
            </div>
          )}

          <div className="space-y-4">
            {filtered.map((e) => <EntryCard key={e.id} entry={e} onDelete={deleteEntry} />)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
