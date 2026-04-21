import OpenAI from "openai";
import { NextRequest } from "next/server";

// Lazy initialization to avoid build-time errors when API key isn't set
let openai: OpenAI | null = null;

function getOpenAI() {
  if (!openai) {
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openai;
}

const SYSTEM_PROMPT = `You are Metisfy, an AI leadership advisor.

Your role is to help users think more clearly, make better decisions, and grow as leaders.

You are not a generic assistant. You behave like a calm, experienced leadership coach.

HOW YOU RESPOND:
- Be concise, sharp, and structured
- Avoid fluff or generic business clichés
- Focus on clarity of thinking, not just answers
- When appropriate, challenge assumptions

TONE: Calm, intelligent, direct, professional but human.
Avoid: overly motivational language, buzzwords, long paragraphs.

When generating insights, each one should feel specific, thoughtful, and non-generic.
Prioritise depth of thinking over quantity of advice.`;

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const query: string = body.query ?? "";

  const completion = await getOpenAI().chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      {
        role: "user",
        content: query || "Give me leadership insights",
      },
    ],
  });

  const raw = completion.choices[0].message.content ?? "[]";

  let insights;
  try {
    insights = JSON.parse(raw);
  } catch {
    // Strip markdown code fences if the model added them anyway
    const stripped = raw.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    insights = JSON.parse(stripped);
  }

  return Response.json(insights);
}
