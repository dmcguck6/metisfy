"use client";

import Link from "next/link";

// VERSION D3: "Minimal Enterprise" - Apple-style, lots of whitespace, elegant simplicity
// Clean, sophisticated, premium feel
// IMPROVED: Stronger value prop, better hierarchy, source transparency emphasis

function Logo({ name }: { name: string }) {
  const logos: Record<string, React.ReactNode> = {
    Stripe: (
      <svg viewBox="0 0 60 25" className="h-5">
        <path fill="#635BFF" d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.8 1.545-2.212 1.545-1.901 0-4.934-.893-6.927-2.115l-.89 5.555c1.962 1.09 5.463 1.97 8.478 1.97 2.618 0 4.791-.605 6.336-1.822 1.663-1.305 2.467-3.178 2.467-5.546 0-4.118-2.528-5.79-6.954-7.458z"/>
      </svg>
    ),
    Shopify: (
      <svg viewBox="0 0 109 40" className="h-5">
        <path fill="#95BF47" d="M27.4 7.6c0-.1-.1-.2-.2-.2s-1.2-.1-1.2-.1l-1-1c-.1-.1-.3-.1-.4-.1l-.7 14.5 5.4-1.2S27.5 7.8 27.4 7.6z"/>
        <path fill="#5E8E3E" d="M24 6.2l-.7.2c-.1-.2-.2-.5-.3-.8-.5-1-1.2-1.5-2.1-1.5h-.2c-.1-.1-.2-.2-.3-.2-.6-.7-1.4-1-2.3-1-1.8.1-3.6 1.4-5 3.7-.9 1.7-1.7 3.8-1.9 5.4-1.9.6-3.3 1-3.3 1-.9.3-1 .3-1.1 1.2 0 .6-2.6 20-2.6 20l19.5 3.7V6c-.4.1-.7.1-.7.2z"/>
      </svg>
    ),
    Notion: (
      <svg viewBox="0 0 100 100" className="h-6">
        <path fill="#000" d="M6.017 4.313l55.333-4.087c6.797-.583 8.543-.19 12.817 2.917l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277-1.553 6.807-6.99 7.193L24.467 99.967c-4.08.193-6.023-.39-8.16-3.113L3.3 79.94c-2.333-3.113-3.3-5.443-3.3-8.167V11.113c0-3.497 1.553-6.413 6.017-6.8z"/>
      </svg>
    ),
    Figma: (
      <svg viewBox="0 0 38 57" className="h-6">
        <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/>
        <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/>
        <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/>
        <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/>
        <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/>
      </svg>
    ),
    Linear: (
      <svg viewBox="0 0 100 100" className="h-5">
        <path fill="#5E6AD2" d="M1.22541 61.5228c-.2225-.9485.90748-1.5459 1.59638-.857L39.3342 97.1782c.6889.6889.0915 1.8189-.857 1.5765C17.1419 93.9498 5.03053 81.8384 1.22541 61.5228zM99.9999 50c0 27.6142-22.3858 50-50 50-7.6151 0-14.8451-1.7029-21.3054-4.7532l66.0586-66.0586C98.2971 35.1549 99.9999 42.3849 99.9999 50z"/>
      </svg>
    ),
    Vercel: (
      <svg viewBox="0 0 76 65" className="h-4">
        <path fill="#000" d="M37.5274 0L75.0548 65H0L37.5274 0Z"/>
      </svg>
    ),
  };
  return logos[name] || <span className="text-gray-400 font-medium">{name}</span>;
}

