"use client";

import { useState, useEffect, useRef } from "react";
import { useChatContext } from "./ChatContext";

type SearchResult = {
  source: "knowledge" | "skill" | "value";
  title: string;
  category: string;
  description: string;
  actionableAdvice: string;
  score: number;
};

const SUGGESTIONS = [
  "How do I give difficult feedback without damaging trust?",
  "What does psychological safety actually look like in practice?",
  "How do I lead through organizational change?",
  "How can I improve my executive presence?",
];

export default function KnowledgeSearch() {
  const { open: openChat } = useChatContext();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
        const data: SearchResult[] = await res.json();
        setResults(data);
      } finally {
        setLoading(false);
      }
    }, 300);
  }, [query]);

  function handleSuggestion(text: string) {
    setQuery(text);
    setDropdownOpen(false);
  }

  function handleAsk() {
    openChat();
  }

  const showSuggestions = dropdownOpen && !query.trim();
  const showResults = dropdownOpen && query.trim().length > 0;

  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="flex items-center bg-white border-2 border-gray-200 rounded-xl shadow-sm focus-within:border-brand transition-colors">
        <svg
          className="ml-4 shrink-0 text-gray-400"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setDropdownOpen(true)}
          onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
          onKeyDown={(e) => { if (e.key === "Enter") handleAsk(); }}
          placeholder="Ask a leadership question…"
          className="flex-1 px-4 py-4 text-gray-800 placeholder-gray-400 bg-transparent outline-none text-base"
        />
        <button
          type="button"
          onClick={handleAsk}
          className="mr-2 px-5 py-2.5 bg-brand text-white rounded-lg text-sm font-semibold hover:bg-brand-dark transition-colors"
        >
          Ask
        </button>
      </div>

      {/* Dropdown */}
      {(showSuggestions || showResults) && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-100 rounded-xl shadow-xl z-10 overflow-hidden">

          {/* Suggestions (no query) */}
          {showSuggestions && (
            <>
              <p className="px-4 pt-3 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Popular questions
              </p>
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onMouseDown={() => handleSuggestion(s)}
                  className="w-full flex items-start gap-3 px-4 py-3 hover:bg-brand-50 text-left transition-colors group"
                >
                  <span className="mt-0.5 shrink-0 w-2 h-2 rounded-full bg-brand-200 group-hover:bg-brand transition-colors" />
                  <span className="text-sm text-gray-800 group-hover:text-brand-dark font-medium">
                    {s}
                  </span>
                </button>
              ))}
            </>
          )}

          {/* Live results */}
          {showResults && (
            <>
              <p className="px-4 pt-3 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {loading ? "Searching…" : results.length > 0 ? `${results.length} results` : "No matches found"}
              </p>
              {results.map((r, i) => (
                <button
                  key={i}
                  type="button"
                  onMouseDown={() => {
                    setQuery(r.title);
                    setDropdownOpen(false);
                  }}
                  className="w-full flex items-start gap-3 px-4 py-3 hover:bg-brand-50 text-left transition-colors group"
                >
                  <span className="mt-1 shrink-0">
                    <span className={`inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                      r.source === "knowledge" ? "bg-purple-100 text-purple-700" :
                      r.source === "skill"     ? "bg-blue-100 text-blue-700" :
                                                 "bg-green-100 text-green-700"
                    }`}>
                      {r.source === "knowledge" ? "Insight" : r.source === "skill" ? "Skill" : "Value"}
                    </span>
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm text-gray-800 group-hover:text-brand-dark font-medium truncate">
                      {r.title}
                    </span>
                    <span className="block text-xs text-gray-400 mt-0.5">
                      {r.category}
                    </span>
                    {r.description && (
                      <span className="block text-xs text-gray-500 mt-1 line-clamp-2">
                        {r.description}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
