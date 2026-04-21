import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Page not found — Metisfy",
  description: "The page you're looking for doesn't exist. Head back to Metisfy and keep developing.",
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-24 bg-white">
        <div className="max-w-lg mx-auto px-6 text-center">
          {/* Big 404 */}
          <div
            className="text-[120px] font-bold leading-none mb-6 select-none"
            style={{
              fontFamily: "var(--font-bricolage), sans-serif",
              background: "linear-gradient(135deg, #EDE9FE, #DDD6FE)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            404
          </div>

          <h1
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            This page doesn&rsquo;t exist
          </h1>

          <p className="text-gray-500 leading-relaxed mb-8">
            Good leaders know when to change course. This one doesn&rsquo;t exist — but everything you need is one click away.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#6B46C1] text-white font-semibold rounded-xl hover:bg-[#5a38a8] transition-all hover:-translate-y-0.5 shadow-sm text-sm"
            >
              Back to homepage
            </Link>
            <Link
              href="/ask-metisfy"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-[#6B46C1] hover:text-[#6B46C1] transition-all text-sm"
            >
              Ask Metisfy a question
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100">
            <p className="text-sm text-gray-400 mb-4">Looking for something specific?</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                { label: "Development Hub", href: "/development-hub" },
                { label: "Leadership Quiz", href: "/quiz" },
                { label: "Dashboard", href: "/dashboard" },
                { label: "Pricing", href: "/pricing" },
                { label: "About", href: "/about" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-xs font-semibold text-[#6B46C1] bg-[#F5F3FF] border border-[#EDE9FE] px-3 py-1.5 rounded-full hover:bg-[#EDE9FE] transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