export default function LandingD3() {
  return (
    <div className="min-h-screen bg-white">
      {/* Ultra Minimal Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="text-2xl font-semibold tracking-tight text-gray-900">Metisfy</span>
          <div className="hidden md:flex items-center gap-10">
            <Link href="/enterprise" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Enterprise</Link>
            <Link href="/pricing" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Pricing</Link>
            <Link href="/about" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">About</Link>
            <Link href="/login" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Sign In</Link>
          </div>
          <Link href="/join" className="text-sm font-medium text-white bg-gray-900 px-6 py-3 rounded-full hover:bg-gray-800 transition-colors flex items-center gap-2">
            Get Started
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </nav>

      {/* Hero - Lots of Whitespace */}
      <main className="pt-44 pb-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          {/* Differentiator badge */}
          <div className="inline-flex items-center gap-2 bg-gray-50 text-gray-600 px-4 py-2 rounded-full text-sm mb-10 border border-gray-100">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Every answer cites its sources
          </div>

          <h1 className="text-6xl md:text-8xl font-semibold text-gray-900 leading-[1.05] tracking-tight">
            Leadership advice
            <br />
            <span className="text-gray-300">you can verify.</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-500 mt-10 max-w-2xl mx-auto leading-relaxed font-light">
            100+ professors from Stanford, Harvard, and MIT.
            <br />
            Research-backed guidance, available 24/7.
          </p>

          <div className="mt-14 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/join"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors text-lg"
            >
              Start Free Trial
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-10 py-5 text-gray-600 font-medium rounded-full hover:text-gray-900 border border-gray-200 hover:border-gray-300 transition-colors text-lg"
            >
              Contact Sales
            </Link>
          </div>
        </div>

        {/* Logo Cloud - Clean */}
        <div className="mt-32 max-w-4xl mx-auto px-6">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-gray-400 mb-10">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
            {["Stripe", "Shopify", "Notion", "Figma", "Linear", "Vercel"].map((company) => (
              <div key={company} className="opacity-40 hover:opacity-100 transition-opacity">
                <Logo name={company} />
              </div>
            ))}
          </div>
        </div>

        {/* Simple Stats */}
        <div className="mt-40 max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-16 border-t border-b border-gray-100 py-16">
            {[
              { value: "100+", label: "Professors" },
              { value: "94%", label: "Actionable" },
              { value: "24/7", label: "Available" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-5xl md:text-7xl font-light text-gray-900 tracking-tight">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-3 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features - Clean Grid */}
        <div className="mt-40 max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 text-center tracking-tight mb-6">
            Built for enterprise.
          </h2>
          <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Everything your team needs to develop better leaders.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Source Transparency",
                desc: "Every answer shows exactly which research it draws from. No black boxes. Full citations.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                )
              },
              {
                title: "Enterprise Security",
                desc: "SOC 2 Type II certified. GDPR compliant. SSO/SAML. Your data never trains our models.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )
              },
              {
                title: "Team Analytics",
                desc: "Track engagement across your organization. See trending topics and development patterns.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                )
              },
              {
                title: "24/7 Availability",
                desc: "No scheduling. No waiting. Leadership advice when your managers need it most.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all">
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 mb-5">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-40 max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <blockquote className="p-10 rounded-2xl bg-gray-50">
              <p className="text-xl text-gray-700 leading-relaxed">
                "Metisfy replaced our executive coaching program. 200 managers now have access to world-class advice — 24/7."
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-200" />
                <div>
                  <p className="text-gray-900 font-medium">Sarah Chen</p>
                  <p className="text-gray-400 text-sm">VP of People, Series C Fintech</p>
                </div>
              </footer>
            </blockquote>
            <blockquote className="p-10 rounded-2xl bg-gray-50">
              <p className="text-xl text-gray-700 leading-relaxed">
                "The source citations changed everything. My managers trust the advice because they can see exactly where it comes from."
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-200" />
                <div>
                  <p className="text-gray-900 font-medium">Marcus Williams</p>
                  <p className="text-gray-400 text-sm">Head of L&D, Enterprise SaaS</p>
                </div>
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Pricing Teaser */}
        <div className="mt-40 max-w-xl mx-auto px-6 text-center">
          <p className="text-gray-400 text-sm uppercase tracking-wider mb-4">Simple Pricing</p>
          <p className="text-6xl md:text-7xl font-light text-gray-900 tracking-tight">
            $24
            <span className="text-2xl text-gray-400">/mo</span>
          </p>
          <p className="text-gray-500 mt-4">per manager, billed annually</p>
          <p className="text-gray-400 mt-2 text-sm">Compare to $400/hr for traditional executive coaching</p>

          {/* Trust badges */}
          <div className="mt-10 flex items-center justify-center gap-8 text-gray-300">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-sm">SOC 2</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm">GDPR</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-sm">SSO/SAML</span>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-40 max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight">
            Start building better leaders.
          </h2>
          <p className="text-xl text-gray-400 mt-4">Join hundreds of teams already using Metisfy.</p>
          <div className="mt-10">
            <Link
              href="/join"
              className="inline-flex items-center justify-center gap-2 px-12 py-6 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors text-lg"
            >
              Start Free Trial
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <p className="text-sm text-gray-400 mt-6">No credit card required · Free 14-day trial</p>
        </div>
      </main>

      {/* Footer - Minimal */}
      <footer className="border-t border-gray-100 py-16 mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <span className="text-xl font-semibold text-gray-900">Metisfy</span>
              <p className="text-gray-400 text-sm mt-2">Research-backed leadership development.</p>
            </div>
            <div className="flex items-center gap-10 text-sm text-gray-400">
              <Link href="/about" className="hover:text-gray-900 transition-colors">About</Link>
              <Link href="/enterprise" className="hover:text-gray-900 transition-colors">Enterprise</Link>
              <Link href="/privacy" className="hover:text-gray-900 transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-gray-900 transition-colors">Terms</Link>
              <Link href="/security" className="hover:text-gray-900 transition-colors">Security</Link>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-gray-100 text-sm text-gray-300">
            © 2026 Metisfy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
