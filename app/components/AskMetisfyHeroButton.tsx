"use client";

import { useChatContext } from "./ChatContext";

export default function AskMetisfyHeroButton({ className }: { className?: string }) {
  const { open } = useChatContext();

  return (
    <button
      onClick={open}
      className={
        className ??
        "inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#6B46C1] text-white font-semibold rounded-xl hover:bg-[#5a38a8] transition-colors text-base shadow-sm"
      }
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      Ask Metisfy
    </button>
  );
}
