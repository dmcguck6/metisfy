"use client";

import { useState, useEffect } from "react";
import { markModuleComplete } from "../../lib/moduleProgress";

type SkillEntry = {
  "Skill Name": string;
  Description: string;
  "Knowledge Base": string;
};

export function SkillsLibrary() {
  const [skills, setSkills] = useState<SkillEntry[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    markModuleComplete("mod-2");
    fetch("/api/hub-data?type=skills")
      .then((r) => r.json())
      .then((data) => {
        setSkills(data);
        setLoading(false);
      });
  }, []);

  function toggle(name: string) {
    setExpanded((prev) => (prev === name ? null : name));
  }

  // Parse comma-separated KB titles into an array
  function parseKb(raw: string): string[] {
    if (!raw) return [];
    return raw
      .split(/[,;]/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-[#F5F3FF] to-white">
        <span className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest">
          Module 02
        </span>
        <h2
          className="text-2xl font-bold text-gray-900 mt-1"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Leadership Skills Library
        </h2>
        <p className="text-sm text-gray-500 mt-1.5">
          Browse every leadership skill — tap to read its full description and linked insights.
        </p>
      </div>

      <div className="p-8">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {skills.map((skill) => {
              const isOpen = expanded === skill["Skill Name"];
              const kbLinks = parseKb(skill["Knowledge Base"]);

              return (
                <div
                  key={skill["Skill Name"]}
                  className={`border rounded-xl transition-all duration-200 ${
                    isOpen
                      ? "border-[#6B46C1] shadow-sm col-span-full"
                      : "border-gray-100 hover:border-gray-300"
                  }`}
                >
                  <button
                    onClick={() => toggle(skill["Skill Name"])}
                    className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] flex items-center justify-center shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2L2 7l10 5 10-5-10-5z" />
                          <path d="M2 17l10 5 10-5" />
                          <path d="M2 12l10 5 10-5" />
                        </svg>
                      </div>
                      <span className="text-sm font-semibold text-gray-900 truncate">
                        {skill["Skill Name"]}
                      </span>
                    </div>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 space-y-4">
                      <div className="h-px bg-gray-100" />
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {skill.Description}
                      </p>

                      {kbLinks.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                            Related Insights
                          </p>
                          <ul className="space-y-1.5">
                            {kbLinks.map((title) => (
                              <li key={title} className="flex items-start gap-2">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#6B46C1] shrink-0 opacity-60" />
                                <span className="text-sm text-gray-700">{title}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
