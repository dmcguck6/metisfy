import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Metisfy",
  description: "How Metisfy collects, uses, and protects your information.",
};

const SECTIONS = [
  {
    title: "Information we collect",
    content: [
      "**Account information.** When you create an account, we collect your name and email address.",
      "**Usage data.** We collect information about how you interact with the platform — which modules you complete, which insights you read, and how you use the AI assistant. This data is used to personalise your experience and improve the platform.",
      "**Assessment responses.** When you complete the Know Yourself assessment or Strength Spotter, your responses are stored locally in your browser (localStorage) and are not transmitted to our servers unless you explicitly share them.",
      "**Communications.** If you contact us via the contact form or email, we retain that correspondence.",
    ],
  },
  {
    title: "How we use your information",
    content: [
      "**To deliver the service.** Your information enables us to provide personalized leadership insights, track your module progress, and power the AI assistant.",
      "**To improve the platform.** Aggregated, anonymised usage data helps us understand which parts of the platform are most valuable and where we can improve.",
      "**To communicate with you.** We may send you product updates, new content notifications, or responses to your support enquiries. You can opt out of marketing emails at any time.",
      "**We do not sell your data.** We do not sell, rent, or share your personal information with third parties for marketing purposes.",
    ],
  },
  {
    title: "AI assistant and your conversations",
    content: [
      "**Conversations with Metisfy AI.** When you use the Ask Metisfy feature, your messages are sent to our AI provider (Anthropic) to generate responses. These conversations are processed in accordance with Anthropic's privacy policy.",
      "**No persistent conversation storage.** We do not store the content of your AI conversations on our servers. Each session starts fresh.",
      "**Context grounding.** Your questions are answered using Metisfy's curated knowledge base. We do not use your conversations to train AI models.",
    ],
  },
  {
    title: "Data retention",
    content: [
      "**Account data** is retained for as long as your account is active. You may request deletion at any time.",
      "**Assessment data** stored in your browser (localStorage) persists until you clear your browser data or use the 'Reset progress' function in the platform.",
      "**Contact enquiries** are retained for up to 2 years to maintain a record of support interactions.",
    ],
  },
  {
    title: "Cookies",
    content: [
      "We use essential cookies to keep you logged in and maintain your session. We do not use advertising or tracking cookies.",
      "We may use analytics tools (such as anonymised page-view tracking) to understand platform usage. These tools do not identify you personally.",
    ],
  },
  {
    title: "Your rights",
    content: [
      "**Access.** You have the right to request a copy of the personal data we hold about you.",
      "**Correction.** If any information we hold is inaccurate, you may request it be corrected.",
      "**Deletion.** You may request deletion of your account and associated data at any time.",
      "**Portability.** You may request your data in a portable format.",
      "To exercise any of these rights, contact us at privacy@metisfy.com.",
    ],
  },
  {
    title: "Security",
    content: [
      "We take reasonable technical and organizational measures to protect your data from unauthorized access, loss, or disclosure. All data is transmitted over HTTPS.",
      "No method of transmission or storage is 100% secure. If you believe your account has been compromised, contact us immediately at security@metisfy.com.",
    ],
  },
  {
    title: "Changes to this policy",
    content: [
      "We may update this privacy policy from time to time. When we make material changes, we will notify you via email or a prominent notice on the platform. The date of the most recent update is shown at the bottom of this page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white py-14 border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-6">
            <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest mb-3">Legal</p>
            <h1 className="text-4xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              Privacy Policy
            </h1>
            <p className="text-gray-500 text-sm">Last updated: 1 April 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="bg-gray-50 py-14 lg:py-16">
          <div className="max-w-3xl mx-auto px-6 space-y-2">
            {/* Intro */}
            <div className="bg-white rounded-xl border border-gray-100 p-7 mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                Metisfy (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This policy explains what information we collect, how we use it, and what rights you have in relation to your data. If you have questions, contact us at <a href="mailto:privacy@metisfy.com" className="text-[#6B46C1] underline">privacy@metisfy.com</a>.
              </p>
            </div>

            {SECTIONS.map((section) => (
              <div key={section.title} className="bg-white rounded-xl border border-gray-100 p-7">
                <h2 className="text-base font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                  {section.title}
                </h2>
                <ul className="space-y-3">
                  {section.content.map((item, i) => {
                    // Render bold text by splitting on **
                    const parts = item.split(/\*\*(.*?)\*\*/g);
                    return (
                      <li key={i} className="text-sm text-gray-700 leading-relaxed">
                        {parts.map((part, j) =>
                          j % 2 === 1 ? <strong key={j} className="font-semibold text-gray-900">{part}</strong> : part
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {/* Contact */}
            <div className="bg-[#F5F3FF] rounded-xl border border-[#EDE9FE] p-7">
              <h2 className="text-base font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                Contact us
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                For privacy-related enquiries, contact us at{" "}
                <a href="mailto:privacy@metisfy.com" className="text-[#6B46C1] underline font-medium">
                  privacy@metisfy.com
                </a>
                . We aim to respond to all requests within 5 business days.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
