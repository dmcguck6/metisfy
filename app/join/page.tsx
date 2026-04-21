"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function JoinPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"email" | "details">("email");

  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl: "/welcome" });
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setStep("details");
    }
  };

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate account creation
    await new Promise((r) => setTimeout(r, 1000));
    window.location.href = "/welcome";
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12">
        <div className="max-w-md w-full mx-auto">
          {/* Logo */}
          <Link href="/" className="inline-block mb-12">
            <span className="text-2xl font-semibold text-gray-900 tracking-tight">Metisfy</span>
          </Link>

          <h1 className="text-3xl font-semibold text-gray-900 tracking-tight mb-3">
            Start your free trial
          </h1>
          <p className="text-gray-500 mb-10">
            14 days free. No credit card required.
          </p>

          {/* Google Sign In */}
          <button
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 border border-gray-200 rounded-full text-gray-700 font-medium hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-sm text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          {step === "email" ? (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  className="w-full px-4 py-4 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                Continue with email
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </form>
          ) : (
            <form onSubmit={handleCreateAccount} className="space-y-4">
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
                  className="w-full px-4 py-4 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full px-4 py-4 border border-gray-100 rounded-xl text-gray-500 bg-gray-50"
                />
              </div>
              <button
                type="submit"
                disabled={loading || !name.trim()}
                className="w-full py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Creating account...
                  </>
                ) : (
                  <>
                    Start free trial
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setStep("email")}
                className="w-full text-sm text-gray-400 hover:text-gray-600"
              >
                Back
              </button>
            </form>
          )}

          <p className="text-sm text-gray-400 mt-8 text-center">
            Already have an account?{" "}
            <Link href="/login" className="text-gray-900 hover:text-gray-600 font-medium">
              Sign in
            </Link>
          </p>

          <p className="text-xs text-gray-300 mt-6 text-center leading-relaxed">
            By continuing, you agree to our{" "}
            <Link href="/terms" className="hover:text-gray-500">Terms of Service</Link>
            {" "}and{" "}
            <Link href="/privacy" className="hover:text-gray-500">Privacy Policy</Link>.
          </p>
        </div>
      </div>

      {/* Right side - Feature highlight */}
      <div className="hidden lg:flex flex-1 bg-gray-50 items-center justify-center p-16">
        <div className="max-w-md">
          <div className="inline-flex items-center gap-2 bg-white text-gray-600 px-4 py-2 rounded-full text-sm mb-8 border border-gray-100">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Every answer cites its sources
          </div>

          <h2 className="text-4xl font-semibold text-gray-900 leading-tight tracking-tight mb-6">
            Leadership advice
            <br />
            you can verify.
          </h2>

          <p className="text-gray-500 leading-relaxed mb-10">
            100+ professors from Stanford, Harvard, and MIT. Research-backed guidance with full source transparency.
          </p>

          <div className="space-y-4">
            {[
              "Unlimited conversations",
              "Full source citations",
              "24/7 availability",
              "Progress tracking",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-400 mb-4">Trusted by teams at</p>
            <div className="flex items-center gap-6 text-gray-300">
              {["Stripe", "Notion", "Figma", "Linear"].map((name) => (
                <span key={name} className="text-sm font-medium">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
