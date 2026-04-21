import Link from "next/link";

interface DevHubCardProps {
  number: string;
  label: string;
  title: string;
  description: string;
  href?: string;
}

/** Small circular diagram placeholder — unique per module number */
function ModuleDiagram({ number }: { number: string }) {
  const n = parseInt(number, 10);
  // Each module gets a slightly different hue/fill pattern
  const segments = 6;
  const activeSegments = n;
  const cx = 64;
  const cy = 64;
  const r = 48;
  const innerR = 28;

  const segmentPaths = Array.from({ length: segments }, (_, i) => {
    const startAngle = (i / segments) * 2 * Math.PI - Math.PI / 2;
    const endAngle = ((i + 1) / segments) * 2 * Math.PI - Math.PI / 2;
    const gap = 0.06; // radians gap between segments

    const x1 = cx + r * Math.cos(startAngle + gap);
    const y1 = cy + r * Math.sin(startAngle + gap);
    const x2 = cx + r * Math.cos(endAngle - gap);
    const y2 = cy + r * Math.sin(endAngle - gap);
    const x3 = cx + innerR * Math.cos(endAngle - gap);
    const y3 = cy + innerR * Math.sin(endAngle - gap);
    const x4 = cx + innerR * Math.cos(startAngle + gap);
    const y4 = cy + innerR * Math.sin(startAngle + gap);

    const isActive = i < activeSegments;

    return (
      <path
        key={i}
        d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 0 0 ${x4} ${y4} Z`}
        fill={isActive ? "#6B46C1" : "#EDE9FE"}
        opacity={isActive ? 0.85 - i * 0.05 : 1}
      />
    );
  });

  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle cx={cx} cy={cy} r={r + 6} fill="#F5F3FF" />
      {/* Segments */}
      {segmentPaths}
      {/* Centre circle */}
      <circle cx={cx} cy={cy} r={innerR - 6} fill="white" />
      <text
        x={cx}
        y={cy + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="14"
        fontWeight="700"
        fill="#6B46C1"
        fontFamily="Georgia, serif"
      >
        {number.padStart(2, "0")}
      </text>
    </svg>
  );
}

export default function DevHubCard({
  number,
  label,
  title,
  description,
  href = "#",
}: DevHubCardProps) {
  return (
    <div className="group flex flex-col bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
      {/* Diagram */}
      <div className="flex items-center justify-center bg-brand-50 px-8 pt-8 pb-6">
        <div className="w-28 h-28">
          <ModuleDiagram number={number} />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <p className="text-xs font-semibold text-brand uppercase tracking-widest mb-2">
          {label}
        </p>
        <h3
          className="text-base font-bold text-gray-900 mb-2 leading-snug"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          {title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed flex-1">
          {description}
        </p>
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-1 text-brand text-sm font-semibold group-hover:gap-2.5 transition-all"
        >
          Explore pillar
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
