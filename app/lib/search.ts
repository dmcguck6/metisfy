import { loadKnowledgeBase, loadSkills, loadValues } from "./loadData";

export type SearchResult = {
  source: "knowledge" | "skill" | "value";
  title: string;
  category: string;
  description: string;
  actionableAdvice: string;
  example?: string;
  whyItMatters?: string;
  score: number;
};

const STOP_WORDS = new Set([
  "a","an","the","and","or","but","in","on","at","to","for","of","with",
  "is","it","its","be","are","was","were","do","did","does","have","has",
  "had","will","would","could","should","may","might","can","this","that",
  "these","those","i","we","you","he","she","they","my","our","your","his",
  "her","their","me","us","him","them","about","from","by","up","out","if",
  "so","then","than","as","into","just","how","what","when","who","which",
  "there","here","all","some","any","not","no","more","also","very","too",
]);

// Expand informal or non-leadership words into relevant leadership concepts
const CONCEPT_EXPANSION: Record<string, string[]> = {
  beer: ["social", "morale", "bonding", "culture", "recognition", "motivation", "wellbeing", "celebration", "team"],
  drinks: ["social", "morale", "bonding", "culture", "recognition", "celebration", "team"],
  pub: ["social", "morale", "bonding", "culture", "team", "relationships"],
  party: ["recognition", "celebration", "culture", "morale", "motivation", "team"],
  lunch: ["relationships", "culture", "bonding", "team", "connection"],
  coffee: ["relationships", "connection", "communication", "team", "one-on-one"],
  fun: ["engagement", "morale", "culture", "motivation", "wellbeing"],
  boring: ["engagement", "motivation", "morale", "purpose", "meaning"],
  bored: ["engagement", "motivation", "morale", "purpose"],
  money: ["compensation", "recognition", "motivation", "retention", "reward"],
  pay: ["compensation", "recognition", "motivation", "retention"],
  salary: ["compensation", "recognition", "motivation", "retention"],
  raise: ["recognition", "motivation", "feedback", "performance", "compensation"],
  fired: ["performance", "accountability", "difficult conversations", "feedback"],
  firing: ["performance", "accountability", "difficult conversations", "feedback"],
  quit: ["retention", "engagement", "motivation", "culture", "wellbeing"],
  leaving: ["retention", "engagement", "motivation", "culture", "feedback"],
  resignation: ["retention", "engagement", "culture", "feedback"],
  angry: ["conflict", "emotional intelligence", "communication", "difficult conversations"],
  upset: ["conflict", "emotional intelligence", "communication", "psychological safety"],
  crying: ["empathy", "psychological safety", "emotional intelligence", "wellbeing"],
  yelling: ["conflict", "emotional intelligence", "feedback", "communication"],
  shouting: ["conflict", "communication", "psychological safety"],
  stressed: ["wellbeing", "resilience", "psychological safety", "workload", "burnout"],
  burnout: ["wellbeing", "resilience", "workload", "motivation", "sustainability"],
  overwhelmed: ["wellbeing", "delegation", "prioritisation", "workload", "resilience"],
  remote: ["communication", "connection", "culture", "trust", "team"],
  hybrid: ["communication", "connection", "culture", "trust", "team"],
  meeting: ["communication", "decision making", "accountability", "collaboration"],
  meetings: ["communication", "decision making", "accountability", "collaboration"],
  email: ["communication", "clarity", "feedback", "accountability"],
  slack: ["communication", "clarity", "team", "culture"],
  hire: ["recruitment", "culture", "team", "talent", "onboarding"],
  hiring: ["recruitment", "culture", "team", "talent", "onboarding"],
  onboard: ["culture", "team", "communication", "relationships", "trust"],
  micromanage: ["delegation", "trust", "autonomy", "accountability", "empowerment"],
  micromanaging: ["delegation", "trust", "autonomy", "accountability"],
  politics: ["influence", "trust", "communication", "relationships", "culture"],
  gossip: ["trust", "culture", "communication", "psychological safety"],
  lazy: ["motivation", "accountability", "performance", "engagement"],
  underperform: ["performance", "feedback", "accountability", "coaching"],
  conflict: ["difficult conversations", "communication", "trust", "psychological safety"],
  disagreement: ["conflict", "communication", "trust", "difficult conversations"],
  promotion: ["recognition", "feedback", "growth", "motivation", "talent"],
  junior: ["coaching", "mentoring", "development", "feedback", "growth"],
  senior: ["leadership", "influence", "strategy", "mentoring", "accountability"],
  budget: ["prioritisation", "decision making", "strategy", "accountability"],
  deadline: ["accountability", "prioritisation", "communication", "performance"],
  presentation: ["communication", "influence", "clarity", "confidence"],
  speaking: ["communication", "influence", "clarity", "confidence"],
  introvert: ["communication", "confidence", "self-awareness", "strengths"],
  anxiety: ["psychological safety", "confidence", "resilience", "wellbeing"],
  imposter: ["confidence", "self-awareness", "psychological safety", "growth"],
};

function tokenize(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
}

function expandTokens(tokens: string[]): string[] {
  const expanded = new Set<string>();
  for (const t of tokens) {
    if (STOP_WORDS.has(t)) continue;
    expanded.add(t);
    const extras = CONCEPT_EXPANSION[t];
    if (extras) {
      for (const e of extras) {
        // multi-word expansions: add each word too
        for (const w of e.split(/\s+/)) expanded.add(w);
      }
    }
  }
  return Array.from(expanded);
}

function scoreEntry(haystack: string, tokens: string[]): number {
  const lower = haystack.toLowerCase();
  return tokens.reduce((acc, token) => {
    if (STOP_WORDS.has(token)) return acc;
    if (lower.includes(token)) acc += token.length > 4 ? 3 : token.length > 2 ? 1 : 0;
    return acc;
  }, 0);
}

export function search(query: string, topN = 5): SearchResult[] {
  if (!query.trim()) return [];

  const rawTokens = tokenize(query);
  const tokens = expandTokens(rawTokens);
  const results: SearchResult[] = [];

  // Knowledge base
  for (const row of loadKnowledgeBase()) {
    const haystack = [
      row.Title,
      row.Description,
      row.Keywords,
      row["Search Text"],
      row["Primary Keyword"],
      row["Leadership Skill"],
      row.Category,
    ].join(" ");

    const s = scoreEntry(haystack, tokens);
    if (s > 0) {
      results.push({
        source: "knowledge",
        title: row.Title,
        category: row.Category,
        description: row.Description,
        actionableAdvice: row["Actionable Advice"],
        example: row.Example,
        whyItMatters: row["Why it Matters"],
        score: s,
      });
    }
  }

  // Skills
  for (const row of loadSkills()) {
    const haystack = [row["Skill Name"], row.Description].join(" ");
    const s = scoreEntry(haystack, tokens);
    if (s > 0) {
      results.push({
        source: "skill",
        title: row["Skill Name"],
        category: "Leadership Skill",
        description: row.Description,
        actionableAdvice: "",
        score: s,
      });
    }
  }

  // Values
  for (const row of loadValues()) {
    const haystack = [row["Value Name"], row.Description].join(" ");
    const s = scoreEntry(haystack, tokens);
    if (s > 0) {
      results.push({
        source: "value",
        title: row["Value Name"],
        category: "Leadership Value",
        description: row.Description,
        actionableAdvice: "",
        score: s,
      });
    }
  }

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}
