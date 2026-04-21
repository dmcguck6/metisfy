"use client";

import { useEffect, useState } from "react";

type Notification = {
  text: string;
  icon: string;
};

const NAMES = [
  "James", "Sarah", "Marcus", "Priya", "David", "Emma", "Tom", "Ciara",
  "Michael", "Niamh", "Aine", "Rachel", "Dermot", "Fiona", "Liam", "Aoife",
];

const CITIES = [
  "Dublin", "London", "Belfast", "Manchester", "Edinburgh", "Cork", "Galway",
  "Birmingham", "Leeds", "Bristol", "Glasgow", "Liverpool",
];

const ACTIONS = [
  { template: "{name} in {city} just completed the Values pillar", icon: "✅" },
  { template: "{name} asked about delegation {n} minutes ago", icon: "💬" },
  { template: "{name} in {city} unlocked the Visionary Leader badge", icon: "🏆" },
  { template: "{name} completed their 7-day challenge streak", icon: "🔥" },
  { template: "{name} in {city} ran their first Simulator session", icon: "🎭" },
  { template: "{name} asked about managing underperformance", icon: "💡" },
  { template: "{name} in {city} finished the Leadership Quiz", icon: "🎯" },
  { template: "{name} completed all 6 Leadership Pillars", icon: "⭐" },
  { template: "{name} in {city} saved an insight to Bookmarks", icon: "📌" },
  { template: "{name} asked about difficult conversations {n} minutes ago", icon: "💬" },
  { template: "{name} in {city} started their free trial", icon: "🚀" },
  { template: "{name} referred a colleague to Metisfy", icon: "🤝" },
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeNotif(): Notification {
  const action = pick(ACTIONS);
  const text = action.template
    .replace("{name}", pick(NAMES))
    .replace("{city}", pick(CITIES))
    .replace("{n}", String(Math.floor(Math.random() * 8) + 2));
  return { text, icon: action.icon };
}

export default function SocialProofTicker() {
  const [current, setCurrent] = useState<Notification | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Initial delay before first appearance
    const init = setTimeout(() => {
      setCurrent(makeNotif());
      setVisible(true);
    }, 3000);
    return () => clearTimeout(init);
  }, []);

  useEffect(() => {
    if (!visible) return;
    // Show for 4s, then hide for 2s, then show next
    const hide = setTimeout(() => setVisible(false), 4000);
    const next = setTimeout(() => {
      setCurrent(makeNotif());
      setVisible(true);
    }, 6000);
    return () => { clearTimeout(hide); clearTimeout(next); };
  }, [visible, current]);

  if (!current) return null;

  return (
    <div
      className={`fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-30 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
      }`}
      style={{ minWidth: "min(90vw, 380px)" }}
    >
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xl px-4 py-3 flex items-center gap-3">
        <span className="text-lg shrink-0">{current.icon}</span>
        <p className="text-xs text-gray-600 leading-snug">{current.text}</p>
        <div className="ml-auto shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
      </div>
    </div>
  );
}
