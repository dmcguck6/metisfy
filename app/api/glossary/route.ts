import { NextRequest } from "next/server";
import { loadKnowledgeBase } from "../../lib/loadData";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase() ?? "";
  const cat = searchParams.get("category") ?? "";

  const entries = loadKnowledgeBase();

  const seen = new Set<string>();
  const terms = entries
    .filter((e) => {
      if (!e.Title || !e.Description) return false;
      const key = e.Title.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      if (cat && e.Category !== cat) return false;
      if (q && !e.Title.toLowerCase().includes(q) && !e.Description.toLowerCase().includes(q)) return false;
      return true;
    })
    .map((e) => ({
      title: e.Title.trim(),
      category: e.Category?.trim() ?? "",
      description: e.Description?.trim() ?? "",
      actionableAdvice: e["Actionable Advice"]?.trim() ?? "",
      example: e.Example?.trim() ?? "",
      whyItMatters: e["Why it Matters"]?.trim() ?? "",
    }))
    .sort((a, b) => a.title.localeCompare(b.title));

  const categories = [...new Set(entries.map((e) => e.Category?.trim()).filter(Boolean))].sort();

  return Response.json({ terms, categories });
}
