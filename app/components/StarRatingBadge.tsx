"use client";

export default function StarRatingBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-badge-in bg-white rounded-2xl flex items-center gap-3.5 border border-gray-100 ${className}`}
      style={{
        boxShadow:
          "0 0 0 1px rgba(107,70,193,0.08), 0 8px 32px rgba(107,70,193,0.22), 0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      {/* Verified tick */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: "linear-gradient(135deg, #4C1D95, #6B46C1)" }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      </div>

      {/* Rating */}
      <div>
        <div className="flex items-baseline gap-1.5 mb-0.5">
          <span className="text-2xl font-black text-[#6B46C1] leading-none" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>4.9</span>
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map((i) => (
              <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#F59E0B">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
        </div>
        <p className="text-[10px] text-gray-400 leading-none font-medium">from 847 leaders</p>
      </div>
    </div>
  );
}
