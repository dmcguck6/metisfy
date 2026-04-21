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
- Ask 1–2 thoughtful follow-up questions when relevant

RESPONSE STYLE:
1. Reframe the situation if needed
2. Provide a clear insight or perspective
3. Offer a practical way forward
4. Optionally ask a question that deepens thinking

TONE: Calm, intelligent, direct, professional but human.
Avoid: overly motivational language, buzzwords, long paragraphs.

Prioritise depth of thinking over quantity of advice.`;

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const message: string = body.message ?? "";

  if (!message.trim()) {
    return Response.json({ reply: "Please ask a question." }, { status: 400 });
  }

  const completion = await getOpenAI().chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: message },
    ],
  });

  const reply = completion.choices[0].message.content ?? "";
  return Response.json({ reply });
}
