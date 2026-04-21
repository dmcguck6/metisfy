"use client";

import { useState, useEffect } from "react";
import { saveAssessment, markModuleComplete } from "../../lib/moduleProgress";

type ValueEntry = {
  "Value Name": string;
  Description: string;
  "Problem Lens Challenge": string;
  "Problem Lens Frame": string;
  "Future Lens Challenge": string;
  "Future Lens Frame": string;
  "Competency Lens Challenge": string;
  "Competency Lens Frame": string;
};

type Ratings = Record<string, number>;

const ASSESSMENT_SIZE = 10;

// Dot progress indicator
function StepDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className="rounded-full transition-all duration-300"
          style={{
            width: i === current ? "20px" : "6px",
            height: "6px",
            background: i < current
              ? "#6B46C1"
              : i === current
              ? "#6B46C1"
              : "#E5E7EB",
            opacity: i < current ? 0.4 : 1,
          }}
        />
      ))}
    </div>
  );
}

export function KnowYourself() {
  const [questions, setQuestions] = useState<ValueEntry[]>([]);
  const [ratings, setRatings] = useState<Ratings>({});
  const [step, setStep] = useState<"rating" | "summary">("rating");
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    markModuleComplete("mod-3-visited");
    fetch("/api/hub-data?type=values")
      .then((r) => r.json())
      .then((data: ValueEntry[]) => {
        setQuestions(data.slice(0, ASSESSMENT_SIZE));
        setLoading(false);
      });
  }, []);

  function rate(valueName: string, score: number) {
    setRatings((prev) => ({ ...prev, [valueName]: score }));
  }

  function next() {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      saveAssessment(ratings);
      setStep("summary");
    }
  }

  function reset() {
    setRatings({});
    setCurrent(0);
    setStep("rating");
  }

  const topValues = questions
    .filter((v) => ratings[v["Value Name"]] !== undefined)
    .sort((a, b) => (ratings[b["Value Name"]] ?? 0) - (ratings[a["Value Name"]] ?? 0))
    .slice(0, 3);

  const q = questions[current];
  const currentRating = q ? (ratings[q["Value Name"]] ?? 0) : 0;
  const isLastQuestion = current === questions.length - 1;

  const SCALE_LABELS: Record<number, string> = {
    1: "Not at all",
    2: "Slightly",
    3: "Somewhat",
    4: "Strongly",
    5: "Deeply resonates",
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-[#F5F3FF] to-white">
        <span className="text-xs font-bold text-[#6B46C1] uppercase tracking-widest">
          Module 03
        </span>
        <h2
          className="text-2xl font-bold text-gray-900 mt-1"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Know Yourself Assessment
        </h2>
        <p className="text-sm text-gray-500 mt-1.5">
          Rate how much each value resonates with you as a leader. Discover what drives you.
        </p>
      </div>

      <div className="px-8 py-10">
        {loading ? (
          <div className="space-y-6 max-w-lg mx-auto">
            <div className="h-32 bg-gray-100 rounded-2xl animate-pulse" />
            <div className="h-14 bg-gray-100 rounded-2xl animate-pulse" />
          </div>
        ) : step === "rating" ? (
          <div className="max-w-lg mx-auto">
            {/* Step dots */}
            <div className="mb-8">
              <StepDots total={questions.length} current={current} />
              <p className="text-center text-xs text-gray-400 mt-3">
                {current + 1} of {questions.length}
              </p>
            </div>

            {/* Question card — borderless, spacious */}
            {q && (
              <div className="mb-10 text-center">
                <h3
                  className="text-3xl font-bold text-gray-900 mb-5"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {q["Value Name"]}
                </h3>
                <p className="text-base text-gray-500 leading-relaxed max-w-sm mx-auto">
                  {q.Description}
                </p>
              </div>
            )}

            {/* Rating scale */}
            <div className="mb-10">
              <p className="text-xs font-medium text-gray-400 mb-5 text-center tracking-wide uppercase">
                How strongly does this resonate with you?
              </p>

              <div className="flex items-end justify-center gap-3">
                {[1, 2, 3, 4, 5].map((score) => {
                  const isSelected = currentRating === score;
                  return (
                    <div key={score} className="flex flex-col items-center gap-2">
                      <button
                        onClick={() => rate(q["Value Name"], score)}
                        className={`flex items-center justify-center font-bold text-base rounded-2xl transition-all duration-150 ${
                          isSelected
                            ? "w-14 h-14 sm:w-16 sm:h-16 bg-[#6B46C1] text-white shadow-lg shadow-[#6B46C1]/30 scale-110"
                            : "w-12 h-12 sm:w-14 sm:h-14 border-2 border-gray-200 text-gray-400 hover:border-[#6B46C1] hover:text-[#6B46C1] hover:bg-[#F5F3FF]"
                        }`}
                      >
                        {score}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Scale labels */}
              <div className="flex justify-between items-center mt-4 px-1">
                <span className="text-xs text-gray-400">{SCALE_LABELS[1]}</span>
                <span className="text-xs text-gray-400">{SCALE_LABELS[5]}</span>
              </div>

              {/* Selected label */}
              <div className="mt-3 h-5 text-center">
                {currentRating > 0 && (
                  <span className="text-sm font-medium text-[#6B46C1]">
                    {SCALE_LABELS[currentRating]}
                  </span>
                )}
              </div>
            </div>

            {/* Next button */}
            <button
              onClick={next}
              disabled={currentRating === 0}
              className={`w-full py-3.5 rounded-xl font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                currentRating > 0
                  ? "bg-[#6B46C1] text-white hover:bg-[#5a38a8]"
                  : "border border-gray-200 text-gray-300 cursor-not-allowed"
              }`}
            >
              {isLastQuestion ? "See my results" : "Continue"}
              {currentRating > 0 && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              )}
            </button>
          </div>
        ) : (
          /* Summary */
          <div className="max-w-lg mx-auto">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-[#F5F3FF] flex items-center justify-center mx-auto mb-4">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h3
                className="text-2xl font-bold text-gray-900 mb-2"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Your top leadership values
              </h3>
              <p className="text-sm text-gray-500">
                These are the values that define your leadership identity.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {topValues.map((v, i) => (
                <div
                  key={v["Value Name"]}
                  className="border border-gray-100 rounded-xl p-6"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-7 h-7 rounded-full bg-[#6B46C1] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <h4
                      className="text-lg font-bold text-gray-900"
                      style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                    >
                      {v["Value Name"]}
                    </h4>
                    <span className="ml-auto text-xs font-semibold text-[#6B46C1] bg-[#F5F3FF] px-2.5 py-1 rounded-full">
                      {ratings[v["Value Name"]]}/5
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">{v.Description}</p>
                  {v["Competency Lens Frame"] && (
                    <p className="text-xs text-gray-400 italic border-l-2 border-[#6B46C1] pl-3 leading-relaxed">
                      {v["Competency Lens Frame"]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={reset}
              className="w-full py-3 border border-gray-200 text-gray-500 font-medium rounded-xl hover:border-[#6B46C1] hover:text-[#6B46C1] hover:bg-[#F5F3FF] transition-all text-sm"
            >
              Reflect again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
