import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM = `You are a senior leadership coach analysing a real leadership situation. Respond with a structured JSON object only — no markdown fences, no extra text.

Required JSON shape:
{
  "whatReallyGoingOn": "2-3 sentences. The real dynamics beneath the surface — power, fear, ego, miscommunication, unclear expectations, etc.",
  "riskIfNothing": "1-2 sentences. Concrete consequence of inaction in this specific situation.",
  "approaches": [
    {
      "rank": 1,
      "title": "short approach name",
      "description": "2-3 sentences of specific, actionable guidance for this exact situation.",
      "pros": "brief upside",
      "cons": "brief risk or tradeoff"
    },
    { "rank": 2, ... },
    { "rank": 3, ... }
  ],
  "openingLine": "Word-for-word script of the first sentence they could say or write — specific, human, direct. No placeholder text."
}`;

export async function POST(request: NextRequest) {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const { situationType, whoInvolved, whatHappened, desiredOutcome } = body;
  if (!situationType || !whatHappened) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  const prompt = `Leadership situation: ${situationType}
Who is involved: ${whoInvolved || "Not specified"}
What happened: ${whatHappened}
Desired outcome: ${desiredOutcome || "Not specified"}

Analyse this situation and return the JSON object as instructed.`;

  try {
    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1200,
      system: SYSTEM,
      messages: [{ role: "user", content: prompt }],
    });

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("");

    const parsed = JSON.parse(text);
    return Response.json(parsed);
  } catch (err) {
    console.error("[/api/simulator]", err);
    return Response.json({ error: "Analysis failed. Please try again." }, { status: 500 });
  }
}
