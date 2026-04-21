import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "About — Metisfy",
  description: "Research-backed leadership development from 100+ professors.",
};

const VALUES = [
  {
    title: "Source transparency",
    description: "Every answer cites its sources. We believe you should know exactly where advice comes from before you act on it.",
  },
  {
    title: "Research over opinion",
    description: "Our knowledge base is built from peer-reviewed research, not internet scraping. Quality in, quality out.",
  },
  {
    title: "Practical above all",
    description: "Theory without action is just comfort. Every insight comes with concrete steps you can take today.",
  },
  {
    title: "Accessible expertise",
    description: "World-class leadership guidance shouldn't require a $400/hour coach. We make it available to everyone.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-32 pb-20">
        {/* Hero */}
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 tracking-tight">
            Leadership advice
            <br />
            <span className="text-gray-300">built on research.</span>
          </h1>
          <p className="text-xl text-gray-500 mt-8 max-w-2xl mx-auto leading-relaxed">
            100+ professors. 3 proprietary databases. Every answer cites its sources so you can verify the guidance before you act.
          </p>
        </div>

        {/* Stats */}
        <div className="max-w-4xl mx-auto px-6 mt-24">
          <div className="grid grid-cols-4 gap-8 py-12 border-t border-b border-gray-100">
            {[
              { value: "100+", label: "Professors" },
              { value: "3", label: "Databases" },
              { value: "1,000+", label: "Insights" },
              { value: "24/7", label: "Available" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-light text-gray-900 tracking-tight">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-2 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Story */}
        <div className="max-w-3xl mx-auto px-6 mt-24">
          <h2 className="text-3xl font-semibold text-gray-900 tracking-tight mb-8">
            Why we built Metisfy
          </h2>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <p>
              Most AI tools scrape the internet and give you their best guess. They don't know which research is credible, which frameworks actually work, or what's relevant to your specific challenge.
            </p>
            <p>
              We built Metisfy differently. Our knowledge base comes from 100+ professors at institutions like Stanford, Harvard, and MIT. Every insight is curated from peer-reviewed research — not blog posts or opinion pieces.
            </p>
            <p>
              The key difference: every answer shows its sources. You can see exactly which research backs each recommendation. No black boxes. Full transparency.
            </p>
            <p>
              Leadership advice shouldn't require guesswork. It should be verifiable, actionable, and available when you need it — not just during office hours.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="max-w-5xl mx-auto px-6 mt-32">
          <h2 className="text-3xl font-semibold text-gray-900 text-center tracking-tight mb-16">
            What we believe
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {VALUES.map((v) => (
              <div key={v.title} className="p-8 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-medium text-gray-900 mb-3">{v.title}</h3>
                <p className="text-gray-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Institutions */}
        <div className="max-w-3xl mx-auto px-6 mt-32 text-center">
          <h2 className="text-3xl font-semibold text-gray-900 tracking-tight mb-6">
            Research from leading institutions
          </h2>
          <p className="text-gray-500 mb-12">
            Our knowledge base draws from peer-reviewed research across organizational psychology, business leadership, and behavioral science.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-gray-300">
            {["Stanford", "Harvard", "MIT", "Wharton", "INSEAD", "LBS"].map((name) => (
              <span key={name} className="text-lg font-medium">{name}</span>
            ))}
          </div>
        </div>

        {/* Mission */}
        <div className="max-w-4xl mx-auto px-6 mt-32">
          <div className="bg-gray-900 rounded-3xl p-12 md:p-16 text-center">
            <p className="text-sm text-white/40 uppercase tracking-wider mb-6">Our mission</p>
            <blockquote className="text-2xl md:text-3xl text-white font-light leading-relaxed">
              "To give every leader access to research-backed guidance — with full source transparency — so they can make better decisions, faster."
            </blockquote>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-2xl mx-auto px-6 mt-32 text-center">
          <h2 className="text-3xl font-semibold text-gray-900 tracking-tight">
            Ready to try it?
          </h2>
          <p className="text-gray-500 mt-4 mb-10">
            Start your free trial and see the difference research-backed advice makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/join"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors"
            >
              Start Free Trial
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/ask-metisfy"
              className="inline-flex items-center justify-center px-10 py-5 text-gray-600 font-medium rounded-full border border-gray-200 hover:border-gray-300 transition-colors"
            >
              Try asking a question
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
