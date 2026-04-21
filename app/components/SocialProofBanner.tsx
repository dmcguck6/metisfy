"use client";

import { useMemo } from "react";

type ProofVariant = "professors" | "leaders" | "testimonial" | "trust";

interface SocialProofBannerProps {
  variant?: ProofVariant;
  className?: string;
  pageContext?: string; // Use to deterministically pick variant based on page
}

const TESTIMONIALS = [
  {
    quote: "More useful than my MBA module on leadership.",
    author: "Niall F.",
    role: "Graduate Manager",
  },
  {
    quote: "I use it before difficult meetings. Takes 2 minutes.",
    author: "Rachel T.",
    role: "People Director",
  },
  {
    quote: "The exact words I needed for that conversation.",
    author: "Sarah M.",
    role: "Team Lead",
  },
  {
    quote: "Finally, something that respects my time.",
    author: "Amy R.",
    role: "Senior Manager",
  },
];

export default function SocialProofBanner({
  variant,
  className = "",
  pageContext = "",
}: SocialProofBannerProps) {
  // Deterministically select variant based on page context if not specified
  const selectedVariant = useMemo(() => {
    if (variant) return variant;
    const hash = pageContext.split("").reduce((a, b) => a + b.charCodeAt(0), 0);
    const variants: ProofVariant[] = ["professors", "leaders", "testimonial", "trust"];
    return variants[hash % variants.length];
  }, [variant, pageContext]);

  const testimonial = useMemo(() => {
    const hash = pageContext.split("").reduce((a, b) => a + b.charCodeAt(0), 0);
    return TESTIMONIALS[hash % TESTIMONIALS.length];
  }, [pageContext]);

  const content = useMemo(() => {
    switch (selectedVariant) {
      case "professors":
        return (
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
            <span>Built on research from <span className="font-semibold text-gray-700">100+ world-leading professors</span></span>
          </div>
        );

      case "leaders":
        return (
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Join <span className="font-semibold text-gray-700">200+ leaders</span> already using Metisfy</span>
          </div>
        );

      case "testimonial":
        return (
          <div className="flex items-center justify-center gap-3 text-sm">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#FBBF24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="text-gray-500 italic">&ldquo;{testimonial.quote}&rdquo;</span>
            <span className="text-gray-400">— {testimonial.author}</span>
          </div>
        );

      case "trust":
        return (
          <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              GDPR Compliant
            </span>
            <span className="text-gray-200">·</span>
            <span>Trusted by managers at PwC, Deloitte, KPMG</span>
            <span className="text-gray-200">·</span>
            <span className="flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#FBBF24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              4.9/5 rating
            </span>
          </div>
        );

      default:
        return null;
    }
  }, [selectedVariant, testimonial]);

  return (
    <div className={`py-3 px-4 ${className}`}>
      {content}
    </div>
  );
}

// Compact inline version for tight spaces
export function SocialProofInline({ variant = "leaders" }: { variant?: "professors" | "leaders" }) {
  if (variant === "professors") {
    return (
      <p className="text-xs text-gray-400 flex items-center gap-1.5">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        </svg>
        Research from 100+ professors
      </p>
    );
  }

  return (
    <p className="text-xs text-gray-400 flex items-center gap-1.5">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
      </svg>
      200+ leaders using Metisfy
    </p>
  );
}
