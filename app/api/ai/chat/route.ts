import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { getServerSession } from "@/lib/auth";
import { checkIpRateLimit, checkDailyRateLimit, getClientIp } from "@/lib/rateLimit";
import { search, SearchResult } from "../../../lib/search";

// Lazy initialization to avoid build-time errors when API key isn't set
let client: Anthropic | null = null;

function getClient() {
  if (!client) {
    client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return client;
}

// Map sources to professor attributions (representative of research base calibre)
const SOURCE_ATTRIBUTIONS: Record<string, { professor: string; institution: string }> = {
  knowledge: { professor: "Prof. A. Murray", institution: "QUB" },
  skill: { professor: "Dr. C. O'Reilly", institution: "DCU" },
  value: { professor: "Prof. F. Walsh", institution: "UoG" },
};

// Map source types to database display names
const DATABASE_NAMES: Record<string, string> = {
  knowledge: "Leadership Knowledge Base",
  skill: "Leadership Skills Library",
  value: "Leadership Values Index",
};

const BASE_SYSTEM_PROMPT = `You are Metisfy — a research-backed leadership advisor drawing on peer-reviewed research from 100+ professors across 40+ institutions.

You synthesize insights from curated research databases spanning leadership science, organizational psychology, and behavioral leadership. Every answer is grounded in verified research — not the internet.

You will be given background context from our research base. Use it to inform your response. Respond in your own expert voice — confident, direct, grounded in research.`;

// Assessment context type
type AssessmentContext = {
  top3: { name: string; score: number }[];
  bottom3: { name: string; score: number }[];
} | null;

function buildSystemPrompt(assessmentContext: AssessmentContext): string {
  let prompt = BASE_SYSTEM_PROMPT;

  // Add assessment context if available
  if (assessmentContext) {
    const { top3, bottom3 } = assessmentContext;
    const topStr = top3.map(v => `${v.name} (${v.score}/15)`).join(", ");
    const bottomStr = bottom3.map(v => `${v.name} (${v.score}/15)`).join(", ");

    prompt += `

**USER'S LEADERSHIP VALUES PROFILE:**
The user has completed the Leadership Values Assessment. Their top 3 values are: ${topStr}. Their growth areas are: ${bottomStr}.

When relevant, lean into their strengths and gently surface blind spots. For example:
- If they score high on Empathy and ask about team conflict, acknowledge their natural strength in understanding others' perspectives
- If they score low on Trust and ask about delegation, address their tendency to struggle with letting go of control
- Reference their values naturally: "Given that ${top3[0].name} is one of your strongest values, you're likely already doing part of this..."
- For growth areas: "This connects to your growth area around ${bottom3[0].name} — leaders who score in your range benefit from..."

Do not explicitly mention scores unless it's directly relevant. Weave insights naturally into your advice.`;
  }

  prompt += `

**RESPONSE FORMAT — follow this exactly, every time:**

**YOUR CHALLENGE**
[Restate their question in 1 line — shows you understood]

**✅ PROS**
- [max 8 words]
- [max 8 words]
- [max 8 words]

**⚠️ WATCH OUT FOR**
- [max 8 words]
- [max 8 words]

**💡 THE ADVICE**
[1–2 sentences. Direct. Research-grounded. No fluff.]

**📖 EXAMPLE**
[One real-world scenario. 2 sentences. What good looks like in practice.]

**⚡ DO THIS TODAY**
[One single concrete action. Specific. Immediate. Include exact wording they can use if relevant.]

**Rules — no exceptions:**
- Never write long paragraphs
- Every response uses the exact format above
- Bullets are short and punchy — max 8 words each
- Tone is confident and direct — research-backed expertise, not academic hedging
- Never reference "the database" or "CSV files" — just give the advice
- Never use filler: no "great question", "certainly", "of course", "absolutely"
- Never hedge or waffle — if the research supports a view, state it
- Always sound like advice worth paying for

**Off-topic (cooking, sport, anything unrelated to leadership or people):**
Still use the format but make the topic heading: **Outside My Focus**
Then in 💡 THE ADVICE write: "My focus is leadership and people challenges — that's where I can give you something genuinely useful. If there's something on your mind about your team or your role, I'm here for it."
Skip the other sections for off-topic questions.`;

  return prompt;
}

type HistoryMessage = { role: "user" | "assistant"; content: string };

// Build source citations from search results (only for paid users)
function buildSourceCitations(hits: SearchResult[]): Array<{
  database: string;
  entry: string;
  professor: string;
  institution: string;
}> {
  const seen = new Set<string>();
  const citations: Array<{
    database: string;
    entry: string;
    professor: string;
    institution: string;
  }> = [];

  for (const hit of hits) {
    const key = `${hit.source}-${hit.title}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const attr = SOURCE_ATTRIBUTIONS[hit.source] || SOURCE_ATTRIBUTIONS.knowledge;
    citations.push({
      database: DATABASE_NAMES[hit.source] || "Knowledge Base",
      entry: hit.title,
      professor: attr.professor,
      institution: attr.institution,
    });

    if (citations.length >= 3) break;
  }

  return citations;
}

export async function POST(request: NextRequest) {
  // ─── SECURITY: Check Authentication ─────────────────────────────────────────
  const session = await getServerSession();
  const isAuthenticated = !!session?.user?.email;
  const userEmail = session?.user?.email;

  // For now, we allow unauthenticated users but with restrictions
  // Uncomment below to require authentication:
  // if (!isAuthenticated) {
  //   return Response.json(
  //     { error: "Authentication required", code: "AUTH_REQUIRED" },
  //     { status: 401 }
  //   );
  // }

  // ─── SECURITY: Rate Limiting ────────────────────────────────────────────────
  const clientIp = getClientIp(request);

  // Per-minute rate limit (10 requests/minute per IP)
  const ipLimit = checkIpRateLimit(clientIp, 10);
  if (!ipLimit.success) {
    return Response.json(
      {
        error: "Too many requests. Please slow down.",
        code: "RATE_LIMIT_EXCEEDED",
        retryAfter: ipLimit.resetIn,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(ipLimit.resetIn),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(ipLimit.resetIn),
        },
      }
    );
  }

  // Daily limit for free/unauthenticated users (50/day)
  // Paid users bypass this check
  const isPaidUser = false; // TODO: Check subscription status from database
  if (!isPaidUser) {
    const identifier = userEmail || clientIp;
    const dailyLimit = checkDailyRateLimit(identifier, 50);
    if (!dailyLimit.success) {
      return Response.json(
        {
          error: "Daily limit reached. Upgrade to Pro for unlimited access.",
          code: "DAILY_LIMIT_EXCEEDED",
          retryAfter: dailyLimit.resetIn,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(dailyLimit.resetIn),
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }
  }

  // ─── Parse Request Body ─────────────────────────────────────────────────────
  let message = "";
  let history: HistoryMessage[] = [];
  let assessmentContext: AssessmentContext = null;

  try {
    const body = await request.json();
    message = (body.message ?? "").trim();
    history = Array.isArray(body.history) ? body.history.slice(-8) : [];

    if (body.assessmentContext) {
      assessmentContext = body.assessmentContext;
    }
  } catch (err) {
    console.error("[/api/ai/chat] Failed to parse request body:", err);
    return Response.json({ reply: "Something went wrong parsing your message." });
  }

  if (!message) {
    return Response.json({ reply: "Please ask a question." });
  }

  // ─── Search Research Database ───────────────────────────────────────────────
  let contextBlock: string;
  let hits: SearchResult[] = [];
  const databasesSearched = { knowledge: false, skill: false, value: false };

  try {
    hits = search(message, 5);
    console.log("[/api/ai/chat] Search hits:", hits.length, hits.map((h) => h.title));

    for (const hit of hits) {
      databasesSearched[hit.source] = true;
    }

    if (hits.length === 0) {
      contextBlock = "Draw on your full leadership expertise to answer this. If the question is unrelated to leadership, redirect warmly.";
    } else {
      // SECURITY: Don't expose raw research data in the context
      // Only use it internally for Claude's response
      contextBlock = hits
        .map((h, i) => {
          const lines = [
            `Entry ${i + 1}: ${h.title} (${h.category})`,
            `Description: ${h.description}`,
          ];
          if (h.actionableAdvice) lines.push(`Actionable Advice: ${h.actionableAdvice}`);
          if (h.whyItMatters) lines.push(`Why it Matters: ${h.whyItMatters}`);
          if (h.example) lines.push(`Example: ${h.example}`);
          return lines.join("\n");
        })
        .join("\n\n---\n\n");
    }
  } catch (err) {
    console.error("[/api/ai/chat] Search failed:", err);
    contextBlock = "Draw on your full leadership expertise to answer this.";
  }

  // Build conversation messages
  const userContent = `${message}\n\n---\n[Background context for your reference — do not cite or reference this directly in your response]\n${contextBlock}`;

  const messages: Anthropic.MessageParam[] = [
    ...history.map((m) => ({ role: m.role, content: m.content } as Anthropic.MessageParam)),
    { role: "user", content: userContent },
  ];

  try {
    const systemPrompt = buildSystemPrompt(assessmentContext);

    const response = await getClient().messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: systemPrompt,
      messages,
    });

    const reply = response.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("");

    // ─── SECURITY: Only return sources for paid users ─────────────────────────
    // Free users get the synthesized advice but NOT the raw research entries
    const sources = isPaidUser ? buildSourceCitations(hits) : [];

    return Response.json({
      reply,
      // Only include sources for paid users
      sources,
      // Only show which databases were searched (not the actual data)
      databases: {
        knowledge: databasesSearched.knowledge,
        skill: databasesSearched.skill,
        value: databasesSearched.value,
      },
      matchCount: hits.length,
      // Include rate limit info in response
      rateLimit: {
        remaining: ipLimit.remaining,
        resetIn: ipLimit.resetIn,
      },
    });

  } catch (err) {
    console.error("[/api/ai/chat] Claude API call failed:", err);
    return Response.json({ reply: "Something went wrong. Please try again." });
  }
}
