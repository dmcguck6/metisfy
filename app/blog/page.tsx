import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FinalCTASection } from "../components/MidPageCTA";

export const metadata: Metadata = {
  title: "Blog — Metisfy",
  description: "Leadership insights, frameworks and thinking from the Metisfy team.",
};

const POSTS = [
  {
    slug: "cost-of-unclear-leadership",
    category: "Leadership Fundamentals",
    title: "The Hidden Cost of Unclear Leadership",
    date: "2 April 2026",
    readTime: "6 min read",
    summary:
      "When leaders are vague — about expectations, direction, or decisions — teams don't just slow down. They fill the gap with anxiety, politics, and wasted effort. Here's what clarity actually costs, and how to create it.",
    author: "Metisfy Editorial",
  },
  {
    slug: "self-awareness-transforms-teams",
    category: "Self-Development",
    title: "How Self-Awareness Transforms the Teams Around You",
    date: "18 March 2026",
    readTime: "8 min read",
    summary:
      "The most effective leaders aren't necessarily the smartest or most experienced — they're the ones who understand how they show up for others. Self-awareness is a multiplier for every other leadership skill you have.",
    author: "Metisfy Editorial",
  },
  {
    slug: "leading-through-uncertainty",
    category: "Change & Resilience",
    title: "Leading Through Uncertainty: 5 Evidence-Based Approaches",
    date: "5 March 2026",
    readTime: "7 min read",
    summary:
      "Uncertainty isn't a temporary condition to be managed — it's the permanent backdrop of leadership. These five approaches, drawn from real leadership research, help you lead confidently when you can't see the full picture.",
    author: "Metisfy Editorial",
  },
  {
    slug: "trust-currency-of-leadership",
    category: "Team Dynamics",
    title: "Trust: The Currency of Effective Leadership",
    date: "20 February 2026",
    readTime: "5 min read",
    summary:
      "You can't mandate trust, buy it, or fake it for long. But you can build it deliberately — one interaction at a time. This piece breaks down the three dimensions of trust that matter most in leadership relationships.",
    author: "Metisfy Editorial",
  },
  {
    slug: "servant-leadership-in-practice",
    category: "Leadership Styles",
    title: "Servant Leadership in Practice: Beyond the Buzzword",
    date: "8 February 2026",
    readTime: "9 min read",
    summary:
      "Servant leadership has been misunderstood as simply being 'nice' or putting others before outcomes. The reality is more nuanced — and more demanding. Here's what it actually looks like when done well.",
    author: "Metisfy Editorial",
  },
  {
    slug: "feedback-that-changes-behavior",
    category: "Communication",
    title: "The Anatomy of Feedback That Actually Changes Behavior",
    date: "25 January 2026",
    readTime: "6 min read",
    summary:
      "Most feedback fails — not because it's untrue, but because it triggers defensiveness rather than openness. Understanding what makes feedback land differently is one of the most valuable skills any leader can develop.",
    author: "Metisfy Editorial",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  "Leadership Fundamentals": "bg-[#F5F3FF] text-[#6B46C1] border-[#EDE9FE]",
  "Self-Development": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Change & Resilience": "bg-amber-50 text-amber-700 border-amber-200",
  "Team Dynamics": "bg-sky-50 text-sky-700 border-sky-200",
  "Leadership Styles": "bg-rose-50 text-rose-700 border-rose-200",
  "Communication": "bg-violet-50 text-violet-700 border-violet-200",
};

export default function BlogPage() {
  const featured = POSTS[0];
  const rest = POSTS.slice(1);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white py-16 lg:py-20 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                The Metisfy Blog
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Practical leadership thinking — grounded in real experience, not management theory. New posts every two weeks.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Featured post */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-10 group hover:shadow-md hover:border-gray-200 transition-all">
              <div className="p-8 lg:p-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${CATEGORY_COLORS[featured.category] ?? "bg-gray-50 text-gray-600 border-gray-100"}`}>
                    {featured.category}
                  </span>
                  <span className="text-xs text-gray-400">Featured</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 group-hover:text-[#6B46C1] transition-colors"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                  {featured.title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6 max-w-2xl">{featured.summary}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#6B46C1] text-white text-xs font-bold flex items-center justify-center">M</div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{featured.author}</p>
                      <p className="text-xs text-gray-400">{featured.date} · {featured.readTime}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[#6B46C1] font-semibold text-sm group-hover:gap-3 transition-all">
                    Read article
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            {/* Post grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <article key={post.slug} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md hover:border-gray-200 transition-all flex flex-col">
                  <div className="p-6 flex flex-col flex-1">
                    <span className={`self-start text-[11px] font-bold px-2.5 py-1 rounded-full border mb-4 ${CATEGORY_COLORS[post.category] ?? "bg-gray-50 text-gray-600 border-gray-100"}`}>
                      {post.category}
                    </span>
                    <h3 className="text-base font-bold text-gray-900 mb-3 leading-snug group-hover:text-[#6B46C1] transition-colors flex-1"
                      style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-5">{post.summary}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                      <p className="text-xs text-gray-400">{post.date} · {post.readTime}</p>
                      <span className="text-xs font-semibold text-[#6B46C1] group-hover:underline">Read →</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="text-center text-sm text-gray-400 mt-12">More articles coming soon. Subscribe to get notified.</p>
          </div>
        </section>

        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
