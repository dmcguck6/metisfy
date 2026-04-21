import fs from "fs";
import path from "path";
import Papa from "papaparse";

const dataDir = path.join(process.cwd(), "data");

function readCsv<T>(filename: string): T[] {
  const filePath = path.join(dataDir, filename);
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, "utf-8");
  const result = Papa.parse<T>(raw, { header: true, skipEmptyLines: true });
  return result.data;
}

export type KnowledgeEntry = {
  Title: string;
  Category: string;
  Description: string;
  "Actionable Advice": string;
  Example: string;
  "Why it Matters": string;
  Keywords: string;
  "Primary Keyword": string;
  "Leadership Skill": string;
  Values: string;
  "Search Text": string;
};

export type SkillEntry = {
  "Skill Name": string;
  Description: string;
  Image: string;
  "Knowledge Base": string;
};

export type ValueEntry = {
  "Value Name": string;
  Description: string;
  "Problem Lens": string;
  "Future Lens": string;
  "Competency Lens": string;
  "Problem Lens Challenge": string;
  "Problem Lens Frame": string;
  "Future Lens Challenge": string;
  "Future Lens Frame": string;
  "Competency Lens Challenge": string;
  "Competency Lens Frame": string;
  Image: string;
};

export function loadKnowledgeBase() {
  return readCsv<KnowledgeEntry>("Knowledge Base 09_04.csv");
}

export function loadSkills() {
  return readCsv<SkillEntry>("Leadership Skills 09_04.csv");
}

export function loadValues() {
  return readCsv<ValueEntry>("Leadership Values 09_04.csv");
}
