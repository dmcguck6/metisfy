"use client";

import { useState, useEffect } from "react";

export type BookmarkItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  advice: string;
  source: string;
};

const KEY = "metisfy_bookmarks";

function getBookmarks(): BookmarkItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

function saveBookmarks(items: BookmarkItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {}
}

export function isBookmarked(id: string): boolean {
  return getBookmarks().some((b) => b.id === id);
}

export function toggleBookmark(item: BookmarkItem): boolean {
  const current = getBookmarks();
  const idx = current.findIndex((b) => b.id === item.id);
  if (idx >= 0) {
    current.splice(idx, 1);
    saveBookmarks(current);
    return false;
  } else {
    saveBookmarks([...current, item]);
    return true;
  }
}

export default function BookmarkButton({ item, size = "sm" }: { item: BookmarkItem; size?: "sm" | "md" }) {
  const [saved, setSaved] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    setSaved(isBookmarked(item.id));
  }, [item.id]);

  function handleClick(e: React.MouseEvent) {
    e.stopPropagation();
    const nowSaved = toggleBookmark(item);
    setSaved(nowSaved);
    if (nowSaved) { setPulse(true); setTimeout(() => setPulse(false), 600); }
    // Dispatch event so other components can react
    window.dispatchEvent(new CustomEvent("metisfy_bookmarks_changed"));
  }

  const iconSize = size === "md" ? 18 : 15;

  return (
    <button
      onClick={handleClick}
      title={saved ? "Remove bookmark" : "Save bookmark"}
      className="flex items-center justify-center rounded-xl transition-all duration-150 shrink-0"
      style={{
        width: size === "md" ? 36 : 30,
        height: size === "md" ? 36 : 30,
        background: saved ? "#F5F3FF" : "#F9FAFB",
        border: `1px solid ${saved ? "#DDD6FE" : "#E5E7EB"}`,
        color: saved ? "#6B46C1" : "#9CA3AF",
        transform: pulse ? "scale(1.25)" : "scale(1)",
      }}
      aria-label={saved ? "Remove bookmark" : "Bookmark this"}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    </button>
  );
}
