"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type TeamMember = {
  id: string;
  name: string;
  email: string;
  archetype: string;
  archetypeBadge: string;
  topValues: string[];
  joinedAt: string;
  isManager?: boolean;
};

type TeamConfig = {
  teamId: string;
  teamName: string;
  managerName: string;
  createdAt: string;
  members: TeamMember[];
};

const BADGE_COLORS: Record<string, string> = {
  "Future-Focused": "#92400E",
  "People-First": "#9D174D",
  "Systems-Thinker": "#1E40AF",
  "Change-Driver": "#991B1B",
  "Trust-Builder": "#065F46",
  "Relationship-Builder": "#4C1D95",
};

function generateTeamId(name: string): string {
  const base = name.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6).padEnd(4, "X");
  const rand = Math.floor(Math.random() * 9000 + 1000);
  return `${base}${rand}`;
}

function getStrengthsSummary(members: TeamMember[]) {
  const valueCounts: Record<string, number> = {};
  for (const m of members) {
    for (const v of m.topValues) {
      valueCounts[v] = (valueCounts[v] ?? 0) + 1;
    }
  }
  const sorted = Object.entries(valueCounts).sort((a, b) => b[1] - a[1]);
  return sorted.slice(0, 4);
}

function archetypeDistribution(members: TeamMember[]) {
  const counts: Record<string, number> = {};
  for (const m of members) {
    counts[m.archetype] = (counts[m.archetype] ?? 0) + 1;
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

function JoinView({ teamId }: { teamId: string }) {
  const [teamConfig, setTeamConfig] = useState<TeamConfig | null>(null);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    // Look for team in all localStorage keys
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith("metisfy_team_")) {
        try {
          const config = JSON.parse(localStorage.getItem(key) ?? "{}") as TeamConfig;
          if (config.teamId === teamId) { setTeamConfig(config); break; }
        } catch {}
      }
    }
  }, [teamId]);

  function handleJoin() {
    if (!teamConfig) return;
    // Read onboarding profile
    let member: TeamMember;
    try {
      const ob = JSON.parse(localStorage.getItem("metisfy_onboarding") ?? "{}");
      member = {
        id: `member-${Date.now()}`,
        name: ob.name || "Team Member",
        email: "",
        archetype: ob.archetypeId || "anchor",
        archetypeBadge: "Trust-Builder",
        topValues: ob.values?.slice(0, 3) ?? [],
        joinedAt: new Date().toISOString(),
      };
    } catch {
      member = { id: `member-${Date.now()}`, name: "Team Member", email: "", archetype: "anchor", archetypeBadge: "Trust-Builder", topValues: [], joinedAt: new Date().toISOString() };
    }

    const updated = { ...teamConfig, members: [...(teamConfig.members || []), member] };
    localStorage.setItem(`metisfy_team_${teamConfig.teamId}`, JSON.stringify(updated));
    setJoined(true);
  }

  if (!teamConfig) return (
    <div className="text-center py-16">
      <p className="text-gray-500">Team not found. The invite link may have expired or the team was created on a different device.</p>
      <Link href="/team" className="mt-4 inline-flex text-[#6B46C1] font-semibold text-sm hover:underline">Create your own team →</Link>
    </div>
  );

  return (
    <div className="max-w-md mx-auto text-center py-16 px-6">
      {joined ? (
        <>
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-5">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
            You&rsquo;ve joined {teamConfig.teamName}
          </h2>
          <p className="text-gray-500 text-sm mb-6">Your profile has been added to the team. The manager can now see your archetype and top values.</p>
          <Link href="/dashboard" className="inline-flex items-center gap-2 px-6 py-3 bg-[#6B46C1] text-white font-bold rounded-xl text-sm hover:bg-[#553C9A] transition-colors">
            Go to your Dashboard
          </Link>
        </>
      ) : (
        <>
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#F5F3FF] flex items-center justify-center mb-5">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
            Join {teamConfig.teamName}
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            {teamConfig.managerName} has invited you to join their Metisfy team. Your leadership profile (archetype and top values) will be shared with the team.
          </p>
          <button
            onClick={handleJoin}
            className="w-full py-4 bg-[#6B46C1] text-white font-bold rounded-2xl text-sm hover:bg-[#553C9A] transition-colors shadow-lg shadow-[#6B46C1]/25"
          >
            Join team — share my profile
          </button>
          <p className="mt-3 text-xs text-gray-400">No account required. Your data stays in your browser.</p>
        </>
      )}
    </div>
  );
}

