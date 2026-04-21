"use client";

import Link from "next/link";

interface UpgradeOverlayProps {
  title?: string;
  description?: string;
  cta?: string;
  plan?: "professional" | "organization";
  source?: string;
  variant?: "blur" | "solid";
}

export default function UpgradeOverlay({
  title = "Unlock Full Access",
  description = "Upgrade to Pro to access all features",
  cta = "Upgrade to Pro",
  plan = "professional",
  source = "upgrade-overlay",
  variant = "blur",
}: UpgradeOverlayProps) {
  const href = `/join?source=${source}&plan=${plan}`;

  if (variant === "solid") {
    return (
      <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center p-6 z-10">
        <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] flex items-center justify-center mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900 text-center mb-2">{title}</h3>
        <p className="text-sm text-gray-500 text-center mb-6 max-w-xs">{description}</p>
        <Link
          href={href}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#7C3AED] text-white font-bold rounded-xl hover:bg-[#6D28D9] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#7C3AED]/25 text-sm"
        >
          {cta}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    );
  }

  // Blur variant (default)
  return (
    <div className="absolute inset-0 z-10">
      {/* Frosted glass effect */}
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          background: "rgba(255, 255, 255, 0.7)",
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
        <div className="w-14 h-14 rounded-2xl bg-[#EDE9FE] flex items-center justify-center mb-5 shadow-lg">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <h3
          className="text-xl font-bold text-gray-900 text-center mb-2"
          style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
        >
          {title}
        </h3>
        <p className="text-sm text-gray-500 text-center mb-6 max-w-sm">{description}</p>
        <Link
          href={href}
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#7C3AED] text-white font-bold rounded-xl hover:bg-[#6D28D9] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#7C3AED]/25"
        >
          {cta}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
        <p className="mt-4 text-xs text-gray-400">
          Professional plan — $24/month
        </p>
      </div>
    </div>
  );
}

// Hook to check if user is on free tier
export function useIsFreeUser(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const tier = localStorage.getItem("metisfy_user_tier");
    return !tier || tier === "free";
  } catch {
    return true;
  }
}

// Check user tier on server or client
export function getUserTier(): "free" | "pro" | "org" {
  if (typeof window === "undefined") return "free";
  try {
    const tier = localStorage.getItem("metisfy_user_tier");
    if (tier === "pro" || tier === "professional") return "pro";
    if (tier === "org" || tier === "organization") return "org";
    return "free";
  } catch {
    return "free";
  }
}
