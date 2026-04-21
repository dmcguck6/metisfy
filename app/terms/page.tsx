import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service — Metisfy",
  description: "The terms and conditions that govern your use of the Metisfy platform.",
};

const SECTIONS = [
  {
    title: "1. Acceptance of terms",
    content:
      "By accessing or using the Metisfy platform (the 'Service'), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service. We may update these terms from time to time; continued use of the Service constitutes acceptance of any changes.",
  },
  {
    title: "2. Description of service",
    content:
      "Metisfy provides an AI-powered leadership development platform that includes a curated knowledge base, interactive learning modules, leadership assessments, and an AI-powered assistant. The Service is designed for personal and professional development purposes only.",
  },
  {
    title: "3. Accounts",
    content:
      "To access certain features of the Service, you may need to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You must provide accurate, current, and complete information and keep your account information updated. You may not share your account with others or create accounts for the purpose of abuse or circumventing limitations.",
  },
  {
    title: "4. Acceptable use",
    content:
      "You agree to use the Service only for lawful purposes and in a way that does not infringe the rights of others. You must not: (a) use the Service to harass, abuse, or harm any person; (b) attempt to gain unauthorized access to any part of the Service or its related systems; (c) use automated tools to scrape or extract content from the Service in bulk; (d) use the Service to generate or distribute harmful, misleading, or deceptive content; (e) attempt to reverse-engineer, decompile, or extract the underlying AI models or knowledge base.",
  },
  {
    title: "5. AI-generated content",
    content:
      "The Metisfy AI assistant generates responses based on a curated leadership knowledge base. While we strive for accuracy and quality, AI-generated content may sometimes be incomplete, inaccurate, or not applicable to your specific situation. The content provided by the Service — including AI responses, insights, and recommendations — is for informational and educational purposes only and does not constitute professional coaching, psychological, legal, or medical advice. You should exercise your own judgement when applying any advice.",
  },
  {
    title: "6. Intellectual property",
    content:
      "All content on the Metisfy platform — including the knowledge base, module content, design, and software — is owned by or licensed to Metisfy and is protected by applicable intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from our content without our express written permission. Your own assessment responses and personal data remain yours.",
  },
  {
    title: "7. Subscription and payment",
    content:
      "Some features of the Service may require a paid subscription. Subscription fees are charged in advance and are non-refundable except where required by law. We reserve the right to modify our pricing with reasonable notice. If you cancel your subscription, you will retain access until the end of your current billing period.",
  },
  {
    title: "8. Termination",
    content:
      "We may suspend or terminate your access to the Service at any time, with or without notice, if we believe you have violated these Terms or if we discontinue the Service. You may terminate your account at any time by contacting us. Upon termination, your right to use the Service ceases immediately.",
  },
  {
    title: "9. Disclaimer of warranties",
    content:
      "The Service is provided 'as is' without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or free from harmful components. To the fullest extent permitted by law, we disclaim all implied warranties, including warranties of merchantability, fitness for a particular purpose, and non-infringement.",
  },
  {
    title: "10. Limitation of liability",
    content:
      "To the maximum extent permitted by applicable law, Metisfy shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising out of or in connection with the Service. Our total aggregate liability to you shall not exceed the amount you paid us in the 12 months preceding the claim.",
  },
  {
    title: "11. Governing law",
    content:
      "These Terms shall be governed by and construed in accordance with the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.",
  },
  {
    title: "12. Contact",
    content:
      "If you have any questions about these Terms, please contact us at legal@metisfy.com.",
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white py-14 border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-6">
            <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest mb-3">Legal</p>
            <h1 className="text-4xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              Terms of Service
            </h1>
            <p className="text-gray-500 text-sm">Last updated: 1 April 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="bg-gray-50 py-14 lg:py-16">
          <div className="max-w-3xl mx-auto px-6">
            {/* Intro */}
            <div className="bg-[#F5F3FF] rounded-xl border border-[#EDE9FE] p-6 mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                Please read these Terms of Service carefully before using Metisfy. These terms form a legal agreement between you and Metisfy. If you have any questions, contact us before using the Service.
              </p>
            </div>

            <div className="space-y-2">
              {SECTIONS.map((section) => (
                <div key={section.title} className="bg-white rounded-xl border border-gray-100 p-7">
                  <h2 className="text-base font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                    {section.title}
                  </h2>
                  <p className="text-sm text-gray-700 leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
