import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "FAQ — Metisfy",
  description: "Common questions about Metisfy's research-backed leadership development platform.",
};

const PRODUCT_FAQ = [
  {
    q: "How is this different from ChatGPT?",
    a: "ChatGPT searches the internet and generates responses from everything it's ever read — which includes a lot of unverified advice. Metisfy only searches 3 proprietary databases built from 100+ professors' peer-reviewed research. Every answer cites the specific research it drew from, so you can verify exactly where the advice comes from.",
  },
  {
    q: "Why can't I just ask ChatGPT about leadership?",
    a: "You can. But ChatGPT will give you generic paragraphs. Metisfy gives you structured guidance: pros, risks, a real example, the exact first step to take today, and the research sources behind every recommendation. Try both and compare.",
  },
  {
    q: "Is this just a ChatGPT wrapper?",
    a: "No. Metisfy doesn't use the open internet at all. It searches 3 proprietary databases containing research from 100+ professors. The AI is the search engine — the value is the research base it searches. You cannot get these answers from ChatGPT because ChatGPT doesn't have access to our databases.",
  },
  {
    q: "Is this worth $24/month?",
    a: "Traditional executive coaching runs $300-500 per hour — available once a week if you're lucky. Metisfy gives you research-backed advice from 100+ professors, available 24/7, for less than $1/day. One good piece of advice before a difficult conversation is worth more than months of generic responses.",
  },
  {
    q: "Do I need my company to sign up?",
    a: "No. Metisfy is designed for individual managers and directors. Sign up yourself in 2 minutes — no procurement process, no HR approval, no demo calls. Just your card, $24/month, done. Enterprise plans are available separately.",
  },
  {
    q: "What if I need help right now?",
    a: "That's the point. Metisfy is available 24/7. No scheduling, no waiting. Ask your question and get a structured, research-backed answer in under 60 seconds.",
  },
  {
    q: "Where does the advice come from?",
    a: "Every response comes from 3 proprietary databases built from the work of 100+ contributing professors from institutions including Stanford, Harvard, MIT, Wharton, and more. The AI never makes things up or pulls from the open internet.",
  },
];

const BILLING_FAQ = [
  {
    q: "Is there a free trial?",
    a: "Yes — 14 days free, no credit card required to start. Cancel anytime before the trial ends with no charge.",
  },
  {
    q: "What payment methods do you accept?",
    a: "All major credit and debit cards via Stripe. For enterprise plans, we can arrange bank transfer or invoice billing.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel anytime from your account settings. Your access continues until the end of your billing period. No cancellation fees.",
  },
  {
    q: "Is my payment secure?",
    a: "Yes. Payments are processed by Stripe (PCI-DSS Level 1 compliant). Metisfy never stores your card details.",
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-32 pb-20">
        {/* Hero */}
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 tracking-tight">
            Questions
          </h1>
          <p className="text-xl text-gray-500 mt-6 max-w-xl mx-auto">
            Everything you need to know about Metisfy.
          </p>
        </div>

        {/* Product FAQ */}
        <div className="max-w-3xl mx-auto px-6 mt-20">
          <h2 className="text-2xl font-semibold text-gray-900 tracking-tight mb-8">
            About Metisfy
          </h2>
          <div className="space-y-4">
            {PRODUCT_FAQ.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-gray-100 hover:border-gray-200 transition-colors">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none">
                  <h3 className="text-base font-medium text-gray-900">{item.q}</h3>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    className="shrink-0 text-gray-300 group-open:rotate-180 transition-transform">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <div className="px-6 pb-5">
                  <p className="text-gray-500 leading-relaxed">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Billing FAQ */}
        <div className="max-w-3xl mx-auto px-6 mt-20">
          <h2 className="text-2xl font-semibold text-gray-900 tracking-tight mb-8">
            Pricing & Billing
          </h2>
          <div className="space-y-4">
            {BILLING_FAQ.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-gray-100 hover:border-gray-200 transition-colors">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none">
                  <h3 className="text-base font-medium text-gray-900">{item.q}</h3>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    className="shrink-0 text-gray-300 group-open:rotate-180 transition-transform">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <div className="px-6 pb-5">
                  <p className="text-gray-500 leading-relaxed">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto px-6 mt-20">
          <div className="bg-gray-50 rounded-3xl p-12 text-center">
            <h2 className="text-2xl font-semibold text-gray-900 tracking-tight mb-4">
              Still have questions?
            </h2>
            <p className="text-gray-500 mb-8">
              Ask Metisfy directly or get in touch with our team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/ask-metisfy"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors"
              >
                Ask Metisfy
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-gray-600 font-medium rounded-full border border-gray-200 hover:border-gray-300 transition-colors"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
