"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ARCHETYPE_LABELS: Record<string, string> = {
  visionary: "The Visionary",
  servant: "The Servant Leader",
  strategist: "The Strategist",
  catalyst: "The Catalyst",
  anchor: "The Anchor",
  connector: "The Connector",
};

export default function CertificatePage() {
  const [name, setName] = useState("Leader");
  const [archetype, setArchetype] = useState("The Leader");
  const [completionDate, setCompletionDate] = useState("");
  const [earned, setEarned] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const ob = JSON.parse(localStorage.getItem("metisfy_onboarding") ?? "{}");
    const modules = JSON.parse(localStorage.getItem("metisfy_modules") ?? "{}");
    const completedCount = Object.values(modules).filter(Boolean).length;

    setName(ob.name || "Leader");
    const archetypeId = ob.archetypeId || "anchor";
    setArchetype(ARCHETYPE_LABELS[archetypeId] ?? "The Leader");
    setEarned(completedCount >= 6);

    // Find latest module completion date
    const assessment = JSON.parse(localStorage.getItem("metisfy_assessment") ?? "{}");
    const date = assessment.completedAt
      ? new Date(assessment.completedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
      : new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    setCompletionDate(date);
  }, []);

  function handlePrint() { window.print(); }

  const linkedInText = encodeURIComponent(
    `🎓 I've just completed the Metisfy Leadership Development Program and earned my certificate as ${archetype}.\n\nMetisfy combines 30 years of real leadership experience with AI to deliver practical, personalized guidance. If you're serious about your leadership development, check it out.\n\nhttps://metisfy.com`
  );

  if (!mounted) return null;

  return (
    <>
      <div className="print:hidden">
        <Navbar />
      </div>
      <main className="flex-1 bg-gray-50 min-h-screen print:bg-white print:min-h-0">
        {/* Actions bar — hidden on print */}
        <div className="print:hidden bg-white border-b border-gray-100 py-4">
          <div className="max-w-4xl mx-auto px-6 flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-lg font-bold text-gray-900">Your Certificate</h1>
              {!earned && <p className="text-xs text-amber-600 mt-0.5">Complete all 6 Leadership Pillars to earn this certificate.</p>}
            </div>
            <div className="flex gap-3">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:border-gray-300 transition-colors bg-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" />
                </svg>
                Download PDF
              </button>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=https://metisfy.com&summary=${linkedInText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors"
                style={{ background: "#0077B5" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                Share on LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Certificate */}
        <div className="max-w-4xl mx-auto px-6 py-10 print:p-0 print:max-w-none">
          <div
            className="relative bg-white rounded-3xl overflow-hidden shadow-2xl print:shadow-none print:rounded-none"
            style={{
              border: "3px solid #6B46C1",
              minHeight: 520,
            }}
            id="certificate"
          >
            {/* Top purple bar */}
            <div
              className="h-3"
              style={{ background: "linear-gradient(90deg, #2D1B69, #6B46C1, #9B82F0)" }}
            />

            {/* Corner ornaments */}
            <div className="absolute top-6 left-6 w-16 h-16 opacity-10" style={{ background: "radial-gradient(circle, #6B46C1, transparent)" }} />
            <div className="absolute top-6 right-6 w-16 h-16 opacity-10" style={{ background: "radial-gradient(circle, #6B46C1, transparent)" }} />
            <div className="absolute bottom-6 left-6 w-16 h-16 opacity-10" style={{ background: "radial-gradient(circle, #6B46C1, transparent)" }} />
            <div className="absolute bottom-6 right-6 w-16 h-16 opacity-10" style={{ background: "radial-gradient(circle, #6B46C1, transparent)" }} />

            <div className="relative px-10 sm:px-16 py-12 text-center">
              {/* Logo area */}
              <div className="flex items-center justify-center gap-2 mb-8">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2D1B69, #6B46C1)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-gray-900" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>Metisfy</span>
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">Certificate of Achievement</p>

              <p className="text-sm text-gray-500 mb-3">This certifies that</p>

              <h2
                className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif", letterSpacing: "-0.02em" }}
              >
                {name}
              </h2>

              <p className="text-sm text-gray-500 mb-3">has successfully completed the</p>

              <h3
                className="text-xl sm:text-2xl font-bold mb-2"
                style={{ color: "#6B46C1", fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Metisfy Leadership Development Program
              </h3>

              <p className="text-sm text-gray-500 mb-5">and has been identified as</p>

              <div
                className="inline-block px-6 py-3 rounded-2xl mb-6"
                style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)", border: "2px solid #DDD6FE" }}
              >
                <p className="text-2xl sm:text-3xl font-bold" style={{ color: "#4C1D95", fontFamily: "var(--font-playfair), Georgia, serif" }}>
                  {archetype}
                </p>
              </div>

              <p className="text-sm text-gray-500 mb-2">across all 6 Leadership Pillars</p>
              <p className="text-xs text-gray-400 mb-8">Completed: {completionDate}</p>

              {/* Seal */}
              <div className="flex items-center justify-center gap-8">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #2D1B69, #6B46C1)" }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">All 6 Pillars</p>
                </div>
                <div className="w-px h-12 bg-gray-200" />
                <div className="flex flex-col items-center gap-1">
                  <div className="w-16 h-16 rounded-full bg-amber-50 border-2 border-amber-200 flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#D97706">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">30 Yrs Experience</p>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div
              className="h-2"
              style={{ background: "linear-gradient(90deg, #9B82F0, #6B46C1, #2D1B69)" }}
            />
          </div>

          {!earned && (
            <div className="mt-6 bg-amber-50 rounded-2xl border border-amber-100 p-5 flex items-start gap-3 print:hidden">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
              </svg>
              <div>
                <p className="text-sm font-semibold text-amber-900 mb-1">Complete all 6 pillars to earn this certificate</p>
                <p className="text-sm text-amber-700">This is a preview. Head to the Development Hub to finish your remaining pillars.</p>
                <Link href="/development-hub" className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 hover:underline">
                  Go to Development Hub →
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <div className="print:hidden">
        <Footer />
      </div>

      <style>{`
        @media print {
          @page { margin: 0.5in; size: landscape; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
    </>
  );
}
