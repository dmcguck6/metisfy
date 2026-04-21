"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ValuesExplorer } from "./modules/ValuesExplorer";
import { SkillsLibrary } from "./modules/SkillsLibrary";
import { KnowYourself } from "./modules/KnowYourself";
import { AdviceEngine } from "./modules/AdviceEngine";
import { DailyInsight } from "./modules/DailyInsight";
import { StrengthSpotter } from "./modules/StrengthSpotter";

// Gated module wrapper
function GatedModule({
  id,
  children,
  isFreeUser,
  moduleName,
}: {
  id: string;
  children: React.ReactNode;
  isFreeUser: boolean;
  moduleName: string;
}) {
  if (!isFreeUser) {
    return <div id={id}>{children}</div>;
  }

  return (
    <div id={id} className="relative">
      <div className="pointer-events-none select-none">{children}</div>
      {/* Blur overlay */}
      <div className="absolute inset-0 z-10">
        <div
          className="absolute inset-0"
          style={{
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            background: "rgba(255, 255, 255, 0.6)",
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
          <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] flex items-center justify-center mb-4 shadow-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h3
            className="text-lg font-bold text-gray-900 text-center mb-2"
            style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
          >
            Unlock {moduleName}
          </h3>
          <p className="text-sm text-gray-500 text-center mb-5 max-w-xs">
            Complete Pillar 1 free, then upgrade to access all 6 leadership pillars.
          </p>
          <Link
            href="/join?source=dev-hub-gate&plan=professional"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#7C3AED] text-white font-bold rounded-xl hover:bg-[#6D28D9] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#7C3AED]/25 text-sm"
          >
            Upgrade to Pro
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

function PillarHeader({ num, name, tagline, icon }: { num: number; name: string; tagline: string; icon: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-12 h-12 rounded-xl bg-[#F5F3FF] flex items-center justify-center text-2xl">
        {icon}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-[#7C3AED] bg-[#F5F3FF] px-2 py-0.5 rounded">PILLAR {num}</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
          {name}
        </h3>
        <p className="text-xs text-gray-500">{tagline}</p>
      </div>
    </div>
  );
}

export function InteractiveModules() {
  const [isFreeUser, setIsFreeUser] = useState(true);

  useEffect(() => {
    try {
      const tier = localStorage.getItem("metisfy_user_tier");
      setIsFreeUser(!tier || tier === "free");
    } catch {
      setIsFreeUser(true);
    }
  }, []);

  const PILLAR_INFO = [
    { num: 1, name: "Values Explorer", tagline: "What drives you", icon: "🧭" },
    { num: 2, name: "Skills Library", tagline: "What you can do", icon: "📚" },
    { num: 3, name: "Know Yourself", tagline: "How you lead", icon: "🪞" },
    { num: 4, name: "Advice Engine", tagline: "What to do next", icon: "💡" },
    { num: 5, name: "Daily Insight", tagline: "Stay sharp", icon: "⚡" },
    { num: 6, name: "Strength Spotter", tagline: "See your team", icon: "🎯" },
  ];

  return (
    <section id="modules" className="bg-gray-50 py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-10">
        <div className="text-center">
          <h2
            className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            The 6 Leadership Pillars
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            A complete leadership development program — not random tips. Each pillar builds on the last.
          </p>

          {/* Pillar overview grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mt-8 mb-6">
            {PILLAR_INFO.map((p) => (
              <a
                key={p.num}
                href={`#mod-${p.num}`}
                className="group flex flex-col items-center p-3 bg-white rounded-xl border border-gray-100 hover:border-[#7C3AED] hover:shadow-md transition-all"
              >
                <span className="text-2xl mb-1">{p.icon}</span>
                <span className="text-[10px] font-bold text-[#7C3AED]">PILLAR {p.num}</span>
                <span className="text-xs text-gray-500 text-center">{p.tagline}</span>
              </a>
            ))}
          </div>

          {isFreeUser && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-full text-sm text-amber-700">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Pillar 1 free · Upgrade for all 6 pillars
            </div>
          )}
        </div>

        {/* Pillar 1 - Always accessible */}
        <div id="mod-1">
          <PillarHeader num={1} name="Values Explorer" tagline="What drives you" icon="🧭" />
          <ValuesExplorer />
        </div>

        {/* Pillars 2-6 - Gated for free users */}
        <GatedModule id="mod-2" isFreeUser={isFreeUser} moduleName="Skills Library">
          <PillarHeader num={2} name="Skills Library" tagline="What you can do" icon="📚" />
          <SkillsLibrary />
        </GatedModule>
        <GatedModule id="mod-3" isFreeUser={isFreeUser} moduleName="Know Yourself">
          <PillarHeader num={3} name="Know Yourself" tagline="How you lead" icon="🪞" />
          <KnowYourself />
        </GatedModule>
        <GatedModule id="mod-4" isFreeUser={isFreeUser} moduleName="Advice Engine">
          <PillarHeader num={4} name="Advice Engine" tagline="What to do next" icon="💡" />
          <AdviceEngine />
        </GatedModule>
        <GatedModule id="mod-5" isFreeUser={isFreeUser} moduleName="Daily Insight">
          <PillarHeader num={5} name="Daily Insight" tagline="Stay sharp" icon="⚡" />
          <DailyInsight />
        </GatedModule>
        <GatedModule id="mod-6" isFreeUser={isFreeUser} moduleName="Strength Spotter">
          <PillarHeader num={6} name="Strength Spotter" tagline="See your team" icon="🎯" />
          <StrengthSpotter />
        </GatedModule>
      </div>
    </section>
  );
}
