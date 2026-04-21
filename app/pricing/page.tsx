"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PLANS = [
  {
    id: "professional",
    name: "Professional",
    description: "Everything you need to develop seriously as a leader.",
    monthly: 24,
    annual: 19,
    cta: "Start free trial",
    ctaHref: "/join",
    highlighted: true,
    badge: "Most Popular",
    features: [
      "All 6 Leadership Pillars",
      "Unlimited Ask Metisfy conversations",
      "Full personalized leadership dashboard",
      "Strengths & weaknesses analysis",
      "Progress tracking & conversation history",
      "Leadership Library access",
      "Recommended learning paths",
      "Insights from 100+ contributing professors",
      "Email support",
    ],
  },
  {
    id: "organization",
    name: "Organization",
    description: "Develop leadership capability across your whole team.",
    monthly: 99,
    annual: 79,
    cta: "Contact sales",
    ctaHref: "/contact",
    highlighted: false,
    badge: null,
    features: [
      "Everything in Professional",
      "Up to 10 team members",
      "Team analytics dashboard",
      "Bulk assessment reports",
      "Custom onboarding session",
      "Priority support",
      "Additional seats available",
      "Dedicated account manager (25+ seats)",
      "Custom knowledge base entries",
    ],
  },
];

const FAQ = [
  {
    q: "Is there a free trial?",
    a: "Yes — both plans come with a 14-day free trial. You won't be charged until the trial ends, and you can cancel anytime before then with no obligation.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards (Visa, Mastercard, American Express) via Stripe. For Organization plans, we can arrange bank transfer or invoice billing.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Absolutely. You can cancel your subscription at any time from your account settings. Your access continues until the end of your current billing period. No cancellation fees.",
  },
  {
    q: "Can I switch between plans?",
    a: "Yes, at any time. Upgrading takes effect immediately. Downgrading takes effect at the end of your current billing cycle.",
  },
  {
    q: "Do you offer discounts for larger teams?",
    a: "The Organization plan includes up to 10 seats. For larger teams, we offer custom pricing — contact us and we'll put together something that works.",
  },
  {
    q: "Is my payment information secure?",
    a: "Yes. Payments are processed by Stripe, one of the world's most trusted payment providers. Metisfy never stores your card details.",
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-32 pb-20">
        {/* Hero */}
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 tracking-tight">
            Simple pricing
          </h1>
          <p className="text-xl text-gray-500 mt-6 max-w-xl mx-auto">
            Two plans. No hidden fees. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="mt-10 inline-flex items-center gap-3 bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                !annual ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                annual ? "bg-gray-900 text-white shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Annual
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                annual ? "bg-white/20 text-white" : "text-gray-600 bg-gray-200"
              }`}>
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="max-w-4xl mx-auto px-6 mt-16">
          <div className="grid md:grid-cols-2 gap-8">
            {PLANS.map((plan) => {
              const price = annual ? plan.annual : plan.monthly;

              return (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl flex flex-col ${
                    plan.highlighted
                      ? "border-2 border-gray-900"
                      : "border border-gray-200"
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute -top-3.5 left-6">
                      <span className="bg-gray-900 text-white text-xs font-medium px-4 py-1.5 rounded-full">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div className="p-8 border-b border-gray-100">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-6">{plan.description}</p>

                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-5xl font-light text-gray-900 tracking-tight">${price}</span>
                      <span className="text-gray-400">/month</span>
                    </div>
                    {annual && (
                      <p className="text-sm text-gray-400 mb-6">
                        Billed annually · Save ${(plan.monthly - plan.annual) * 12}/year
                      </p>
                    )}
                    {!annual && (
                      <p className="text-sm text-gray-400 mb-6">
                        Or ${plan.annual}/mo billed annually
                      </p>
                    )}

                    <Link
                      href={plan.ctaHref}
                      className={`flex items-center justify-center gap-2 w-full py-4 text-sm font-medium rounded-full transition-colors ${
                        plan.highlighted
                          ? "bg-gray-900 text-white hover:bg-gray-800"
                          : "border border-gray-200 text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {plan.cta}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>

                  <div className="p-8 flex-1">
                    <ul className="space-y-4">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2" className="shrink-0 mt-0.5">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span className="text-sm text-gray-600">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-16 text-gray-300">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-sm">SOC 2 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-sm">256-bit SSL</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm">GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm">14-day free trial</span>
            </div>
          </div>
        </div>

        {/* Comparison */}
        <div className="max-w-4xl mx-auto px-6 mt-32">
          <h2 className="text-3xl font-semibold text-gray-900 text-center tracking-tight mb-4">
            Why not just use ChatGPT?
          </h2>
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12">
            ChatGPT scrapes the internet. Metisfy searches 3 curated databases built from the work of 100+ professors. Every answer cites its sources.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gray-200 flex items-center justify-center text-gray-400">
                  AI
                </div>
                <span className="font-medium text-gray-400">Generic AI</span>
              </div>
              <ul className="space-y-4">
                {[
                  "Sources: The entire internet",
                  "Cites sources: Never",
                  "Format: Generic paragraphs",
                  "Quality control: None",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-400">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-2xl bg-white border-2 border-gray-900">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center text-white text-sm font-medium">
                  M
                </div>
                <span className="font-medium text-gray-900">Metisfy</span>
              </div>
              <ul className="space-y-4">
                {[
                  "Sources: 3 proprietary databases",
                  "Cites sources: Every response",
                  "Format: Structured guidance",
                  "Quality: 100+ professors",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.5" className="shrink-0 mt-0.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto px-6 mt-32">
          <h2 className="text-3xl font-semibold text-gray-900 text-center tracking-tight mb-12">
            Questions
          </h2>
          <div className="space-y-4">
            {FAQ.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-gray-100 hover:border-gray-200 transition-colors">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none">
                  <h3 className="text-sm font-medium text-gray-900">{item.q}</h3>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    className="shrink-0 text-gray-300 group-open:rotate-180 transition-transform">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <div className="px-6 pb-5">
                  <p className="text-sm text-gray-500 leading-relaxed">{item.a}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-gray-400 mb-3">Still have questions?</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
            >
              Get in touch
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
