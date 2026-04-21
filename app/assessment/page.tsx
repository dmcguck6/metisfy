"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LEADERSHIP_VALUES_ASSESSMENT,
  buildQuestionList,
  calculateScores,
  getRankedValues,
  saveAssessmentResults,
  loadAssessmentResults,
  generateNarrative,
  VALUE_DESCRIPTIONS,
  type AssessmentResults,
} from "../lib/assessments";

// ============================================================================
// CONSTANTS
// ============================================================================

const config = LEADERSHIP_VALUES_ASSESSMENT;
const questions = buildQuestionList(config);
const TOTAL_QUESTIONS = questions.length;
const PER_PAGE = config.questionsPerPage;
const TOTAL_PAGES = Math.ceil(TOTAL_QUESTIONS / PER_PAGE);

// Score color thresholds
const getScoreColor = (score: number) => {
  if (score >= 13) return "#7C3AED"; // Strong (purple)
  if (score >= 9) return "#9CA3AF"; // Developing (gray)
  return "#EF4444"; // Growth area (red)
};

const getScoreLabel = (score: number) => {
  if (score >= 13) return "Consistently live this value";
  if (score >= 9) return "Sometimes demonstrate this value";
  return "Area for reflection or growth";
};

// ============================================================================
// QUESTIONNAIRE COMPONENT
// ============================================================================

