"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

// ─── Constants ────────────────────────────────────────────────────────────────

const TOTAL_STEPS = 5;

const ROLES = [
  { id: "team-leader", label: "Team Leader", icon: IconPeople },
  { id: "senior-manager", label: "Senior Manager", icon: IconChart },
  { id: "director", label: "Director / Executive", icon: IconBriefcase },
  { id: "business-owner", label: "Business Owner", icon: IconBuilding },
  { id: "aspiring", label: "Aspiring Leader", icon: IconRocket },
  { id: "other", label: "Other", icon: IconGrid },
];

const CHALLENGES = [
  { id: "difficult-conversations", label: "Managing difficult conversations", icon: IconChat },
  { id: "team-motivation", label: "Building team motivation", icon: IconFlame },
  { id: "faster-decisions", label: "Making faster decisions", icon: IconLightning },
  { id: "delegating", label: "Delegating effectively", icon: IconDelegate },
  { id: "underperformance", label: "Dealing with underperformance", icon: IconUserX },
  { id: "confidence", label: "Building confidence as a leader", icon: IconShield },
];

const VALUES = [
  "Accountability",
  "Adaptability",
  "Authenticity",
  "Collaboration",
  "Courage",
  "Curiosity",
  "Empathy",
  "Integrity",
  "Resilience",
];

// ─── Archetypes (mirrors ProfileDashboard logic) ──────────────────────────────

type Archetype = {
  id: string;
  title: string;
  badge: string;
  description: string;
  keywords: string[];
};

const ARCHETYPES: Archetype[] = [
  {
    id: "visionary",
    title: "The Visionary",
    badge: "Future-Focused",
    description:
      "You lead by seeing what others miss — future possibilities, emerging patterns, and the path ahead. You inspire through ideas and challenge the status quo with conviction.",
    keywords: ["vision", "innovat", "creat", "possibil", "future", "imagin", "insight", "inspir", "think", "idea"],
  },
  {
    id: "servant",
    title: "The Servant Leader",
    badge: "People-First",
    description:
      "You lead by putting people first — building deep trust, developing others, and creating the conditions where everyone consistently does their best work.",
    keywords: ["empath", "care", "service", "humil", "compassion", "support", "kind", "nurtur", "wellbeing", "listen"],
  },
  {
    id: "strategist",
    title: "The Strategist",
    badge: "Systems-Thinker",
    description:
      "You lead with clarity and precision — breaking down complexity, aligning resources, and building systems that deliver consistent, measurable results.",
    keywords: ["strateg", "analy", "plan", "logic", "precis", "excel", "disciplin", "focus", "structur", "execut"],
  },
  {
    id: "catalyst",
    title: "The Catalyst",
    badge: "Change-Driver",
    description:
      "You lead by sparking change — challenging assumptions, accelerating growth, and pushing teams beyond what they thought possible under pressure.",
    keywords: ["courag", "chang", "bold", "transform", "growth", "challeng", "drive", "ambit", "risk", "action"],
  },
  {
    id: "anchor",
    title: "The Anchor",
    badge: "Trust-Builder",
    description:
      "You lead through consistency and integrity — building deep trust, holding the line under pressure, and creating the stability that others rely on.",
    keywords: ["integr", "trust", "honest", "reliab", "consisten", "ethic", "character", "stabilit", "principl", "accountab"],
  },
  {
    id: "connector",
    title: "The Connector",
    badge: "Relationship-Builder",
    description:
      "You lead through relationships — weaving together diverse perspectives, building coalitions, and unlocking the collective intelligence that drives results.",
    keywords: ["collaborat", "communit", "relation", "connect", "belong", "curiosit", "open", "divers", "inclusive", "partner"],
  },
];

