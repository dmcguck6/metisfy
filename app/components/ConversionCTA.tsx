"use client";

import Link from "next/link";

type CTAVariant = "primary" | "secondary" | "white" | "outline";

interface ConversionCTAProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  source?: string;
  plan?: string;
  variant?: CTAVariant;
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
}

const VARIANTS: Record<CTAVariant, string> = {
  primary: "bg-[#7C3AED] text-white hover:bg-[#6D28D9] shadow-lg shadow-[#7C3AED]/25",
  secondary: "bg-white text-[#7C3AED] border-2 border-[#7C3AED] hover:bg-[#EDE9FE]",
  white: "bg-white text-[#2D1B69] hover:bg-gray-50 shadow-xl shadow-black/20",
  outline: "border border-white/30 text-white hover:bg-white/10",
};

const SIZES: Record<"sm" | "md" | "lg", string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function ConversionCTA({
  children,
  href,
  onClick,
  source,
  plan,
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
}: ConversionCTAProps) {
  // Build URL with tracking params
  const buildHref = () => {
    if (!href) return "/join";
    const url = new URL(href, "https://metisfy.com");
    if (source) url.searchParams.set("source", source);
    if (plan) url.searchParams.set("plan", plan);
    return url.pathname + url.search;
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-2 font-bold rounded-xl
    transition-all duration-150 ease-out
    hover:scale-[1.02] active:scale-[0.98]
    ${VARIANTS[variant]}
    ${SIZES[size]}
    ${fullWidth ? "w-full" : ""}
    ${className}
  `.trim().replace(/\s+/g, " ");

  if (onClick && !href) {
    return (
      <button onClick={onClick} className={baseClasses}>
        {children}
      </button>
    );
  }

  return (
    <Link href={buildHref()} className={baseClasses}>
      {children}
    </Link>
  );
}

// Arrow icon for CTAs
export function CTAArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
