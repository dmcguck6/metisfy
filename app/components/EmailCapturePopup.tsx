"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const EXCLUDED = ["/onboarding"];
const KEY = "metisfy_email_popup";

export default function EmailCapturePopup() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const triggered = useRef(false);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (EXCLUDED.some((p) => pathname?.startsWith(p))) return;

    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d.captured) return;
        if (d.dismissed) {
          const days = (Date.now() - new Date(d.dismissed).getTime()) / 86_400_000;
          if (days < 7) return;
        }
      }
    } catch {}

    function show() {
      if (triggered.current) return;
      triggered.current = true;
      setVisible(true);
    }

    const timer = setTimeout(show, 60_000);

    function onLeave(e: MouseEvent) {
      if (e.clientY <= 0) show();
    }
    document.addEventListener("mouseleave", onLeave);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [pathname]);

  useEffect(() => {
    if (visible && !submitted) emailRef.current?.focus();
  }, [visible, submitted]);

  function dismiss() {
    setVisible(false);
    try {
      const existing = JSON.parse(localStorage.getItem(KEY) ?? "{}");
      if (!existing.captured) {
        localStorage.setItem(KEY, JSON.stringify({ dismissed: new Date().toISOString() }));
      }
    } catch {}
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setEmailError(true);
      return;
    }
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({
          captured: true,
          name: name.trim(),
          email: email.trim(),
          capturedAt: new Date().toISOString(),
        })
      );
    } catch {}
    setSubmitted(true);
    setTimeout(() => setVisible(false), 4000);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(2px)" }}
      onClick={(e) => e.target === e.currentTarget && dismiss()}
    >
      <div
        className="relative bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl"
        style={{ animation: "step-in 0.22s ease forwards" }}
      >
        {/* Close */}
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
          style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.7)" }}
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {submitted ? (
          <div className="p-10 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-5">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3
              className="text-xl font-bold text-gray-900 mb-2"
              style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
            >
              You&rsquo;re in{name ? `, ${name}` : ""}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Your first leadership insight lands tomorrow morning.
              Practical, specific, and actually useful.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div
              className="px-7 pt-8 pb-7 relative"
              style={{ background: "linear-gradient(135deg, #2D1B69 0%, #6B46C1 100%)" }}
            >
              <span
                className="inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3"
                style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.75)" }}
              >
                Free · No spam
              </span>
              <h3
                className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight"
                style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
              >
                One leadership insight,
                <br />every morning.
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                Grounded in 30 years of real experience. 2 minutes to read.
                Built for time-poor leaders who need clarity, not noise.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={submit} className="px-7 py-6 space-y-3">
              <input
                type="text"
                placeholder="First name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none placeholder:text-gray-400 transition-all"
                onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
              />
              <div>
                <input
                  ref={emailRef}
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setEmailError(false); }}
                  required
                  className="w-full px-4 py-3.5 rounded-xl border text-sm text-gray-900 outline-none placeholder:text-gray-400 transition-all"
                  style={{ borderColor: emailError ? "#EF4444" : "#E5E7EB" }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = emailError ? "#EF4444" : "#6B46C1")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = emailError ? "#EF4444" : "#E5E7EB")}
                />
                {emailError && (
                  <p className="text-xs text-red-500 mt-1.5">Please enter a valid email.</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-bold text-sm text-white transition-colors"
                style={{ background: "#6B46C1", boxShadow: "0 4px 20px rgba(107,70,193,0.35)" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#553C9A")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#6B46C1")}
              >
                Get daily insights — free
              </button>

              <p className="text-center text-xs text-gray-400">
                No spam. Unsubscribe with one click. Ever.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