function TeamPageInner() {
  const searchParams = useSearchParams();
  const joinCode = searchParams.get("code");

  const [team, setTeam] = useState<TeamConfig | null>(null);
  const [mounted, setMounted] = useState(false);
  const [creating, setCreating] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Find existing team managed by this user
    const onboarding = JSON.parse(localStorage.getItem("metisfy_onboarding") ?? "{}");
    const managerName = onboarding.name || "";
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith("metisfy_team_")) {
        try {
          const config = JSON.parse(localStorage.getItem(key) ?? "{}") as TeamConfig;
          if (config.managerName === managerName || !managerName) {
            setTeam(config);
            break;
          }
        } catch {}
      }
    }
  }, []);

  function createTeam() {
    if (!teamName.trim()) return;
    const ob = JSON.parse(localStorage.getItem("metisfy_onboarding") ?? "{}");
    const archetypeId = ob.archetypeId || "anchor";
    const manager: TeamMember = {
      id: "manager",
      name: ob.name || "Manager",
      email: "",
      archetype: archetypeId,
      archetypeBadge: "Trust-Builder",
      topValues: ob.values?.slice(0, 3) ?? [],
      joinedAt: new Date().toISOString(),
      isManager: true,
    };
    const config: TeamConfig = {
      teamId: generateTeamId(teamName),
      teamName: teamName.trim(),
      managerName: ob.name || "Manager",
      createdAt: new Date().toISOString(),
      members: [manager],
    };
    localStorage.setItem(`metisfy_team_${config.teamId}`, JSON.stringify(config));
    setTeam(config);
    setCreating(false);
  }

  function addInvite() {
    if (!inviteEmail.trim() || !team) return;
    // Just record the invited email (demo: no real sending)
    const updated = {
      ...team,
      invited: [...((team as TeamConfig & { invited?: string[] }).invited ?? []), inviteEmail.trim()],
    };
    localStorage.setItem(`metisfy_team_${team.teamId}`, JSON.stringify(updated));
    setTeam(updated as TeamConfig);
    setInviteEmail("");
  }

  function copyLink() {
    if (!team) return;
    const url = `${window.location.origin}/team?code=${team.teamId}`;
    navigator.clipboard.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  if (!mounted) return null;

  // Join flow
  if (joinCode) {
    return (
      <>
        <Navbar />
        <main className="flex-1 bg-gray-50 min-h-screen">
          <JoinView teamId={joinCode} />
        </main>
        <Footer />
      </>
    );
  }

  const strengths = team ? getStrengthsSummary(team.members) : [];
  const archetypes = team ? archetypeDistribution(team.members) : [];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 min-h-screen">
        <section className="bg-white border-b border-gray-100 py-10 lg:py-14">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-[11px] font-bold text-[#6B46C1] uppercase tracking-[0.22em] mb-2">Team Dashboard</p>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
                  {team ? team.teamName : "Your Leadership Team"}
                </h1>
                {team && <p className="mt-1.5 text-sm text-gray-500">{team.members.length} member{team.members.length !== 1 ? "s" : ""} · Created {new Date(team.createdAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</p>}
              </div>
              {team && (
                <button onClick={copyLink} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border font-semibold text-sm transition-colors" style={{ borderColor: copied ? "#059669" : "#E5E7EB", color: copied ? "#059669" : "#374151", background: copied ? "#D1FAE5" : "#FFFFFF" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  {copied ? "Copied!" : "Copy invite link"}
                </button>
              )}
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
          {/* No team — create */}
          {!team && !creating && (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#F5F3FF] flex items-center justify-center mb-5">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>Create your team</h2>
              <p className="text-sm text-gray-500 mb-8 max-w-sm mx-auto">Invite team members, see their archetypes and top values, and get a collective strengths summary.</p>
              <button onClick={() => setCreating(true)} className="px-7 py-4 bg-[#6B46C1] text-white font-bold rounded-xl text-sm hover:bg-[#553C9A] transition-colors shadow-lg shadow-[#6B46C1]/25">
                Create team
              </button>
            </div>
          )}

          {/* Create form */}
          {creating && (
            <div className="max-w-md mx-auto bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
              <h2 className="font-bold text-gray-900 mb-5">Name your team</h2>
              <input
                type="text" placeholder="e.g. Senior Leadership Team" value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none mb-4 transition-all"
                onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
              />
              <div className="flex gap-3">
                <button onClick={createTeam} disabled={!teamName.trim()} className="flex-1 py-3 bg-[#6B46C1] text-white font-bold rounded-xl text-sm disabled:opacity-40 hover:bg-[#553C9A] transition-colors">Create team</button>
                <button onClick={() => setCreating(false)} className="px-5 py-3 border border-gray-200 text-gray-700 font-semibold rounded-xl text-sm hover:border-gray-300 transition-colors">Cancel</button>
              </div>
            </div>
          )}

          {/* Team dashboard */}
          {team && (
            <>
              {/* Collective summary */}
              {team.members.length > 1 && (
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-wider mb-4">Collective Strengths</p>
                    <div className="space-y-2.5">
                      {strengths.map(([value, count]) => (
                        <div key={value} className="flex items-center justify-between gap-3">
                          <span className="text-sm font-semibold text-gray-800">{value}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-full bg-[#6B46C1] rounded-full" style={{ width: `${(count / team.members.length) * 100}%` }} />
                            </div>
                            <span className="text-xs text-gray-400 shrink-0">{count}/{team.members.length}</span>
                          </div>
                        </div>
                      ))}
                      {strengths.length === 0 && <p className="text-sm text-gray-400">More members needed for analysis.</p>}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <p className="text-xs font-bold text-[#6B46C1] uppercase tracking-wider mb-4">Archetype Mix</p>
                    <div className="space-y-2.5">
                      {archetypes.map(([archetype, count]) => (
                        <div key={archetype} className="flex items-center justify-between gap-3">
                          <span className="text-sm font-semibold text-gray-800 capitalize">{archetype}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(count / team.members.length) * 100}%` }} />
                            </div>
                            <span className="text-xs text-gray-400 shrink-0">{count}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Invite box */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <p className="text-sm font-bold text-gray-900 mb-1">Invite team members</p>
                <p className="text-xs text-gray-500 mb-4">Share the link below, or add members by email to track invitations.</p>
                <div className="bg-gray-50 rounded-xl px-4 py-3 text-xs font-mono text-gray-600 mb-4 break-all">
                  {typeof window !== "undefined" ? `${window.location.origin}/team?code=${team.teamId}` : `/team?code=${team.teamId}`}
                </div>
                <div className="flex gap-2">
                  <input
                    type="email" placeholder="colleague@company.com" value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 outline-none min-w-0 transition-all"
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#6B46C1")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E7EB")}
                    onKeyDown={(e) => e.key === "Enter" && addInvite()}
                  />
                  <button onClick={addInvite} className="px-4 py-2.5 bg-[#6B46C1] text-white font-bold text-sm rounded-xl hover:bg-[#553C9A] transition-colors shrink-0">
                    Add
                  </button>
                  <button onClick={copyLink} className="px-4 py-2.5 border border-gray-200 text-gray-700 font-semibold text-sm rounded-xl hover:border-gray-300 transition-colors shrink-0">
                    {copied ? "Copied!" : "Copy link"}
                  </button>
                </div>
              </div>

              {/* Members grid */}
              <div>
                <p className="text-sm font-bold text-gray-900 mb-4">Team members ({team.members.length})</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {team.members.map((m) => (
                    <div key={m.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-[#6B46C1] flex items-center justify-center text-white text-sm font-bold shrink-0">
                          {m.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{m.name}</p>
                          {m.isManager && <span className="text-[10px] font-bold text-[#6B46C1] uppercase tracking-wider">Manager</span>}
                        </div>
                      </div>
                      <span
                        className="inline-block text-[10px] font-bold px-2.5 py-1 rounded-full mb-3"
                        style={{ background: "#F5F3FF", color: BADGE_COLORS[m.archetypeBadge] ?? "#4C1D95" }}
                      >
                        {m.archetype}
                      </span>
                      {m.topValues.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {m.topValues.map((v) => (
                            <span key={v} className="text-[10px] text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">{v}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function TeamPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#6B46C1] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <TeamPageInner />
    </Suspense>
  );
}
