"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ProfileDashboard } from "./ProfileDashboard";

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-10 lg:py-14">
          <div className="mb-8">
            <p className="text-[11px] font-bold text-[#6B46C1] uppercase tracking-[0.2em] mb-1">
              Leadership Dashboard
            </p>
            <h1
              className="text-2xl font-bold text-gray-900"
              style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
            >
              Your Profile
            </h1>
          </div>
          <ProfileDashboard />
        </div>
      </main>
      <Footer />
    </>
  );
}
