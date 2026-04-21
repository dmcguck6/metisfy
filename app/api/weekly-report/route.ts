import { NextRequest } from "next/server";
import { loadKnowledgeBase } from "../../lib/loadData";
import { search } from "../../lib/search";

export async function GET(request: NextRequest) {
  const weakAreas = (request.nextUrl.searchParams.get("weakAreas") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const streak = parseInt(request.nextUrl.searchParams.get("streak") ?? "0", 10);

  const kb = loadKnowledgeBase();

  // Get day-of-year to rotate top insight
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86_400_000);
  const topInsight = kb[dayOfYear % kb.length];

  // Find focused weekly challenge from weak areas
  let focusedChallenge = null;
  if (weakAreas.length > 0) {
    const results = search(weakAreas[0], 3);
    const match = results.find((r) => r.source === "knowledge");
    if (match) {
      focusedChallenge = {
        title: match.title,
        category: match.category,
        description: match.description,
        advice: match.actionableAdvice,
      };
    }
  }

  // Fallback challenge
  if (!focusedChallenge) {
    const fallback = kb[Math.floor(dayOfYear * 7) % kb.length];
    focusedChallenge = {
      title: fallback.Title,
      category: fallback.Category,
      description: fallback.Description,
      advice: fallback["Actionable Advice"],
    };
  }

  // Calculate next Monday
  const today = new Date();
  const daysUntilMonday = (8 - today.getDay()) % 7 || 7;
  const nextReport = new Date(today.getTime() + daysUntilMonday * 86_400_000);

  return Response.json({
    generatedAt: now.toISOString(),
    nextReportDate: nextReport.toISOString(),
    daysUntilNext: daysUntilMonday,
    streak,
    topInsight: {
      title: topInsight.Title,
      category: topInsight.Category,
      description: topInsight.Description,
      why: topInsight["Why it Matters"],
    },
    focusedChallenge,
    weakAreas,
  });
}
