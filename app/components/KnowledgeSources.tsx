"use client";

import Link from "next/link";

const SOURCES = [
  {
    title: "World-Leading Universities",
    body: "Our knowledge base draws on research and frameworks from institutions including Harvard Business School, London Business School, and INSEAD — the gold standard in global leadership development.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    title: "Asian Leadership Frameworks",
    body: "We've incorporated leadership methodologies from Japan, South Korea, and Singapore — including Kaizen, Bushido leadership philosophy, and Singapore's acclaimed civil service model — countries whose approach to discipline and team cohesion has transformed global business.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: "30 Years Practitioner Experience",
    body: "Every framework has been pressure-tested in real organizations — across business, education, healthcare and public service. Theory validated by practice, not the other way around.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    title: "Continuously Updated",
    body: "Our knowledge base is reviewed and updated to incorporate emerging research. What worked in 2010 is tested against what works now.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </svg>
    ),
  },
];

// Subtle constellation SVG used as background texture
function ConstellationBg() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.12 }}
    >
      {/* Dots */}
      {[
        [60,40],[180,90],[310,30],[440,70],[570,20],[700,60],[820,45],[940,80],
        [100,160],[250,200],[390,140],[520,190],[660,150],[790,210],[900,160],
        [40,280],[170,310],[300,260],[450,300],[600,270],[740,320],[870,280],
        [120,400],[260,370],[400,420],[550,390],[690,430],[830,400],[960,370],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.5" fill="white" />
      ))}
      {/* Lines between nearby dots */}
      {[
        [60,40,180,90],[180,90,310,30],[310,30,440,70],[440,70,570,20],
        [570,20,700,60],[700,60,820,45],[100,160,250,200],[250,200,390,140],
        [390,140,520,190],[520,190,660,150],[660,150,790,210],
        [40,280,170,310],[170,310,300,260],[300,260,450,300],[450,300,600,270],
        [600,270,740,320],[740,320,870,280],[120,400,260,370],[260,370,400,420],
        [400,420,550,390],[550,390,690,430],[690,430,830,400],
        [180,90,250,200],[440,70,520,190],[700,60,660,150],[300,260,390,140],
      ].map(([x1,y1,x2,y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="0.5" />
      ))}
    </svg>
  );
}

export default function KnowledgeSources({ showCta = false }: { showCta?: boolean }) {
  return (
    <section
      className="relative overflow-hidden py-20 lg:py-28"
      style={{ background: "linear-gradient(150deg, #1a0845 0%, #2D1B69 50%, #3a2280 100%)" }}
    >
      <ConstellationBg />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] mb-3" style={{ color: "#C4B5FD" }}>
            Knowledge sources
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
          >
            Knowledge drawn from the world&apos;s best sources
          </h2>
          <p className="text-white/55 text-sm max-w-2xl mx-auto leading-relaxed">
            Metisfy isn&apos;t built on generic internet content. Every insight is drawn from peer-reviewed research, world-renowned institutions, and leadership frameworks that have transformed organizations across the globe.
          </p>
        </div>

        {/* 2×2 grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {SOURCES.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl p-6 flex gap-5 items-start transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.10)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(196,181,253,0.35)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.25)" }}
              >
                {s.icon}
              </div>
              {/* Text */}
              <div>
                <h3
                  className="text-base font-bold text-white mb-2 leading-snug"
                  style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                >
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                  {s.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Optional CTA */}
        {showCta && (
          <div className="text-center mt-12">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 px-7 py-4 bg-white text-[#6B46C1] font-bold rounded-xl hover:bg-gray-50 transition-colors text-sm shadow-xl shadow-black/20"
            >
              Start your free trial
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
