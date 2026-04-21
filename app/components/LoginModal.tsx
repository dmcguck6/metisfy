"use client";

import { useState } from "react";
import Link from "next/link";
import GoogleSignInButton, { AuthDivider } from "./GoogleSignInButton";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [magicLinkSent, setMagicLinkSent] = useState(false);

  if (!isOpen) return null;

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;

    setIsSubmitting(true);
    // TODO: Implement magic link sending via NextAuth email provider
    // For now, just simulate the flow
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setMagicLinkSent(true);
    setIsSubmitting(false);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative animate-in fade-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-900 transition-colors"
          aria-label="Close modal"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {magicLinkSent ? (
          // Success state
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22C55E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2
              className="text-2xl font-bold text-gray-900 mb-2"
              style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
            >
              Check your email
            </h2>
            <p className="text-gray-500 mb-6">
              We sent a sign-in link to <strong>{email}</strong>
            </p>
            <button
              onClick={() => {
                setMagicLinkSent(false);
                setEmail("");
              }}
              className="text-sm text-[#7C3AED] hover:underline"
            >
              Use a different email
            </button>
          </div>
        ) : (
          // Sign-in form
          <>
            <h2
              className="text-2xl font-bold text-gray-900 text-center mb-2"
              style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
            >
              Welcome back
            </h2>
            <p className="text-gray-500 text-center mb-8">
              Sign in to continue to Metisfy
            </p>

            {/* Google Sign-In - Primary */}
            <GoogleSignInButton callbackUrl="/dashboard" />

            <AuthDivider />

            {/* Magic Link - Secondary */}
            <form onSubmit={handleMagicLink}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] transition-all"
                required
              />
              <button
                type="submit"
                disabled={isSubmitting || !email.trim()}
                className="w-full mt-3 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                {isSubmitting ? "Sending..." : "Send magic link"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Don&apos;t have an account?{" "}
              <Link
                href="/join"
                onClick={onClose}
                className="text-[#7C3AED] font-medium hover:underline"
              >
                Start free →
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
