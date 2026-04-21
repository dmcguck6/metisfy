"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function generateCode(name: string): string {
  const clean = name.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 5).padEnd(3, "X");
  const num = Array.from(name).reduce((acc, c) => acc + c.charCodeAt(0), 0) % 900 + 100;
  return `${clean}${num}`;
}

export default function ReferralPage() {
  const [name, setName] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [referralCount, setReferralCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const ob = JSON.parse(localStorage.getItem("metisfy_onboarding") ?? "{}");
    const n = ob.name || "";
    setName(n);
    if (n) setReferralCode(generateCode(n));

    const ref = JSON.parse(localStorage.getItem("metisfy_referral") ?? "{}");
    setReferralCount(ref.count ?? 0);

    // Check if coming from a referral
    const params = new URLSearchParams(window.location.search);
    const refCode = params.get("ref");
    if (refCode) {
      // Track the referral for the referrer (in same browser / demo)
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith("metisfy_referral_code_")) {
          const stored = JSON.parse(localStorage.getItem(key) ?? "{}");
          if (stored.code === refCode) {
            const newCount = (stored.count ?? 0) + 1;
            localStorage.setItem(key, JSON.stringify({ ...stored, count: newCount }));
          }
        }
      }
    }
  }, []);

  useEffect(() => {
    if (referralCode && name) {
      try {
        const key = `metisfy_referral_code_${referralCode}`;
        const existing = JSON.parse(localStorage.getItem(key) ?? "{}");
        if (!existing.code) {
          localStorage.setItem(key, JSON.stringify({ code: referralCode, name, count: referralCount, createdAt: new Date().toISOString() }));
        }
        setReferralCount(existing.count ?? 0);
      } catch {}
    }
  }, [referralCode, name, referralCount]);

  const shareUrl = referralCode ? `https://metisfy.com/onboarding?ref=${referralCode}` : "";
  const freeMonths = Math.floor(referralCount / 1);

  function copyLink() {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true); setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section
          className="py-20 lg:py-28 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1a0845 0%, #2D1B69 50%, #6B46C1 100%)" }}
        >
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <div className="relative max-w-3xl mx-auto px-6 text-center">
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5" style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.8)" }}>
              Referral Program
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
              Give a colleague a free week.<br />Get a free month.
            </h1>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.65)" }}>
              When someone you refer starts a trial and converts to paid, you earn one free month. No limit on how many you refer.
            </p>
          </div>
        </section>

        {/* Your code */}
        <section className="bg-white py-16 lg:py-20 border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-6">
            {mounted && referralCode ? (
              <div className="text-center">
                <p className="text-sm font-semibold text-gray-500 mb-2">Your unique referral link</p>
                <div className="bg-gray-50 rounded-2xl px-6 py-4 border border-gray-200 font-mono text-sm text-gray-700 mb-4 break-all">
                  {shareUrl}
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={copyLink}
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white transition-colors"
                    style={{ background: copied ? "#059669" : "#6B46C1" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    {copied ? "Copied!" : "Copy link"}
                  </button>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm border border-gray-200 text-gray-700 hover:border-[#0077B5] hover:text-[#0077B5] transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    Share on LinkedIn
                  </a>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-gray-500 text-sm mb-4">Complete your onboarding to get your referral code.</p>
                <a href="/onboarding" className="inline-flex items-center gap-2 px-6 py-3 bg-[#6B46C1] text-white font-bold rounded-xl text-sm hover:bg-[#553C9A] transition-colors">
                  Complete onboarding
                </a>
              </div>
            )}
          </div>
        </section>

        {/* Stats */}
        {mounted && referralCount > 0 && (
          <section className="bg-gray-50 py-12 border-b border-gray-100">
            <div className="max-w-3xl mx-auto px-6">
              <div className="grid grid-cols-2 gap-5 max-w-sm mx-auto">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5 text-center">
                  <p className="text-3xl font-bold text-gray-900 mb-0.5">{referralCount}</p>
                  <p className="text-xs text-gray-400 font-medium">People referred</p>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5 text-center">
                  <p className="text-3xl font-bold text-[#6B46C1] mb-0.5">{freeMonths}</p>
                  <p className="text-xs text-gray-400 font-medium">Free months earned</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* How it works */}
        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>How it works</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { step: "01", title: "Share your link", body: "Copy your unique referral link and share it with colleagues, your team, or your network." },
                { step: "02", title: "They start a trial", body: "When someone uses your link to start a 3-day trial, they're tracked as your referral." },
                { step: "03", title: "You earn a free month", body: "When they convert to a paid plan, one free month is credited to your account. No limit." },
              ].map((s) => (
                <div key={s.step} className="flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center">
                    <span className="text-sm font-bold text-[#6B46C1]">{s.step}</span>
                  </div>
                  <h3 className="font-bold text-gray-900">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.body}</p>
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
