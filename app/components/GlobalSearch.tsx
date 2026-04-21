"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

type Result = {
  source: "knowledge" | "skill" | "value";
  title: string;
  category: string;
  description: string;
  score: number;
};

const SOURCE_LABELS: Record<string, string> = {
  knowledge: "Knowledge Base",
  skill: "Leadership Skill",
  value: "Leadership Value",
};

const SOURCE_COLORS: Record<string, string> = {
  knowledge: "#6B46C1",
  skill: "#059669",
  value: "#D97706",
};

const QUICK_LINKS = [
  { label: "Development Hub", href: "/development-hub" },
  { label: "Leadership Quiz", href: "/quiz" },
  { label: "Situation Simulator", href: "/simulator" },
  { label: "Glossary", href: "/glossary" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Pricing", href: "/pricing" },
];

function resultHref(r: Result): string {
  if (r.source === "knowledge") return `/insights?q=${encodeURIComponent(r.title)}`;
  if (r.source === "skill") return `/development-hub`;
  return `/development-hub`;
}

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Open on Cmd/Ctrl+K
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      try {
        const saved = JSON.parse(localStorage.getItem("metisfy_recent_searches") ?? "[]");
        setRecent(saved);
      } catch {}
    } else {
      setQuery("");
      setResults([]);
    }
  }, [open]);

  const search = useCallback(async (q: string) => {
    if (!q.trim()) { setResults([]); return; }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=8`);
      const data = await res.json();
      setResults(Array.isArray(data) ? data : []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => search(query), 250);
    return () => clearTimeout(timer);
  }, [query, search]);

  function handleSelect(href: string, label: string) {
    setOpen(false);
    router.push(href);
    try {
      const prev = JSON.parse(localStorage.getItem("metisfy_recent_searches") ?? "[]") as string[];
      const updated = [label, ...prev.filter((s) => s !== label)].slice(0, 5);
      localStorage.setItem("metisfy_recent_searches", JSON.stringify(updated));
    } catch {}
  }

  if (!open) return null;

  // Group results
  const grouped = results.reduce<Record<string, Result[]>>((acc, r) => {
    const g = r.source;
    if (!acc[g]) acc[g] = [];
    acc[g].push(r);
    return acc;
  }, {});

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-start justify-center pt-[10vh] px-4"
      style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-step-in">
        {/* Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search leadership knowledge, skills, values…"
            className="flex-1 text-sm text-gray-800 placeholder-gray-300 outline-none bg-transparent"
          />
          <div className="flex items-center gap-2">
            {loading && (
              <svg className="animate-spin text-gray-300" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
            )}
            <kbd className="text-[10px] text-gray-300 border border-gray-200 rounded px-1.5 py-0.5 font-mono">ESC</kbd>
          </div>
        </div>

        {/* Body */}
        <div className="max-h-[60vh] overflow-y-auto">
          {!query && (
            <div className="p-5">
              {recent.length > 0 && (
                <div className="mb-5">
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Recent searches</p>
                  <div className="flex flex-wrap gap-2">
                    {recent.map((r) => (
                      <button
                        key={r}
                        onClick={() => setQuery(r)}
                        className="px-3 py-1.5 rounded-full border border-gray-200 text-xs text-gray-600 hover:border-[#6B46C1] hover:text-[#6B46C1] transition-all"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Quick links</p>
              <div className="grid grid-cols-2 gap-1.5">
                {QUICK_LINKS.map((l) => (
                  <button
                    key={l.href}
                    onClick={() => handleSelect(l.href, l.label)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-gray-50 text-left transition-colors"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                    <span className="text-sm text-gray-700 font-medium">{l.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {query && results.length === 0 && !loading && (
            <div className="py-10 text-center">
              <p className="text-sm text-gray-400">No results for &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-gray-300 mt-1">Try different keywords</p>
            </div>
          )}

          {query && Object.keys(grouped).length > 0 && (
            <div className="p-3">
              {(Object.keys(grouped) as Result["source"][]).map((source) => (
                <div key={source} className="mb-4">
                  <p
                    className="text-[10px] font-bold uppercase tracking-wider px-3 mb-1.5"
                    style={{ color: SOURCE_COLORS[source] }}
                  >
                    {SOURCE_LABELS[source]}
                  </p>
                  {grouped[source].map((r) => (
                    <button
                      key={r.title}
                      onClick={() => handleSelect(resultHref(r), r.title)}
                      className="w-full flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-gray-50 text-left transition-colors group"
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                        style={{ background: SOURCE_COLORS[source] }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 leading-snug group-hover:text-[#6B46C1] transition-colors">{r.title}</p>
                        {r.description && (
                          <p className="text-xs text-gray-400 mt-0.5 line-clamp-1 leading-relaxed">{r.description}</p>
                        )}
                      </div>
                      {r.category && (
                        <span className="text-[10px] font-medium text-gray-300 shrink-0 mt-0.5">{r.category}</span>
                      )}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-gray-50 flex items-center gap-4 text-[10px] text-gray-300">
          <span><kbd className="font-mono border border-gray-200 rounded px-1">↵</kbd> to select</span>
          <span><kbd className="font-mono border border-gray-200 rounded px-1">↑↓</kbd> to navigate</span>
          <span><kbd className="font-mono border border-gray-200 rounded px-1">ESC</kbd> to close</span>
          <span className="ml-auto">
            <kbd className="font-mono border border-gray-200 rounded px-1">⌘K</kbd> to open anywhere
          </span>
        </div>
      </div>
    </div>
  );
}
