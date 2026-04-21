type ExploreCardProps = {
  label: string;
  heading: string;
  buttonText: string;
  href: string;
};

export default function ExploreCard({ label, heading, buttonText, href }: ExploreCardProps) {
  return (
    <div className="bg-gray-50 rounded-2xl p-10 text-center shadow-sm hover:shadow-md transition">
      <p className="text-sm text-gray-500 mb-4">{label}</p>
      <h2
        className="text-2xl font-bold text-gray-900 mb-8 leading-snug"
        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
      >
        {heading}
      </h2>
      <a
        href={href}
        className="inline-block bg-[#6B46C1] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#5a38a8] transition-colors"
      >
        {buttonText}
      </a>
    </div>
  );
}