function getArchetype(selectedValues: string[]): Archetype {
  const scores = ARCHETYPES.map((arch) => {
    let score = 0;
    for (const val of selectedValues) {
      const v = val.toLowerCase();
      for (const kw of arch.keywords) {
        if (v.includes(kw)) score += 2;
      }
    }
    return { arch, score };
  });
  scores.sort((a, b) => b.score - a.score);
  if (scores[0].score > 0) return scores[0].arch;
  const hash = (selectedValues[0]?.charCodeAt(0) ?? 0) % ARCHETYPES.length;
  return ARCHETYPES[hash];
}

// ─── SVG Icons ────────────────────────────────────────────────────────────────

function IconPeople() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function IconChart() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" /><line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  );
}
function IconBriefcase() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}
function IconBuilding() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="18" rx="1" /><path d="M9 3v18" />
      <path d="M5 7h1m0 4h-1m8-4h1m-1 4h1M5 15h1m8 0h1" />
    </svg>
  );
}
function IconRocket() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}
function IconGrid() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
    </svg>
  );
}
function IconChat() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function IconFlame() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}
function IconLightning() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
function IconDelegate() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
function IconUserX() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <line x1="17" y1="8" x2="23" y2="14" /><line x1="23" y1="8" x2="17" y2="14" />
    </svg>
  );
}
function IconShield() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function IconArrowLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5" /><polyline points="12 19 5 12 12 5" />
    </svg>
  );
}
function IconArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" /><polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
function IconStar() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="#6B46C1" stroke="#6B46C1" strokeWidth="1.5">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

// ─── Shared UI primitives ──────────────────────────────────────────────────────

function StepLabel({ current, total }: { current: number; total: number }) {
  return (
    <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">
      Step {current} of {total}
    </p>
  );
}

