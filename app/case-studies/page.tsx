import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Case Studies — Metisfy",
  description: "How leaders and organizations have transformed their leadership with Metisfy.",
};

const CASES = [
  {
    id: "scaling-leadership",
    tag: "Tech Scale-up",
    title: "From Brilliant Engineer to Trusted Leader",
    name: "Head of Engineering, Series B SaaS Company",
    challenge:
      "Promoted from senior engineer to engineering lead after a funding round, James found himself managing 14 people — many of whom had been his peers. He was technically excellent but struggled to delegate, gave feedback that felt blunt, and noticed his team becoming disengaged. '360 feedback said I was unapproachable. That hit hard.'",
    approach:
      "James completed the Know Yourself assessment and discovered his top values were Precision and Mastery — both strengths in engineering, but potential blind spots in leadership. Metisfy identified that he needed to develop Psychological Safety and Empathy as counterweights. He used the daily insight feature for 6 weeks and worked through the Servant Leadership and Communication modules.",
    result:
      "Within 90 days, his team's eNPS score rose from 14 to 61. Two of his engineers subsequently asked to move into lead roles themselves — something they said they'd never considered before. 'I stopped trying to be the smartest in the room and started trying to make everyone else smarter.'",
    stat1: { value: "61", label: "Team eNPS (from 14)" },
    stat2: { value: "90", label: "Days to transform" },
    stat3: { value: "2", label: "Engineers promoted" },
  },
  {
    id: "culture-shift",
    tag: "Professional Services",
    title: "Rebuilding Trust After a Leadership Crisis",
    name: "Managing Director, Management Consultancy",
    challenge:
      "Following the abrupt departure of a beloved founding partner, Sarah inherited a team in shock. Attrition spiked to 34% in Q1. The remaining team had low morale and deep uncertainty about the firm's direction. 'I was technically in charge, but no one was following.'",
    approach:
      "Sarah used Metisfy's Strength Spotter to anchor her leadership identity, discovering her core values of Integrity and Stability resonated strongly with what the team needed. She built a 90-day trust-rebuilding plan using Metisfy's actionable advice engine, focusing on radical transparency — weekly all-hands with real data, open door policy formalised with structure, and explicitly inviting dissent in decisions.",
    result:
      "Attrition dropped to 8% over the following two quarters. The firm won a new client within 60 days — something the team attributed directly to the renewed energy. 'People started believing again. In the firm, in each other, and in me.'",
    stat1: { value: "8%", label: "Attrition (from 34%)" },
    stat2: { value: "60", label: "Days to new client win" },
    stat3: { value: "3×", label: "Pipeline growth in 6 months" },
  },
  {
    id: "first-time-leader",
    tag: "Non-Profit",
    title: "Leading Without Authority for the First Time",
    name: "Program Director, International NGO",
    challenge:
      "Amara led a cross-functional team of 22 people spread across 4 countries — none of whom reported to her directly. She had no formal authority but was accountable for outcomes. Coordinating across time zones, cultures, and competing priorities while keeping volunteers engaged was grinding her down. 'I was sending emails into the void and calling endless meetings that changed nothing.'",
    approach:
      "Metisfy's Leadership Values Explorer helped Amara realize that her instinct to over-communicate was rooted in her value of Connection — which was a strength, but deployed without Clarity was creating noise. She used the skills library to develop Influence Without Authority and restructured her team cadence completely: fewer, shorter meetings with pre-read materials and decision logs.",
    result:
      "Program delivery improved from 67% on-time to 91% over two grant cycles. The approach she designed was adopted as the standard coordination model across three other programs. 'I stopped trying to be the boss and started being the person who made everyone else's work easier.'",
    stat1: { value: "91%", label: "On-time delivery (from 67%)" },
    stat2: { value: "3", label: "Programs adopted her model" },
    stat3: { value: "22", label: "People led without authority" },
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white py-16 lg:py-20 border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 bg-[#F5F3FF] text-[#6B46C1] px-3.5 py-1.5 rounded-full text-sm font-medium border border-[#EDE9FE] mb-5">
              Real leaders. Real results.
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              Leadership Transformations
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              How leaders at different stages of their journey used Metisfy to understand themselves better, build stronger teams, and lead with more confidence.
            </p>
          </div>
        </section>

        {/* Case studies */}
        <section className="bg-gray-50 py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-6 space-y-10">
            {CASES.map((c) => (
              <article key={c.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                {/* Header */}
                <div className="px-8 py-7 border-b border-gray-50">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[11px] font-bold text-[#6B46C1] bg-[#F5F3FF] px-2.5 py-1 rounded-full border border-[#EDE9FE]">
                      {c.tag}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                    {c.title}
                  </h2>
                  <p className="text-sm text-gray-400">{c.name}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100">
                  {[c.stat1, c.stat2, c.stat3].map((stat) => (
                    <div key={stat.label} className="px-6 py-5 text-center">
                      <p className="text-2xl font-bold text-[#6B46C1] mb-0.5">{stat.value}</p>
                      <p className="text-xs text-gray-400">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Body */}
                <div className="px-8 py-7 space-y-6">
                  {[
                    { label: "The Challenge", text: c.challenge },
                    { label: "The Approach", text: c.approach },
                    { label: "The Result", text: c.result },
                  ].map(({ label, text }) => (
                    <div key={label}>
                      <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest mb-2">{label}</p>
                      <p className="text-sm text-gray-700 leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div className="max-w-4xl mx-auto px-6 mt-12">
            <div className="bg-[#2D1B69] rounded-2xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                Your team is waiting for a better version of you
              </h3>
              <p className="text-white/70 mb-6 text-sm leading-relaxed max-w-xl mx-auto">
                Start with 5 free questions. No card needed.
              </p>
              <a
                href="/join?source=case-studies"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#7C3AED] font-bold rounded-xl hover:bg-gray-50 transition-all text-sm hover:scale-[1.02] active:scale-[0.98]"
              >
                Build My Plan
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <p className="text-white/30 text-xs mt-5">
                No credit card required · 2 minutes to set up · Cancel anytime
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
