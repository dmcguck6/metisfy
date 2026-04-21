import Link from "next/link";

const PLATFORM = [
  { label: "Development Hub", href: "/development-hub" },
  { label: "Ask Metisfy", href: "/ask-metisfy" },
  { label: "Insights", href: "/insights" },
  { label: "Dashboard", href: "/dashboard" },
];
const RESOURCES = [
  { label: "Leadership Library", href: "/library" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];
const COMPANY = [
  { label: "About", href: "/about" },
  { label: "Enterprise", href: "/enterprise" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      {/* CTA Section */}
      <div className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-semibold text-gray-900 tracking-tight">
            Start building better leaders.
          </h2>
          <p className="text-gray-500 mt-3">Join hundreds of teams already using Metisfy.</p>
          <div className="mt-8">
            <Link
              href="/join"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors"
            >
              Start Free Trial
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <p className="text-sm text-gray-400 mt-4">No credit card required</p>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <span className="text-xl font-semibold text-gray-900">Metisfy</span>
            <p className="text-sm text-gray-500 mt-4 leading-relaxed">
              Research-backed leadership development. 100+ professors. Every answer cites its sources.
            </p>
            {/* Trust badges */}
            <div className="mt-6 flex items-center gap-4 text-gray-300">
              <div className="flex items-center gap-1.5 text-xs">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                SOC 2
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                GDPR
              </div>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-5">Platform</h4>
            <ul className="space-y-3 text-sm">
              {PLATFORM.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-gray-500 hover:text-gray-900 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-5">Resources</h4>
            <ul className="space-y-3 text-sm">
              {RESOURCES.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-gray-500 hover:text-gray-900 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-5">Company</h4>
            <ul className="space-y-3 text-sm">
              {COMPANY.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-gray-500 hover:text-gray-900 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© 2026 Metisfy. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-gray-900 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-900 transition-colors">Terms</Link>
            <Link href="/security" className="hover:text-gray-900 transition-colors">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