function ContinueButton({
  onClick,
  disabled,
  children = "Continue",
}: {
  onClick: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold text-base text-white transition-all duration-150"
      style={{
        background: disabled ? "#C4B5FD" : "#6B46C1",
        cursor: disabled ? "not-allowed" : "pointer",
        boxShadow: disabled ? "none" : "0 4px 24px rgba(107,70,193,0.35)",
      }}
    >
      {children}
      {!disabled && <IconArrowRight />}
    </button>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [visible, setVisible] = useState(true);

  // Form state
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState(false);
  const [role, setRole] = useState("");
  const [challenges, setChallenges] = useState<string[]>([]);
  const [values, setValues] = useState<string[]>([]);

  const nameRef = useRef<HTMLInputElement>(null);

  // Focus name input on mount
  useEffect(() => {
    if (step === 1) nameRef.current?.focus();
  }, [step]);

  function transition(nextStep: number) {
    setVisible(false);
    setTimeout(() => {
      setStep(nextStep);
      setVisible(true);
    }, 180);
  }

  function handleBack() {
    transition(step - 1);
  }

  function handleNameContinue() {
    if (!name.trim()) {
      setNameError(true);
      nameRef.current?.focus();
      return;
    }
    transition(2);
  }

  function handleRoleSelect(id: string) {
    setRole(id);
    setTimeout(() => transition(3), 180);
  }

  function toggleChallenge(id: string) {
    setChallenges((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : prev.length < 2 ? [...prev, id] : prev
    );
  }

  function toggleValue(v: string) {
    setValues((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : prev.length < 3 ? [...prev, v] : prev
    );
  }

  function handleChallengesContinue() {
    if (challenges.length === 0) return;
    transition(4);
  }

  function handleValuesContinue() {
    if (values.length !== 3) return;
    // Save to localStorage
    try {
      const archetype = getArchetype(values);
      localStorage.setItem(
        "metisfy_onboarding",
        JSON.stringify({
          name: name.trim(),
          role,
          challenges,
          values,
          archetypeId: archetype.id,
          completedAt: new Date().toISOString(),
        })
      );
    } catch {
      // ignore
    }
    transition(5);
  }

  const archetype = values.length === 3 ? getArchetype(values) : null;
  const progressPct = ((step - 1) / (TOTAL_STEPS - 1)) * 100;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#FAFAFA", fontFamily: "var(--font-bricolage), sans-serif" }}
    >
      {/* ── Progress bar ─────────────────────────────────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-100">
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{ width: `${progressPct}%`, background: "#6B46C1" }}
        />
      </div>

      {/* ── Back button ──────────────────────────────────────────────────────── */}
      {step > 1 && step < 5 && (
        <button
          onClick={handleBack}
          className="fixed top-5 left-5 z-40 flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors px-3 py-2 rounded-xl hover:bg-gray-100"
        >
          <IconArrowLeft />
          Back
        </button>
      )}

      {/* ── Centered content ─────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-16">
        <div
          className="w-full"
          style={{
            maxWidth: 560,
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.18s ease, transform 0.18s ease",
          }}
        >
          {step === 1 && (
            <Step1
              name={name}
              setName={(v) => { setName(v); setNameError(false); }}
              nameError={nameError}
              nameRef={nameRef}
              onContinue={handleNameContinue}
            />
          )}
          {step === 2 && (
            <Step2
              name={name.trim()}
              selected={role}
              onSelect={handleRoleSelect}
            />
          )}
          {step === 3 && (
            <Step3
              name={name.trim()}
              selected={challenges}
              onToggle={toggleChallenge}
              onContinue={handleChallengesContinue}
            />
          )}
          {step === 4 && (
            <Step4
              selected={values}
              onToggle={toggleValue}
              onContinue={handleValuesContinue}
            />
          )}
          {step === 5 && archetype && (
            <Step5
              name={name.trim()}
              archetype={archetype}
              onDashboard={() => router.push("/dashboard")}
              onAsk={() => router.push("/ask-metisfy")}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Step 1: Welcome + Name ────────────────────────────────────────────────────

function Step1({
  name,
  setName,
  nameError,
  nameRef,
  onContinue,
}: {
  name: string;
  setName: (v: string) => void;
  nameError: boolean;
  nameRef: React.RefObject<HTMLInputElement | null>;
  onContinue: () => void;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Logo */}
      <div className="mb-10">
        <Image src="/logo.png" alt="Metisfy" width={120} height={40} className="h-9 w-auto" />
      </div>

      <StepLabel current={1} total={TOTAL_STEPS} />

      <h1
        className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3 leading-tight"
        style={{ letterSpacing: "-0.02em" }}
      >
        Let&rsquo;s build your<br />leadership profile
      </h1>
      <p className="text-base text-gray-500 mb-10">Takes 3 minutes. No fluff.</p>

      <div className="w-full mb-6 text-left">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          What&rsquo;s your first name?
        </label>
        <input
          ref={nameRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onContinue()}
          placeholder="e.g. Sarah"
          className="w-full px-4 py-4 rounded-2xl border text-base font-medium text-gray-900 outline-none transition-all duration-150"
          style={{
            borderColor: nameError ? "#EF4444" : "#E5E7EB",
            background: "#FFFFFF",
            boxShadow: nameError
              ? "0 0 0 3px rgba(239,68,68,0.12)"
              : "0 0 0 0px transparent",
          }}
          onFocus={(e) => {
            if (!nameError)
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(107,70,193,0.15)";
            e.currentTarget.style.borderColor = nameError ? "#EF4444" : "#6B46C1";
          }}
          onBlur={(e) => {
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.borderColor = nameError ? "#EF4444" : "#E5E7EB";
          }}
        />
        {nameError && (
          <p className="mt-2 text-sm text-red-500">Please enter your first name to continue.</p>
        )}
      </div>

      <ContinueButton onClick={onContinue} />

      <p className="mt-5 text-xs text-gray-400">No credit card needed · Cancel anytime</p>
    </div>
  );
}

// ─── Step 2: Role ─────────────────────────────────────────────────────────────

function Step2({
  name,
  selected,
  onSelect,
}: {
  name: string;
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <div className="text-center mb-8">
        <StepLabel current={2} total={TOTAL_STEPS} />
        <h2
          className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight"
          style={{ letterSpacing: "-0.02em" }}
        >
          What best describes<br />
          your role{name ? `, ${name}` : ""}?
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {ROLES.map(({ id, label, icon: Icon }) => {
          const isSelected = selected === id;
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className="relative flex flex-col items-start gap-3 p-4 rounded-2xl border text-left transition-all duration-150 group"
              style={{
                background: isSelected ? "#F5F3FF" : "#FFFFFF",
                borderColor: isSelected ? "#6B46C1" : "#E5E7EB",
                boxShadow: isSelected ? "0 0 0 2px #6B46C1" : "none",
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = "#C4B5FD";
                  e.currentTarget.style.background = "#FAFAFF";
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = "#E5E7EB";
                  e.currentTarget.style.background = "#FFFFFF";
                }
              }}
            >
              <span
                className="p-2 rounded-xl"
                style={{
                  background: isSelected ? "#EDE9FE" : "#F3F4F6",
                  color: isSelected ? "#6B46C1" : "#6B7280",
                }}
              >
                <Icon />
              </span>
              <span
                className="text-sm font-semibold leading-snug"
                style={{ color: isSelected ? "#4C1D95" : "#111827" }}
              >
                {label}
              </span>
              {isSelected && (
                <span
                  className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: "#6B46C1", color: "#fff" }}
                >
                  <IconCheck />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="text-center text-xs text-gray-400 mt-5">Select one to continue automatically</p>
    </div>
  );
}

// ─── Step 3: Challenges ────────────────────────────────────────────────────────

function Step3({
  name,
  selected,
  onToggle,
  onContinue,
}: {
  name: string;
  selected: string[];
  onToggle: (id: string) => void;
  onContinue: () => void;
}) {
  return (
    <div>
      <div className="text-center mb-8">
        <StepLabel current={3} total={TOTAL_STEPS} />
        <h2
          className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight"
          style={{ letterSpacing: "-0.02em" }}
        >
          What&rsquo;s your biggest<br />leadership challenge?
        </h2>
        <p className="mt-3 text-sm text-gray-500">Pick up to 2 that resonate most right now.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {CHALLENGES.map(({ id, label, icon: Icon }) => {
          const isSelected = selected.includes(id);
          const isDisabled = !isSelected && selected.length >= 2;
          return (
            <button
              key={id}
              onClick={() => !isDisabled && onToggle(id)}
              className="relative flex items-center gap-3 p-4 rounded-2xl border text-left transition-all duration-150"
              style={{
                background: isSelected ? "#F5F3FF" : "#FFFFFF",
                borderColor: isSelected ? "#6B46C1" : "#E5E7EB",
                boxShadow: isSelected ? "0 0 0 2px #6B46C1" : "none",
                opacity: isDisabled ? 0.4 : 1,
                cursor: isDisabled ? "not-allowed" : "pointer",
              }}
              onMouseEnter={(e) => {
                if (!isSelected && !isDisabled) {
                  e.currentTarget.style.borderColor = "#C4B5FD";
                  e.currentTarget.style.background = "#FAFAFF";
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = "#E5E7EB";
                  e.currentTarget.style.background = "#FFFFFF";
                }
              }}
            >
              <span
                className="shrink-0 p-2 rounded-xl"
                style={{
                  background: isSelected ? "#EDE9FE" : "#F3F4F6",
                  color: isSelected ? "#6B46C1" : "#6B7280",
                }}
              >
                <Icon />
              </span>
              <span
                className="text-sm font-semibold leading-snug"
                style={{ color: isSelected ? "#4C1D95" : "#111827" }}
              >
                {label}
              </span>
              {isSelected && (
                <span
                  className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "#6B46C1", color: "#fff" }}
                >
                  <IconCheck />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <ContinueButton onClick={onContinue} disabled={selected.length === 0}>
        {selected.length === 0 ? "Select at least 1" : "Continue"}
      </ContinueButton>
    </div>
  );
}

// ─── Step 4: Values ────────────────────────────────────────────────────────────

function Step4({
  selected,
  onToggle,
  onContinue,
}: {
  selected: string[];
  onToggle: (v: string) => void;
  onContinue: () => void;
}) {
  const remaining = 3 - selected.length;
  return (
    <div>
      <div className="text-center mb-8">
        <StepLabel current={4} total={TOTAL_STEPS} />
        <h2
          className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight"
          style={{ letterSpacing: "-0.02em" }}
        >
          Which 3 values matter most<br />to you as a leader?
        </h2>
        <p className="mt-3 text-sm text-gray-500">
          {remaining > 0
            ? `Choose ${remaining} more value${remaining !== 1 ? "s" : ""}`
            : "Perfect — you're all set"}
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5 justify-center mb-8">
        {VALUES.map((value) => {
          const isSelected = selected.includes(value);
          const isDisabled = !isSelected && selected.length >= 3;
          return (
            <button
              key={value}
              onClick={() => !isDisabled && onToggle(value)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-semibold transition-all duration-150"
              style={{
                background: isSelected ? "#6B46C1" : "#FFFFFF",
                borderColor: isSelected ? "#6B46C1" : "#E5E7EB",
                color: isSelected ? "#FFFFFF" : isDisabled ? "#9CA3AF" : "#374151",
                boxShadow: isSelected ? "0 2px 12px rgba(107,70,193,0.3)" : "none",
                cursor: isDisabled ? "not-allowed" : "pointer",
                opacity: isDisabled ? 0.45 : 1,
              }}
              onMouseEnter={(e) => {
                if (!isSelected && !isDisabled) {
                  e.currentTarget.style.borderColor = "#C4B5FD";
                  e.currentTarget.style.background = "#F5F3FF";
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = "#E5E7EB";
                  e.currentTarget.style.background = "#FFFFFF";
                }
              }}
            >
              {isSelected && <IconCheck />}
              {value}
            </button>
          );
        })}
      </div>

      <ContinueButton onClick={onContinue} disabled={selected.length !== 3}>
        {selected.length !== 3 ? `Choose ${remaining} more` : "See my profile"}
      </ContinueButton>
    </div>
  );
}

// ─── Step 5: Profile Ready ─────────────────────────────────────────────────────

const BADGE_COLORS: Record<string, { bg: string; text: string }> = {
  "Future-Focused": { bg: "#FEF3C7", text: "#92400E" },
  "People-First": { bg: "#FCE7F3", text: "#9D174D" },
  "Systems-Thinker": { bg: "#DBEAFE", text: "#1E40AF" },
  "Change-Driver": { bg: "#FEE2E2", text: "#991B1B" },
  "Trust-Builder": { bg: "#D1FAE5", text: "#065F46" },
  "Relationship-Builder": { bg: "#EDE9FE", text: "#4C1D95" },
};

function Step5({
  name,
  archetype,
  onDashboard,
  onAsk,
}: {
  name: string;
  archetype: Archetype;
  onDashboard: () => void;
  onAsk: () => void;
}) {
  const badgeStyle = BADGE_COLORS[archetype.badge] ?? { bg: "#EDE9FE", text: "#4C1D95" };
  const [emailVal, setEmailVal] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  useEffect(() => {
    const COLORS = ["#6B46C1", "#A78BFA", "#DDD6FE", "#F9A8D4", "#FCD34D", "#6EE7B7"];
    const pieces: HTMLDivElement[] = [];
    for (let i = 0; i < 48; i++) {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      const size = Math.random() * 8 + 6;
      el.style.cssText = `
        left: ${Math.random() * 100}vw;
        width: ${size}px;
        height: ${size}px;
        background: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
        animation-duration: ${Math.random() * 2 + 2}s;
        animation-delay: ${Math.random() * 0.8}s;
        border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
      `;
      document.body.appendChild(el);
      pieces.push(el);
    }
    const cleanup = setTimeout(() => pieces.forEach((p) => p.remove()), 4000);
    return () => { clearTimeout(cleanup); pieces.forEach((p) => p.remove()); };
  }, []);

  function submitEmail(e: React.FormEvent) {
    e.preventDefault();
    if (!emailVal.trim() || !emailVal.includes("@")) return;
    try {
      localStorage.setItem(
        "metisfy_email_popup",
        JSON.stringify({ captured: true, name, email: emailVal.trim(), capturedAt: new Date().toISOString() })
      );
    } catch {}
    setEmailSubmitted(true);
  }

  return (
    <div className="flex flex-col items-center text-center">
      {/* Celebration */}
      <div className="flex gap-1 mb-6">
        <IconStar />
        <IconStar />
        <IconStar />
      </div>

      <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-3">
        Your leadership archetype
      </p>

      <h1
        className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight"
        style={{ letterSpacing: "-0.03em" }}
      >
        {archetype.title}
      </h1>

      {/* Badge */}
      <span
        className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6"
        style={{ background: badgeStyle.bg, color: badgeStyle.text }}
      >
        {archetype.badge}
      </span>

      {/* Description card */}
      <div
        className="w-full rounded-2xl px-6 py-5 mb-6 text-left"
        style={{
          background: "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)",
          border: "1px solid #DDD6FE",
        }}
      >
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
          {archetype.description}
        </p>
      </div>

      {/* Email capture */}
      {!emailSubmitted ? (
        <form
          onSubmit={submitEmail}
          className="w-full rounded-2xl px-6 py-5 mb-6 text-left"
          style={{ background: "#F9FAFB", border: "1px solid #E5E7EB" }}
        >
          <p className="text-sm font-bold text-gray-900 mb-1">
            Get your daily leadership insight
          </p>
          <p className="text-xs text-gray-500 mb-3">
            One practical insight, every morning. 2 minutes. Actually useful.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              value={emailVal}
              onChange={(e) => setEmailVal(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none min-w-0"
              onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
            />
            <button
              type="submit"
              className="shrink-0 px-4 py-2.5 rounded-xl text-sm font-bold text-white"
              style={{ background: "#6B46C1" }}
            >
              Subscribe
            </button>
          </div>
        </form>
      ) : (
        <div
          className="w-full rounded-2xl px-6 py-4 mb-6 flex items-center gap-3"
          style={{ background: "#D1FAE5", border: "1px solid #A7F3D0" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <p className="text-sm font-semibold text-emerald-800">
            You&rsquo;re in — first insight arrives tomorrow morning.
          </p>
        </div>
      )}

      {/* CTAs */}
      <div className="w-full flex flex-col gap-3">
        <button
          onClick={onDashboard}
          className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold text-base text-white transition-all duration-150"
          style={{
            background: "#6B46C1",
            boxShadow: "0 4px 24px rgba(107,70,193,0.35)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#553C9A")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#6B46C1")}
        >
          Explore your Dashboard
          <IconArrowRight />
        </button>

        <button
          onClick={onAsk}
          className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold text-base transition-all duration-150"
          style={{
            background: "#FFFFFF",
            border: "2px solid #E5E7EB",
            color: "#374151",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#C4B5FD";
            e.currentTarget.style.background = "#F5F3FF";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "#E5E7EB";
            e.currentTarget.style.background = "#FFFFFF";
          }}
        >
          Ask Metisfy your first question
          <IconArrowRight />
        </button>
      </div>

      <p className="mt-6 text-xs text-gray-400">
        {name ? `Welcome aboard, ${name}. ` : ""}Your 3-day trial has started.
      </p>
    </div>
  );
}
