"use client";

import { useChatContext } from "./ChatContext";

export default function FloatingChatButton() {
  const { isOpen, open } = useChatContext();

  // Hide when open — the popup has its own close button in the header
  if (isOpen) return null;

  return (
    <button
      onClick={open}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#6B46C1] text-white px-5 py-3 rounded-full shadow-lg hover:bg-[#5a38a8] hover:shadow-xl transition-all font-semibold text-sm"
      aria-label="Ask Metisfy"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      Ask Metisfy
    </button>
  );
}
