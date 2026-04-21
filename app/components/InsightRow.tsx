type InsightRowProps = {
  color: string;
  title: string;
  tags: string[];
  description: string;
};

export default function InsightRow({ color, title, tags, description }: InsightRowProps) {
  return (
    <div className="flex items-center justify-between gap-6 p-4 bg-white rounded-xl shadow-sm">
      {/* Left */}
      <div className="flex items-center gap-4 min-w-0">
        <div
          className="w-12 h-12 rounded-lg shrink-0"
          style={{ backgroundColor: color }}
        />
        <div className="min-w-0">
          <p className="font-semibold text-gray-900 truncate">{title}</p>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-gray-500 border border-gray-200 rounded-full px-2 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right */}
      <p className="text-sm text-gray-600 max-w-xs line-clamp-2 text-right hidden sm:block">
        {description}
      </p>
    </div>
  );
}