function Questionnaire({
  onComplete,
}: {
  onComplete: (results: AssessmentResults) => void;
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(
    new Array(TOTAL_QUESTIONS).fill(null)
  );
  const [currentPage, setCurrentPage] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const pageQuestions = questions.slice(
    currentPage * PER_PAGE,
    (currentPage + 1) * PER_PAGE
  );
  const isLastPage = currentPage === TOTAL_PAGES - 1;
  const progress = Math.round((currentPage / TOTAL_PAGES) * 100);

  const handleAnswer = (globalIdx: number, value: number) => {
    const newAnswers = [...answers];
    newAnswers[globalIdx] = value;
    setAnswers(newAnswers);
    setShowWarning(false);
  };

  const canAdvance = () => {
    for (let i = 0; i < pageQuestions.length; i++) {
      const globalIdx = currentPage * PER_PAGE + i;
      if (answers[globalIdx] === null) return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!canAdvance()) {
      setShowWarning(true);
      return;
    }

    if (isLastPage) {
      // Calculate results
      const scores = calculateScores(config, answers);
      const ranked = getRankedValues(scores);
      const top3 = ranked.slice(0, 3).map(([name]) => name);
      const bottom3 = ranked.slice(-3).reverse().map(([name]) => name);

      const results: AssessmentResults = {
        completedAt: new Date().toISOString(),
        answers: answers as number[],
        scores,
        top3,
        bottom3,
        allRanked: ranked,
      };

      saveAssessmentResults(results);
      onComplete(results);
    } else {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentPage((p) => p + 1);
        setShowWarning(false);
        setIsTransitioning(false);
        window.scrollTo(0, 0);
      }, 150);
    }
  };

  const handleBack = () => {
    if (currentPage > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentPage((p) => p - 1);
        setShowWarning(false);
        setIsTransitioning(false);
        window.scrollTo(0, 0);
      }, 150);
    }
  };

  return (
    <div
      className={`transition-all duration-300 ${
        isTransitioning ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
      }`}
    >
      {/* Progress bar */}
      <div className="mb-2">
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#7C3AED] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Page label */}
      <p className="text-sm text-gray-500 mb-6">
        Page {currentPage + 1} of {TOTAL_PAGES} &middot; Questions{" "}
        {currentPage * PER_PAGE + 1}&ndash;
        {Math.min((currentPage + 1) * PER_PAGE, TOTAL_QUESTIONS)} of{" "}
        {TOTAL_QUESTIONS}
      </p>

      {/* Scale reference */}
      <div className="flex justify-between text-xs text-gray-500 bg-gray-50 rounded-xl px-4 py-3 mb-6">
        <span>1 = Strongly disagree</span>
        <span className="hidden sm:inline">2 = Disagree</span>
        <span className="hidden sm:inline">3 = Neutral</span>
        <span className="hidden sm:inline">4 = Agree</span>
        <span>5 = Strongly agree</span>
      </div>

      {/* Questions */}
      <div className="space-y-4">
        {pageQuestions.map((q, i) => {
          const globalIdx = currentPage * PER_PAGE + i;
          const isAlt = i % 2 === 1;

          return (
            <div
              key={q.no}
              className={`rounded-2xl p-5 border ${
                isAlt
                  ? "bg-gray-50/50 border-gray-100"
                  : "bg-white border-gray-200"
              }`}
            >
              <p className="text-xs text-gray-400 mb-2">
                Question {q.no} of {TOTAL_QUESTIONS}
              </p>
              <p className="text-base text-gray-800 leading-relaxed mb-4">
                {q.text}
              </p>

              {/* Rating buttons */}
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((val) => {
                  const isSelected = answers[globalIdx] === val;
                  return (
                    <button
                      key={val}
                      onClick={() => handleAnswer(globalIdx, val)}
                      className={`flex-1 min-h-[44px] py-3 rounded-xl font-medium text-base transition-all ${
                        isSelected
                          ? "bg-[#7C3AED] text-white border-[#7C3AED]"
                          : "bg-white border border-gray-200 text-gray-700 hover:bg-purple-50 hover:border-purple-200"
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>

              {/* Rating labels */}
              <div className="flex justify-between text-xs text-gray-400 mt-2 px-1">
                <span>Strongly disagree</span>
                <span>Strongly agree</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Warning */}
      {showWarning && (
        <div className="mt-4 px-4 py-3 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600">
          Please answer all {PER_PAGE} questions on this page before continuing.
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-8 gap-4">
        <button
          onClick={handleBack}
          disabled={currentPage === 0}
          className="px-6 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          className="px-8 py-3 rounded-xl bg-[#7C3AED] text-white font-bold hover:bg-[#6D28D9] transition-all"
        >
          {isLastPage ? "See my results" : "Next"}
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// RESULTS COMPONENT
// ============================================================================

function Results({
  results,
  onRestart,
}: {
  results: AssessmentResults;
  onRestart: () => void;
}) {
  const router = useRouter();
  const [barsAnimated, setBarsAnimated] = useState(false);
  const ranks = ["1st", "2nd", "3rd"];

  // Check if user is Pro (for gating full results)
  const [isPro, setIsPro] = useState(true); // Default to showing all for now

  useEffect(() => {
    // Trigger bar animation after mount
    const timer = setTimeout(() => setBarsAnimated(true), 100);

    // Check tier
    try {
      const tier = localStorage.getItem("metisfy_user_tier");
      setIsPro(
        tier === "pro" || tier === "professional" || tier === "org" || tier === "organization"
      );
    } catch {}

    return () => clearTimeout(timer);
  }, []);

  const narrative = generateNarrative(results);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
      {/* Header */}
      <h2
        className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2"
        style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
      >
        Your Leadership Values Profile
      </h2>
      <p className="text-base text-gray-500 mb-8">
        Based on your responses across all {TOTAL_QUESTIONS} questions. Each
        value is scored out of 15.
      </p>

      {/* Top 3 Values */}
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
        Your Top 3 Values
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {results.top3.map((valueName, i) => (
          <div
            key={valueName}
            className="bg-[#1E1333] rounded-2xl p-6 text-center"
          >
            <p className="text-xs uppercase tracking-wider text-purple-300 mb-2">
              {ranks[i]}
            </p>
            <p className="text-lg font-bold text-white mb-2">{valueName}</p>
            <p className="text-4xl font-black text-white">
              {results.scores[valueName]}
            </p>
            <p className="text-sm text-purple-300 mt-1">out of 15</p>
          </div>
        ))}
      </div>

      {/* Blind Spots */}
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
        Your Blind Spots
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {results.bottom3.map((valueName, i) => (
          <div
            key={valueName}
            className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center"
          >
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">
              Lowest {i + 1}
            </p>
            <p className="text-base font-bold text-gray-600 mb-2">{valueName}</p>
            <p className="text-3xl font-bold text-gray-400">
              {results.scores[valueName]}
            </p>
            <p className="text-sm text-gray-400 mt-1">out of 15</p>
          </div>
        ))}
      </div>

      <hr className="border-gray-100 my-8" />

      {/* All 18 Values - with potential blur for free users */}
      <div className={isPro ? "" : "relative"}>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
          All 18 Values Ranked
        </p>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="w-3 h-3 rounded-full bg-[#7C3AED]" />
            <span>13&ndash;15: Consistently live this value</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="w-3 h-3 rounded-full bg-[#9CA3AF]" />
            <span>9&ndash;12: Sometimes demonstrate</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
            <span>3&ndash;8: Growth area</span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="space-y-2">
          {results.allRanked.map(([valueName, score]) => {
            const pct = Math.round((score / 15) * 100);
            const color = getScoreColor(score);

            return (
              <div key={valueName} className="flex items-center gap-3">
                <span className="w-28 sm:w-32 text-sm text-gray-700 shrink-0">
                  {valueName}
                </span>
                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-800"
                    style={{
                      width: barsAnimated ? `${pct}%` : "0%",
                      backgroundColor: color,
                    }}
                  />
                </div>
                <span className="w-12 text-sm text-gray-500 text-right shrink-0">
                  {score}/15
                </span>
              </div>
            );
          })}
        </div>

        {/* Blur overlay for free users */}
        {!isPro && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <div
              className="absolute inset-0"
              style={{
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                background: "rgba(255, 255, 255, 0.6)",
              }}
            />
            <div className="relative z-20 text-center px-6">
              <div className="w-12 h-12 rounded-xl bg-[#EDE9FE] flex items-center justify-center mx-auto mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7C3AED"
                  strokeWidth="2"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <p className="font-bold text-gray-900 mb-1">
                Upgrade to see your complete profile
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Get your full 18-value breakdown and personalized insights
              </p>
              <Link
                href="/join?source=assessment-results&plan=professional"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#7C3AED] text-white font-bold rounded-xl hover:bg-[#6D28D9] transition-all"
              >
                Upgrade to Pro
              </Link>
            </div>
          </div>
        )}
      </div>

      <hr className="border-gray-100 my-8" />

      {/* Reflection */}
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
        Reflect
      </p>
      <p className="text-sm text-gray-600 italic leading-relaxed mb-4">
        Look at your top 3 values. How do these show up in the way you lead
        others? Can you recall a recent decision or situation where one of these
        values guided your response?
      </p>
      <p className="text-sm text-gray-600 italic leading-relaxed">
        Now look at your blind spots. What might help you bring these values
        more fully into your leadership? Are there habits, assumptions, or
        conditions that make them harder to live by?
      </p>

      <hr className="border-gray-100 my-8" />

      {/* CTAs */}
      <div className="space-y-3">
        <Link
          href="/welcome"
          className="flex items-center justify-center gap-2 w-full py-4 bg-[#7C3AED] text-white font-bold rounded-xl hover:bg-[#6D28D9] transition-all"
        >
          Continue
          <svg
            width="16"
            height="16"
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

        <Link
          href="/dashboard"
          className="flex items-center justify-center gap-2 w-full py-3 text-[#7C3AED] font-medium hover:underline"
        >
          Go to dashboard
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>

        <button
          onClick={onRestart}
          className="w-full py-3 text-gray-500 font-medium border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
        >
          Start again
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================

export default function AssessmentPage() {
  const [results, setResults] = useState<AssessmentResults | null>(null);
  const [showQuestionnaire, setShowQuestionnaire] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Check if already completed
    const existing = loadAssessmentResults();
    if (existing) {
      setResults(existing);
      setShowQuestionnaire(false);
    }
    setMounted(true);
  }, []);

  const handleComplete = (newResults: AssessmentResults) => {
    setResults(newResults);
    setShowQuestionnaire(false);
    window.scrollTo(0, 0);
  };

  const handleRestart = () => {
    setResults(null);
    setShowQuestionnaire(true);
    window.scrollTo(0, 0);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">
        <div className="w-8 h-8 border-2 border-[#7C3AED] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="max-w-[640px] mx-auto px-6 py-8">
        {/* Header */}
        {showQuestionnaire && (
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back
            </Link>

            <h1
              className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2"
              style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
            >
              {config.title}
            </h1>
            <p className="text-base text-gray-500">{config.subtitle}</p>
          </div>
        )}

        {/* Content */}
        {showQuestionnaire ? (
          <Questionnaire onComplete={handleComplete} />
        ) : results ? (
          <Results results={results} onRestart={handleRestart} />
        ) : null}
      </div>
    </div>
  );
}
