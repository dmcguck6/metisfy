import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { InteractiveModules } from "./InteractiveModules";

export const metadata: Metadata = {
  title: "Development Hub — Metisfy",
  description: "Six leadership pillars grounded in research. Build clarity, unlock potential, lead with confidence.",
};

const PILLARS = [
  { num: "01", name: "Values Explorer", desc: "Clarify what drives you", time: "8 min" },
  { num: "02", name: "Skills Library", desc: "Build core competencies", time: "10 min" },
  { num: "03", name: "Know Yourself", desc: "Understand your patterns", time: "12 min" },
  { num: "04", name: "Advice Engine", desc: "Get targeted guidance", time: "5 min" },
  { num: "05", name: "Daily Insight", desc: "Small shifts, big impact", time: "3 min" },
  { num: "06", name: "Strength Spotter", desc: "Leverage your advantages", time: "7 min" },
];

export default function DevelopmentHubPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-32 pb-20">
        {/* Hero */}
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-gray-50 text-gray-600 px-4 py-2 rounded-full text-sm mb-10 border border-gray-100">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            6 Leadership Pillars
          </div>

          <h1 className="text-5xl md:text-7xl font-semibold text-gray-900 leading-[1.05] tracking-tight">
            Development Hub
          </h1>

          <p className="text-xl md:text-2xl text-gray-500 mt-10 max-w-2xl mx-auto leading-relaxed font-light">
            Six research-backed pillars to build clarity, unlock potential, and lead with confidence.
          </p>
        </div>

        {/* Pillar Grid */}
        <div className="max-w-5xl mx-auto px-6 mt-24" id="modules">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => (
              <a
                key={pillar.num}
                href={`#mod-${pillar.num}`}
                className="group p-8 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-light text-gray-200">{pillar.num}</span>
                  <span className="text-xs text-gray-400">{pillar.time}</span>
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2 group-hover:text-gray-600 transition-colors">
                  {pillar.name}
                </h3>
                <p className="text-gray-500">{pillar.desc}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="max-w-4xl mx-auto px-6 mt-32">
          <div className="grid grid-cols-3 gap-16 py-16 border-t border-b border-gray-100">
            {[
              { value: "45", label: "Minutes total" },
              { value: "6", label: "Pillars" },
              { value: "100+", label: "Research sources" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-5xl font-light text-gray-900 tracking-tight">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-3 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Modules */}
        <div className="mt-24">
          <InteractiveModules />
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto px-6 mt-32">
          <div className="bg-gray-50 rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-semibold text-gray-900 tracking-tight mb-4">
              Not sure where to start?
            </h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Ask Metisfy a question and get a personalized recommendation for which pillar fits your current challenge.
            </p>
            <Link
              href="/ask-metisfy"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors"
            >
              Ask Metisfy
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
