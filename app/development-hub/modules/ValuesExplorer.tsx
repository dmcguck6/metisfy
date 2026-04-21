"use client";

import { useState, useEffect } from "react";
import { markModuleComplete } from "../../lib/moduleProgress";

type ValueEntry = {
  "Value Name": string;
  Description: string;
  "Problem Lens": string;
  "Problem Lens Challenge": string;
  "Problem Lens Frame": string;
  "Future Lens": string;
  "Future Lens Challenge": string;
  "Future Lens Frame": string;
  "Competency Lens": string;
  "Competency Lens Challenge": string;
  "Competency Lens Frame": string;
};

type Lens = "Problem" | "Future" | "Competency";

const LENS_COLORS: Record<Lens, string> = {
  Problem: "bg-rose-50 border-rose-200 text-rose-700",
  Future: "bg-sky-50 border-sky-200 text-sky-700",
  Competency: "bg-emerald-50 border-emerald-200 text-emerald-700",
};

const LENS_ACTIVE: Record<Lens, string> = {
  Problem: "bg-rose-600 text-white border-rose-600",
  Future: "bg-sky-600 text-white border-sky-600",
  Competency: "bg-emerald-600 text-white border-emerald-600",
};

export function ValuesExplorer() {
  const [values, setValues] = useState<ValueEntry[]>([]);
  const [selected, setSelected] = useState<ValueEntry | null>(null);
  const [lens, setLens] = useState<Lens>("Problem");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    markModuleComplete("mod-1");
    fetch("/api/hub-data?type=values")
      .then((r) => r.json())
      .then((data) => {
        setValues(data);
        setLoading(false);
      });
  }, []);

  const lenses: Lens[] = ["Problem", "Future", "Competency"];

  const challenge = selected
    ? selected[`${lens} Lens Challenge` as keyof ValueEntry]
    : "";
  const frame = selected
    ? selected[`${lens} Lens Frame` as keyof ValueEntry]
    : "";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-[#F5F3FF] to-white">
        <span className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest">
          Module 01
        </span>
        <h2
          className="text-2xl font-bold text-gray-900 mt-1"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Leadership Values Explorer
        </h2>
        <p className="text-sm text-gray-500 mt-1.5">
          Select a value to explore it through three leadership lenses.
        </p>
      </div>

      <div className="p-8">
        {loading ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="h-8 bg-gray-100 rounded-full animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* Value pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {values.map((v) => {
                const isActive = selected?.["Value Name"] === v["Value Name"];
                return (
                  <button
                    key={v["Value Name"]}
                    onClick={() => {
                      setSelected(isActive ? null : v);
                      setLens("Problem");
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all ${
                      isActive
                        ? "bg-[#6B46C1] text-white border-[#6B46C1] shadow-sm"
                        : "bg-[#F5F3FF] text-[#6B46C1] border-[#EDE9FE] hover:border-[#6B46C1]"
                    }`}
                  >
                    {v["Value Name"]}
                  </button>
                );
              })}
            </div>

            {/* Detail panel */}
            {selected && (
              <div className="border border-gray-100 rounded-xl overflow-hidden">
                {/* Value name + description */}
                <div className="px-6 py-5 bg-gray-50 border-b border-gray-100">
                  <h3
                    className="text-lg font-bold text-gray-900"
                    style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  >
                    {selected["Value Name"]}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">
                    {selected.Description}
                  </p>
                </div>

                {/* Lens tabs */}
                <div className="flex border-b border-gray-100">
                  {lenses.map((l) => (
                    <button
                      key={l}
                      onClick={() => setLens(l)}
                      className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors ${
                        lens === l
                          ? "border-[#6B46C1] text-[#6B46C1]"
                          : "border-transparent text-gray-400 hover:text-gray-700"
                      }`}
                    >
                      {l} Lens
                    </button>
                  ))}
                </div>

                {/* Challenge + Frame */}
                <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
                  <div className="px-6 py-5">
                    <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border mb-3 ${LENS_COLORS[lens]}`}>
                      Challenge
                    </span>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {challenge || "—"}
                    </p>
                  </div>
                  <div className="px-6 py-5">
                    <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border mb-3 ${LENS_ACTIVE[lens]}`}>
                      Frame
                    </span>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {frame || "—"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!selected && (
              <p className="text-sm text-gray-400 text-center py-4">
                Select a value above to explore it.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
