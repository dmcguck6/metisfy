import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Enterprise — Metisfy",
  description: "Deploy research-backed leadership development across your organization.",
};

const FEATURES = [
  {
    title: "Unlimited team members",
    desc: "No per-seat anxiety. Add your full leadership cohort from day one.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Team analytics",
    desc: "Track engagement, trending topics, and development patterns across your organization.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Source transparency",
    desc: "Every answer cites its research sources. Build trust with your managers.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Enterprise security",
    desc: "SOC 2 Type II certified. GDPR compliant. SSO/SAML. Your data never trains our models.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Custom onboarding",
    desc: "A dedicated session to configure Metisfy for your organization's context and goals.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "Dedicated support",
    desc: "A named account manager for setup, optimization, and ongoing reporting.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

export default function EnterprisePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-32 pb-20">
        {/* Hero */}
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-gray-50 text-gray-600 px-4 py-2 rounded-full text-sm mb-10 border border-gray-100">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
              <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            SOC 2 · GDPR · SSO/SAML
          </div>

          <h1 className="text-5xl md:text-7xl font-semibold text-gray-900 leading-[1.05] tracking-tight">
            Leadership at scale.
          </h1>

          <p className="text-xl md:text-2xl text-gray-500 mt-10 max-w-2xl mx-auto leading-relaxed font-light">
            Deploy research-backed guidance to your entire leadership team.
            <br />
            Every answer cites its sources.
          </p>

          <div className="mt-14 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors text-lg"
            >
              Contact Sales
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center px-10 py-5 text-gray-600 font-medium rounded-full hover:text-gray-900 border border-gray-200 hover:border-gray-300 transition-colors text-lg"
            >
              See pricing
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="max-w-4xl mx-auto px-6 mt-32">
          <div className="grid grid-cols-3 gap-16 py-16 border-t border-b border-gray-100">
            {[
              { value: "100+", label: "Professors" },
              { value: "$24", label: "Per manager/mo" },
              { value: "24/7", label: "Available" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-5xl font-light text-gray-900 tracking-tight">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-3 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="max-w-5xl mx-auto px-6 mt-32">
          <h2 className="text-3xl font-semibold text-gray-900 text-center tracking-tight mb-16">
            Built for enterprise teams
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="p-8 rounded-2xl border border-gray-100 hover:border-gray-200 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 mb-5">
                  {f.icon}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="max-w-3xl mx-auto px-6 mt-32">
          <blockquote className="p-12 rounded-3xl bg-gray-50 text-center">
            <p className="text-2xl text-gray-700 leading-relaxed font-light">
              "Metisfy replaced our executive coaching program. 200 managers now have access to world-class advice — and we can see exactly where each recommendation comes from."
            </p>
            <footer className="mt-8">
              <p className="text-gray-900 font-medium">Sarah Chen</p>
              <p className="text-gray-400 text-sm mt-1">VP of People, Series C Fintech</p>
            </footer>
          </blockquote>
        </div>

        {/* CTA */}
        <div className="max-w-2xl mx-auto px-6 mt-32 text-center">
          <h2 className="text-4xl font-semibold text-gray-900 tracking-tight">
            Ready to scale leadership development?
          </h2>
          <p className="text-xl text-gray-400 mt-4">Let's discuss your team's needs.</p>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-12 py-6 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors text-lg"
            >
              Contact Sales
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
