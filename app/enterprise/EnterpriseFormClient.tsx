"use client";

import { useState } from "react";

const TEAM_SIZES = ["1–10", "11–50", "51–200", "201–500", "500+"];

export default function EnterpriseFormClient() {
  const [form, setForm] = useState({ name: "", email: "", organization: "", teamSize: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.organization) return;
    setSubmitting(true);
    // Persist locally (demo — no backend)
    try {
      const existing = JSON.parse(localStorage.getItem("metisfy_enterprise_enquiries") ?? "[]");
      localStorage.setItem("metisfy_enterprise_enquiries", JSON.stringify([
        ...existing,
        { ...form, submittedAt: new Date().toISOString() },
      ]));
    } catch {}
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
        <div className="w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-4" style={{ background: "linear-gradient(135deg, #2D1B69, #6B46C1)" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
          Enquiry received
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">
          Thanks, {form.name.split(" ")[0]}. We&rsquo;ll review your details and get back to you within 48 hours with a tailored proposal for {form.organization}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">Your name <span className="text-red-400">*</span></label>
          <input
            type="text"
            required
            placeholder="Sarah Thompson"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none transition-all"
            onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">Work email <span className="text-red-400">*</span></label>
          <input
            type="email"
            required
            placeholder="sarah@company.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none transition-all"
            onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">Organization <span className="text-red-400">*</span></label>
          <input
            type="text"
            required
            placeholder="Acme Ltd"
            value={form.organization}
            onChange={(e) => update("organization", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none transition-all"
            onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">Team size</label>
          <select
            value={form.teamSize}
            onChange={(e) => update("teamSize", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none bg-white transition-all"
            onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
          >
            <option value="">Select range…</option>
            {TEAM_SIZES.map((s) => <option key={s} value={s}>{s} people</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1.5">What are you trying to achieve?</label>
        <textarea
          rows={4}
          placeholder="Tell us about your leadership development goals, current challenges, or what you'd like Metisfy to help with…"
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 leading-relaxed outline-none resize-none transition-all"
          onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
        />
      </div>

      <button
        type="submit"
        disabled={submitting || !form.name || !form.email || !form.organization}
        className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-sm text-white transition-all disabled:opacity-50"
        style={{ background: "#6B46C1" }}
      >
        {submitting ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send enquiry
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </>
        )}
      </button>

      <p className="text-[11px] text-center text-gray-400">We respond within 48 hours · No obligation · Custom pricing for all cohort sizes</p>
    </form>
  );
}
