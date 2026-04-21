"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const STORAGE_KEY = "metisfy_mobile_bar_dismissed";
const DISMISS_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export default function MobileStickyBar() {
  const [visible, setVisible] = useState(false);
  const [userTier, setUserTier] = useState<string | null>(null);

  useEffect(() => {
    // Check user tier
    try {
      const tier = localStorage.getItem("metisfy_user_tier");
      setUserTier(tier);
      if (tier === "pro" || tier === "org") return; // Don't show for paid users
    } catch {}

    // Check if dismissed recently
    try {
      const dismissed = localStorage.getItem(STORAGE_KEY);
      if (dismissed) {
        const dismissedAt = parseInt(dismissed, 10);
        if (Date.now() - dismissedAt < DISMISS_DURATION) return;
      }
    } catch {}

    // Show after 3 seconds
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {}
  };

  // Don't render for paid users
  if (userTier === "pro" || userTier === "org") return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-[60] lg:hidden transition-transform duration-500 ease-out ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div
        className="flex items-center justify-between gap-3 px-4 py-3"
        style={{ background: "linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)" }}
      >
        <Link
          href="/join?source=mobile-sticky"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white text-[#7C3AED] font-bold rounded-xl text-sm hover:bg-gray-50 transition-colors"
        >
          Start Free — No Card Needed
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
        <button
          onClick={dismiss}
          className="p-2 text-white/70 hover:text-white transition-colors"
          aria-label="Dismiss"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
