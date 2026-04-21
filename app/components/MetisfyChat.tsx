"use client";

import { useEffect, useRef, useState } from "react";
import { useChatContext } from "./ChatContext";
import { loadAssessmentResults } from "../lib/assessments";

const FREE_LIMIT = 5;
const PLACEHOLDERS = [
  "How do I handle an underperformer?",
  "My team lacks motivation — what do I do?",
  "I have a difficult conversation tomorrow…",
  "How do I delegate without losing control?",
  "My top performer just handed in their notice…",
  "Two team members are clashing — how do I intervene?",
];

type Source = {
  database: string;
  entry: string;
  professor: string;
  institution: string;
};

type Message = {
  role: "user" | "assistant";
  content: string;
  time: string;
  sources?: Source[];
  matchCount?: number;
};

// Compact structured response for chat widget
function AssistantResponse({ content, sources, matchCount }: { content: string; sources?: Source[]; matchCount?: number }) {
  // Parse sections from the response
  const sections: { type: string; content: string }[] = [];
  let currentSection = "";
  let currentContent: string[] = [];

  const lines = content.split("\n");
  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.match(/^\*?\*?YOUR CHALLENGE\*?\*?$/i)) {
      if (currentSection) sections.push({ type: currentSection, content: currentContent.join("\n").trim() });
      currentSection = "challenge";
      currentContent = [];
    } else if (trimmed.match(/^✅|^\*?\*?✅?\s*PROS\*?\*?$/i)) {
      if (currentSection) sections.push({ type: currentSection, content: currentContent.join("\n").trim() });
      currentSection = "pros";
      currentContent = [];
    } else if (trimmed.match(/^⚠️|^\*?\*?⚠️?\s*WATCH OUT FOR\*?\*?$/i)) {
      if (currentSection) sections.push({ type: currentSection, content: currentContent.join("\n").trim() });
      currentSection = "watchOut";
      currentContent = [];
    } else if (trimmed.match(/^💡|^\*?\*?💡?\s*THE ADVICE\*?\*?$/i)) {
      if (currentSection) sections.push({ type: currentSection, content: currentContent.join("\n").trim() });
      currentSection = "advice";
      currentContent = [];
    } else if (trimmed.match(/^📖|^\*?\*?📖?\s*EXAMPLE\*?\*?$/i)) {
      if (currentSection) sections.push({ type: currentSection, content: currentContent.join("\n").trim() });
      currentSection = "example";
      currentContent = [];
    } else if (trimmed.match(/^⚡|^\*?\*?⚡?\s*DO THIS TODAY\*?\*?$/i)) {
      if (currentSection) sections.push({ type: currentSection, content: currentContent.join("\n").trim() });
      currentSection = "doToday";
      currentContent = [];
    } else if (trimmed && currentSection) {
      currentContent.push(trimmed);
    }
  }
  if (currentSection) sections.push({ type: currentSection, content: currentContent.join("\n").trim() });

  const parseBullets = (text: string): string[] => {
    return text.split("\n").map(l => l.replace(/^[-•*]\s*/, "").trim()).filter(Boolean);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
      {/* Match count indicator */}
      {matchCount && matchCount > 0 && (
        <div className="px-4 py-2 bg-gray-50/80 border-b border-gray-100">
          <span className="text-[10px] text-gray-400">
            Based on {matchCount} matched research {matchCount === 1 ? "entry" : "entries"}
          </span>
        </div>
      )}

      <div className="p-4 space-y-4">
        {sections.map((section, i) => {
          const colors: Record<string, { header: string; icon: string }> = {
            challenge: { header: "text-gray-500", icon: "" },
            pros: { header: "text-green-600", icon: "✅" },
            watchOut: { header: "text-amber-600", icon: "⚠️" },
            advice: { header: "text-[#7C3AED]", icon: "💡" },
            example: { header: "text-blue-600", icon: "📖" },
            doToday: { header: "text-orange-600", icon: "⚡" },
          };
          const style = colors[section.type] || colors.challenge;

          const labels: Record<string, string> = {
            challenge: "YOUR CHALLENGE",
            pros: "PROS",
            watchOut: "WATCH OUT FOR",
            advice: "THE ADVICE",
            example: "EXAMPLE",
            doToday: "DO THIS TODAY",
          };

          return (
            <div key={i} className={i < sections.length - 1 ? "pb-3 border-b border-gray-50" : ""}>
              <h4 className={`text-[10px] uppercase tracking-wide font-bold mb-1.5 flex items-center gap-1.5 ${style.header}`}>
                {style.icon && <span>{style.icon}</span>}
                {labels[section.type] || section.type}
              </h4>
              {(section.type === "pros" || section.type === "watchOut") ? (
                <ul className="space-y-1">
                  {parseBullets(section.content).map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${section.type === "pros" ? "bg-green-500" : "bg-amber-500"}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : section.type === "doToday" ? (
                <div className="bg-orange-50 border border-orange-100 rounded-lg px-3 py-2">
                  <p className="text-sm text-gray-800">{section.content}</p>
                </div>
              ) : (
                <p className="text-sm text-gray-700 leading-relaxed">{section.content}</p>
              )}
            </div>
          );
        })}

        {/* Sources */}
        {sources && sources.length > 0 && (
          <div className="pt-3 border-t border-gray-100">
            <h4 className="text-[10px] uppercase tracking-wide font-bold text-gray-400 mb-2 flex items-center gap-1.5">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              SOURCES
            </h4>
            <ul className="space-y-1">
              {sources.slice(0, 2).map((source, i) => (
                <li key={i} className="text-[10px] text-gray-400">
                  <span className="font-medium text-gray-500">{source.database}</span>
                  {" — "}
                  <span className="italic">"{source.entry}"</span>
                  {" "}
                  <span>({source.professor})</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Watermark */}
      <div className="px-4 py-2 bg-gray-50/50 border-t border-gray-50">
        <p className="text-[9px] text-gray-300 italic text-center">
          Sourced from Metisfy's research base — not the internet
        </p>
      </div>
    </div>
  );
}

function MobileEmptyState({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="flex flex-col items-center justify-center py-10 gap-4 text-center px-6">
      <div className="w-12 h-12 rounded-2xl bg-[#F5F0FF] flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-bold text-gray-800 mb-1">Your research-backed leadership advisor</p>
        <p className="text-xs text-gray-400 leading-relaxed max-w-[240px] mx-auto">
          Ask any question. Metisfy searches 3 proprietary databases and cites its sources.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2 mt-1">
        {["Difficult conversation", "Delegation", "Underperformer", "Team conflict"].map((s) => (
          <span key={s} className="text-[10px] font-medium text-[#6B46C1] bg-[#F5F3FF] border border-[#EDE9FE] px-2.5 py-1 rounded-full">{s}</span>
        ))}
      </div>
    </div>
  );
}

function MessageList({ messages, loading, bottomRef }: {
  messages: Message[];
  loading: boolean;
  bottomRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <>
      {messages.map((msg, i) => (
        <div key={i} className={`flex flex-col gap-1 ${msg.role === "user" ? "items-end" : "items-start"}`}>
          <div className={`flex gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"} w-full`}>
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-[#6B46C1] flex items-center justify-center shrink-0 mt-0.5">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </div>
            )}
            {msg.role === "user" ? (
              <div className="max-w-[78%] px-4 py-2.5 rounded-2xl rounded-br-sm bg-[#6B46C1] text-white text-sm leading-relaxed">
                {msg.content}
              </div>
            ) : (
              <div className="max-w-[88%]">
                <AssistantResponse content={msg.content} sources={msg.sources} matchCount={msg.matchCount} />
              </div>
            )}
          </div>
          {msg.time && (
            <span className="text-[10px] text-gray-300 px-1">{msg.time}</span>
          )}
        </div>
      ))}

      {loading && (
        <div className="flex gap-2.5 items-center">
          <div className="w-7 h-7 rounded-full bg-[#6B46C1] flex items-center justify-center shrink-0">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </div>
          <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl flex items-center gap-2 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6B46C1] opacity-60 animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-1.5 h-1.5 rounded-full bg-[#6B46C1] opacity-60 animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-1.5 h-1.5 rounded-full bg-[#6B46C1] opacity-60 animate-bounce" style={{ animationDelay: "300ms" }} />
            <span className="text-xs text-gray-400 ml-1">Searching research...</span>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </>
  );
}

function ChatInput({ inputRef, input, setInput, onKeyDown, onSend, loading, freeCount, userTier }: {
  inputRef: React.RefObject<HTMLInputElement | null>;
  input: string;
  setInput: (v: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onSend: () => void;
  loading: boolean;
  freeCount: number;
  userTier: string | null;
}) {
  const [phIdx, setPhIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPhIdx((i) => (i + 1) % PLACEHOLDERS.length), 3500);
    return () => clearInterval(t);
  }, []);

  const isPro = userTier === "pro" || userTier === "professional" || userTier === "org" || userTier === "organization";
  const remaining = FREE_LIMIT - freeCount;
  const atLimit = remaining <= 0 && !isPro;

  const getCounterStyle = () => {
    if (isPro) return "bg-emerald-100 text-emerald-700";
    if (remaining === 1) return "bg-red-100 text-red-600";
    if (remaining <= 2) return "bg-amber-100 text-amber-600";
    return "bg-[#EDE9FE] text-[#7C3AED]";
  };

  if (atLimit) {
    return (
      <div className="border-t border-[#EDE9FE] p-5 shrink-0 bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE]">
        <div className="text-center">
          <p className="text-sm font-bold text-gray-900 mb-1">You&rsquo;ve used today&rsquo;s free questions</p>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">Pro members get unlimited 24/7 access</p>
          <a
            href="/join?source=chat-limit&plan=professional"
            className="block w-full py-3.5 bg-[#7C3AED] text-white font-bold rounded-xl text-sm text-center hover:bg-[#6D28D9] transition-all hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-[#7C3AED]/25"
          >
            Upgrade to Pro — $24/month
          </a>
          <p className="text-[10px] text-gray-400 mt-3">3-day free trial · Cancel anytime</p>
        </div>
      </div>
    );
  }

  return (
    <div className="border-t border-gray-100 px-4 py-4 shrink-0 bg-white">
      {!isPro && (
        <div className="flex justify-center mb-3">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold ${getCounterStyle()}`}>
            {remaining === 1 ? (
              <>Last free question today</>
            ) : remaining <= 2 ? (
              <>{remaining} left today</>
            ) : (
              <>{remaining} of {FREE_LIMIT} free questions remaining today</>
            )}
          </span>
        </div>
      )}

      <div className="flex items-center gap-3 bg-gray-50 border-2 border-gray-200 rounded-xl px-4 focus-within:border-[#7C3AED] focus-within:bg-white transition-all">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={PLACEHOLDERS[phIdx]}
          className="flex-1 bg-transparent py-3.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
        />
        <button
          onClick={onSend}
          disabled={!input.trim() || loading}
          className="shrink-0 w-9 h-9 flex items-center justify-center bg-[#7C3AED] text-white rounded-lg hover:bg-[#6D28D9] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Send"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2 11 13M22 2 15 22l-4-9-9-4 20-7z" />
          </svg>
        </button>
      </div>
      <div className="flex items-center justify-center mt-2.5 px-1">
        <p className="text-[10px] text-gray-300 tracking-wide">Research-backed leadership advisor · Not the internet</p>
      </div>
    </div>
  );
}

function now() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MetisfyChat() {
  const { isOpen, close } = useChatContext();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [freeCount, setFreeCount] = useState(0);
  const [userTier, setUserTier] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("metisfy_chat_count") ?? "0");
      const tier = localStorage.getItem("metisfy_user_tier");

      const lastDate = localStorage.getItem("metisfy_messages_date");
      const today = new Date().toDateString();
      if (lastDate !== today) {
        localStorage.setItem("metisfy_messages_date", today);
        localStorage.setItem("metisfy_chat_count", "0");
        setFreeCount(0);
      } else {
        setFreeCount(saved);
      }

      setUserTier(tier);
    } catch {}
  }, []);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send() {
    const text = input.trim();
    const isPro = userTier === "pro" || userTier === "professional" || userTier === "org" || userTier === "organization";
    if (!text || loading || (!isPro && freeCount >= FREE_LIMIT)) return;

    const userMsg: Message = { role: "user", content: text, time: now() };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    const newCount = freeCount + 1;
    setFreeCount(newCount);
    try { localStorage.setItem("metisfy_chat_count", String(newCount)); } catch {}

    try {
      const history = updatedMessages.slice(-9, -1).map(({ role, content }) => ({ role, content }));

      // Build assessment context if available
      let assessmentContext = null;
      const assessmentResults = loadAssessmentResults();
      if (assessmentResults) {
        assessmentContext = {
          top3: assessmentResults.top3.map(name => ({
            name,
            score: assessmentResults.scores[name],
          })),
          bottom3: assessmentResults.bottom3.map(name => ({
            name,
            score: assessmentResults.scores[name],
          })),
        };
      }

      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history, assessmentContext }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply ?? data.error ?? "Something went wrong.",
          time: now(),
          sources: data.sources,
          matchCount: data.matchCount,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") send();
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(0,0,0,0.15)" }}
        onClick={close}
        aria-hidden="true"
      />

      {/* Mobile: full-screen */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-white transition-all duration-300 ease-out sm:hidden
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none translate-y-4"}`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0"
          style={{ background: "linear-gradient(135deg, #2D1B69 0%, #6B46C1 100%)" }}>
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-white leading-none" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>Ask Metisfy</p>
              <p className="text-[11px] text-white/60 mt-0.5">Research-backed advisor</p>
            </div>
          </div>
          <button onClick={close} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-gray-50">
          <MobileEmptyState show={messages.length === 0 && !loading} />
          <MessageList messages={messages} loading={loading} bottomRef={bottomRef} />
        </div>

        <ChatInput inputRef={inputRef} input={input} setInput={setInput} onKeyDown={handleKeyDown} onSend={send} loading={loading} freeCount={freeCount} userTier={userTier} />
      </div>

      {/* Desktop: 480x600 anchored bottom-right */}
      <div
        className={`hidden sm:block fixed z-50 bottom-[88px] right-6 w-[480px] transition-all duration-300 ease-out
          ${isOpen ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none translate-y-3"}`}
      >
        <div
          className="bg-white rounded-2xl border border-gray-100 flex flex-col overflow-hidden"
          style={{
            height: "600px",
            boxShadow: "0 24px 64px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.08)",
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0"
            style={{ background: "linear-gradient(135deg, #2D1B69 0%, #6B46C1 100%)" }}>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-none" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>Ask Metisfy</p>
                <p className="text-[11px] text-white/60 mt-0.5">Research-backed advisor</p>
              </div>
            </div>
            <button onClick={close} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors" aria-label="Close">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4 bg-gray-50/50">
            <MobileEmptyState show={messages.length === 0 && !loading} />
            <MessageList messages={messages} loading={loading} bottomRef={bottomRef} />
          </div>

          <ChatInput inputRef={inputRef} input={input} setInput={setInput} onKeyDown={handleKeyDown} onSend={send} loading={loading} freeCount={freeCount} userTier={userTier} />
        </div>
      </div>
    </>
  );
}
