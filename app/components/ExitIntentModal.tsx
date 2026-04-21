"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const STORAGE_KEY = "metisfy_exit_intent_shown";

export default function ExitIntentModal() {
  const [show, setShow] = useState(false);
  const [userTier, setUserTier] = useState<string | null>(null);

  const handleMouseLeave = useCallback((e: MouseEvent) => {
    // Only trigger when mouse moves toward top of viewport (exit intent)
    if (e.clientY <= 5 && e.relatedTarget === null) {
      // Check if already shown this session
      try {
        if (sessionStorage.getItem(STORAGE_KEY)) return;

        // Check user tier
        const tier = localStorage.getItem("metisfy_user_tier");
        if (tier === "pro" || tier === "org") return;

        sessionStorage.setItem(STORAGE_KEY, "true");
        setShow(true);
      } catch {}
    }
  }, []);

  useEffect(() => {
    // Check user tier on mount
    try {
      setUserTier(localStorage.getItem("metisfy_user_tier"));
    } catch {}

    // Only add listener on desktop
    if (window.innerWidth >= 1024) {
      document.addEventListener("mouseout", handleMouseLeave);
      return () => document.removeEventListener("mouseout", handleMouseLeave);
    }
  }, [handleMouseLeave]);

  const close = () => setShow(false);

  // Don't render for paid users
  if (userTier === "pro" || userTier === "org") return null;

  if (!show) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={close}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-6 pointer-events-none">
        <div
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 pointer-events-auto animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={close}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Icon */}
          <div className="w-14 h-14 rounded-2xl bg-[#EDE9FE] flex items-center justify-center mx-auto mb-6">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>

          {/* Content */}
          <h2
            className="text-2xl font-bold text-gray-900 text-center mb-3"
            style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
          >
            Before you go — your free leadership insight is waiting
          </h2>
          <p className="text-gray-500 text-center mb-8">
            5 free questions per day. No card needed.
          </p>

          {/* CTA */}
          <Link
            href="/join?source=exit-intent"
            className="flex items-center justify-center gap-2 w-full py-4 bg-[#7C3AED] text-white font-bold rounded-xl hover:bg-[#6D28D9] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#7C3AED]/25"
          >
            Start Free
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>

          {/* Dismiss */}
          <button
            onClick={close}
            className="w-full mt-4 text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            Maybe later
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.2s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
      `}</style>
    </>
  );
}
