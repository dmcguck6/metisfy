import { NextRequest } from "next/server";
import { loadKnowledgeBase, loadSkills, loadValues } from "../../lib/loadData";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  switch (type) {
    case "values": {
      return Response.json(loadValues());
    }

    case "skills": {
      return Response.json(loadSkills());
    }

    case "categories": {
      const kb = loadKnowledgeBase();
      const cats = [...new Set(kb.map((e) => e.Category).filter(Boolean))].sort();
      return Response.json(cats);
    }

    case "kb-by-category": {
      const cat = searchParams.get("cat") ?? "";
      const limit = parseInt(searchParams.get("limit") ?? "15", 10);
      const kb = loadKnowledgeBase();
      const entries = kb
        .filter((e) => e.Category === cat)
        .slice(0, limit)
        .map((e) => ({
          title: e.Title,
          category: e.Category,
          description: e.Description,
          advice: e["Actionable Advice"],
          why: e["Why it Matters"],
        }));
      return Response.json(entries);
    }

    case "kb-feed": {
      // Return a diverse sample: up to 4 entries from each of the first 8 categories
      const kb = loadKnowledgeBase();
      const grouped: Record<string, typeof kb> = {};
      for (const e of kb) {
        if (!e.Category) continue;
        if (!grouped[e.Category]) grouped[e.Category] = [];
        if (grouped[e.Category].length < 4) grouped[e.Category].push(e);
      }
      const sample = Object.values(grouped)
        .flat()
        .slice(0, 24)
        .map((e) => ({
          title: e.Title,
          category: e.Category,
          description: e.Description,
          advice: e["Actionable Advice"],
          why: e["Why it Matters"],
        }));
      return Response.json(sample);
    }

    case "daily": {
      const kb = loadKnowledgeBase();
      const today = new Date();
      const start = new Date(today.getFullYear(), 0, 0);
      const dayOfYear = Math.floor((today.getTime() - start.getTime()) / 86_400_000);
      const entry = kb[dayOfYear % kb.length];
      return Response.json({
        title: entry.Title,
        category: entry.Category,
        description: entry.Description,
        advice: entry["Actionable Advice"],
        why: entry["Why it Matters"],
      });
    }

    case "random": {
      const kb = loadKnowledgeBase();
      const entry = kb[Math.floor(Math.random() * kb.length)];
      return Response.json({
        title: entry.Title,
        category: entry.Category,
        description: entry.Description,
        advice: entry["Actionable Advice"],
        why: entry["Why it Matters"],
      });
    }

    case "strength": {
      const valueNames = (searchParams.get("values") ?? "")
        .split(",")
        .map((v) => v.trim().toLowerCase())
        .filter(Boolean);
      const kb = loadKnowledgeBase();
      const entries = kb
        .filter((e) => {
          if (!e.Values) return false;
          const ev = e.Values.toLowerCase();
          return valueNames.some((v) => ev.includes(v));
        })
        .slice(0, 12)
        .map((e) => ({
          title: e.Title,
          category: e.Category,
          description: e.Description,
          why: e["Why it Matters"],
          skill: e["Leadership Skill"],
        }));
      return Response.json(entries);
    }

    default:
      return Response.json({ error: "Unknown type" }, { status: 400 });
  }
}
