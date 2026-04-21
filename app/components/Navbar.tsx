"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useChatContext } from "./ChatContext";
import LoginModal from "./LoginModal";

const NAV_LINKS = [
  { label: "Development Hub", href: "/development-hub" },
  { label: "Insights", href: "/insights" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { open } = useChatContext();
  const { data: session, status } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userTier, setUserTier] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    try {
      setUserTier(localStorage.getItem("metisfy_user_tier"));
    } catch {}
  }, []);

  useEffect(() => {
    const handleClickOutside = () => setUserMenuOpen(false);
    if (userMenuOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [userMenuOpen]);

  const isSignedIn = status === "authenticated" && session?.user;
  const isPaidUser = userTier === "professional" || userTier === "organization";

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="sticky top-0 z-50">
        {/* Header */}
        <header
          className={`bg-white/90 backdrop-blur-md transition-all duration-200 ${
            scrolled ? "border-b border-gray-100" : ""
          }`}
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <Link href="/" className="shrink-0">
                <span className="text-2xl font-semibold tracking-tight text-gray-900">Metisfy</span>
              </Link>

              {/* Desktop nav */}
              <nav className="hidden lg:flex items-center gap-10">
                {NAV_LINKS.map(({ label, href }) => {
                  const isActive =
                    href === "/" ? pathname === "/" : pathname.startsWith(href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={`text-sm transition-colors ${
                        isActive
                          ? "text-gray-900 font-medium"
                          : "text-gray-500 hover:text-gray-900"
                      }`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </nav>

              {/* Desktop CTAs */}
              <div className="hidden lg:flex items-center gap-4">
                {/* Ask button */}
                <button
                  onClick={open}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 rounded-full hover:border-gray-300 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  Ask
                </button>

                {isSignedIn ? (
                  <>
                    {!isPaidUser && (
                      <Link
                        href="/join?plan=professional"
                        className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors"
                      >
                        Upgrade
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    )}

                    {/* User avatar dropdown */}
                    <div className="relative">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setUserMenuOpen(!userMenuOpen);
                        }}
                        className="flex items-center justify-center"
                        aria-label="User menu"
                      >
                        <div className="w-9 h-9 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm font-medium">
                          {session.user?.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                      </button>

                      {userMenuOpen && (
                        <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-2xl shadow-lg border border-gray-100 py-2 z-50">
                          <div className="px-4 py-3 border-b border-gray-100">
                            <p className="text-sm font-medium text-gray-900 truncate">{session.user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{session.user?.email}</p>
                            {!isPaidUser && (
                              <span className="inline-block mt-2 text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                                Free plan
                              </span>
                            )}
                          </div>
                          <div className="py-1">
                            <Link href="/dashboard" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">Dashboard</Link>
                            <Link href="/settings" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">Settings</Link>
                          </div>
                          <div className="border-t border-gray-100 pt-1">
                            <button
                              onClick={() => signOut({ callbackUrl: "/" })}
                              className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              Sign out
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setLoginModalOpen(true)}
                      className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
                    >
                      Sign In
                    </button>
                    <Link
                      href="/join"
                      className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors"
                    >
                      Get Started
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </>
                )}
              </div>

              {/* Mobile */}
              <div className="flex lg:hidden items-center gap-3">
                {isSignedIn ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setUserMenuOpen(!userMenuOpen);
                    }}
                    className="flex items-center justify-center"
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm font-medium">
                      {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                  </button>
                ) : (
                  <Link
                    href="/join"
                    className="flex items-center gap-1 px-4 py-2 bg-gray-900 text-white text-xs font-medium rounded-full"
                  >
                    Start Free
                  </Link>
                )}

                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                >
                  {mobileOpen ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <nav className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-1">
              {NAV_LINKS.map(({ label, href }) => {
                const isActive =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3 px-4 text-sm font-medium rounded-xl transition-colors ${
                      isActive
                        ? "text-gray-900 bg-gray-50"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
              <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3">
                <button
                  onClick={() => {
                    open();
                    setMobileOpen(false);
                  }}
                  className="w-full py-3 bg-gray-900 text-white font-medium rounded-full text-sm"
                >
                  Ask Metisfy
                </button>
                {isSignedIn ? (
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                    className="w-full py-3 border border-gray-200 text-gray-700 font-medium rounded-full text-sm text-center"
                  >
                    Sign out
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setLoginModalOpen(true);
                    }}
                    className="w-full py-3 border border-gray-200 text-gray-700 font-medium rounded-full text-sm text-center"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>

      <LoginModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
    </>
  );
}
