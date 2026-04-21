"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setState("loading");
    await new Promise((r) => setTimeout(r, 1200));
    setState("success");
  }

  const inputClass =
    "w-full px-4 py-3.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all";

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-32 pb-20">
        {/* Hero */}
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 tracking-tight">
            Get in touch
          </h1>
          <p className="text-xl text-gray-500 mt-6">
            Questions, feedback, or enterprise inquiries — we'd love to hear from you.
          </p>
        </div>

        {/* Form + Details */}
        <div className="max-w-5xl mx-auto px-6 mt-16">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-gray-100 p-8">
                {state === "success" ? (
                  <div className="text-center py-12">
                    <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Message sent
                    </h3>
                    <p className="text-gray-500">
                      Thanks, {name.split(" ")[0]}. We'll be in touch within 2 business days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Your name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jane Smith"
                          required
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jane@example.com"
                          required
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select a topic...</option>
                        <option value="general">General enquiry</option>
                        <option value="enterprise">Enterprise / team pricing</option>
                        <option value="feedback">Platform feedback</option>
                        <option value="bug">Bug report</option>
                        <option value="billing">Billing or subscription</option>
                        <option value="press">Press or partnerships</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us what's on your mind..."
                        required
                        rows={6}
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    {state === "error" && (
                      <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                        Something went wrong. Please try again or email us directly.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={state === "loading" || !name.trim() || !email.trim() || !message.trim()}
                      className="w-full py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                      {state === "loading" ? (
                        <>
                          <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send message
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact details */}
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl border border-gray-100 p-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  Contact details
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="1.5">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Email</p>
                      <a href="mailto:hello@metisfy.com" className="text-gray-900 font-medium hover:text-gray-600 transition-colors">
                        hello@metisfy.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="1.5">
                        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Response time</p>
                      <p className="text-gray-900 font-medium">Within 2 business days</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-100 p-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Quick answers
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  Many questions can be answered instantly by Ask Metisfy — no wait required.
                </p>
                <Link
                  href="/ask-metisfy"
                  className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
                >
                  Ask Metisfy
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              <div className="rounded-2xl border border-gray-100 p-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Specific enquiries
                </h3>
                <div className="space-y-3 text-sm">
                  <p><span className="text-gray-400">Enterprise:</span> <a href="mailto:enterprise@metisfy.com" className="text-gray-900 hover:text-gray-600">enterprise@metisfy.com</a></p>
                  <p><span className="text-gray-400">Privacy:</span> <a href="mailto:privacy@metisfy.com" className="text-gray-900 hover:text-gray-600">privacy@metisfy.com</a></p>
                  <p><span className="text-gray-400">Press:</span> <a href="mailto:press@metisfy.com" className="text-gray-900 hover:text-gray-600">press@metisfy.com</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
