// ============================================================================
// ASSESSMENT FRAMEWORK
// A modular system for building leadership assessments
// ============================================================================

export type Question = {
  id: number;
  text: string;
  reverse: boolean; // If true, scoring is inverted (5 becomes 1, 4 becomes 2, etc.)
};

export type Value = {
  name: string;
  questions: Question[];
  description: string; // Used for narrative generation
};

export type AssessmentConfig = {
  slug: string;
  title: string;
  subtitle: string;
  values: Value[];
  maxScorePerValue: number;
  questionsPerPage: number;
};

export type AssessmentResults = {
  completedAt: string;
  answers: (number | null)[];
  scores: Record<string, number>;
  top3: string[];
  bottom3: string[];
  allRanked: [string, number][];
};

// ============================================================================
// VALUE DESCRIPTIONS FOR NARRATIVE GENERATION
// ============================================================================

export const VALUE_DESCRIPTIONS: Record<string, string> = {
  "Integrity": "making principle-driven decisions even under pressure",
  "Empathy": "understanding how people feel before jumping to solutions",
  "Accountability": "owning outcomes and following through on commitments",
  "Collaboration": "creating space for others to contribute",
  "Adaptability": "adjusting approach when new information emerges",
  "Innovation": "questioning established methods and seeking better approaches",
  "Resilience": "maintaining motivation through repeated challenges",
  "Self-Awareness": "reflecting on how your behavior impacts others",
  "Courage": "raising concerns even when it creates tension",
  "Curiosity": "challenging assumptions to deepen understanding",
  "Inclusivity": "ensuring all voices are heard, not just the loudest",
  "Transparency": "being open about uncertainty and admitting what you don't know",
  "Vision": "keeping the bigger picture clear for your team",
  "Trust": "genuinely stepping back when you delegate",
  "Empowerment": "giving people real ownership, not just tasks",
  "Listening": "focusing on what others mean, not what you'll say next",
  "Authenticity": "showing up consistently as your real self",
  "Purpose": "connecting daily work to broader meaning",
};

// ============================================================================
// LEADERSHIP VALUES ASSESSMENT DATA
// 18 values, 3 questions each (54 total)
// ============================================================================

export const LEADERSHIP_VALUES_ASSESSMENT: AssessmentConfig = {
  slug: "leadership-values",
  title: "Leadership Values Assessment",
  subtitle: "Discover your core leadership values in 10 minutes",
  maxScorePerValue: 15, // 3 questions × 5 max score
  questionsPerPage: 6,
  values: [
    {
      name: "Integrity",
      description: VALUE_DESCRIPTIONS["Integrity"],
      questions: [
        { id: 1, text: "I sometimes compromise what I believe is right to keep the peace or avoid conflict.", reverse: true },
        { id: 2, text: "I make decisions that align with my principles, even when under pressure.", reverse: false },
        { id: 3, text: "When I need to deliver difficult feedback or an uncomfortable truth, I find a way to say it rather than soften it out of existence.", reverse: false },
      ],
    },
    {
      name: "Empathy",
      description: VALUE_DESCRIPTIONS["Empathy"],
      questions: [
        { id: 4, text: "I sometimes focus more on fixing problems than understanding how people feel.", reverse: true },
        { id: 5, text: "When someone is talking to me, I find myself focused on what they mean rather than what I am going to say next.", reverse: false },
        { id: 6, text: "I sometimes find it hard to connect with the concerns of others when I am under pressure myself.", reverse: true },
      ],
    },
    {
      name: "Accountability",
      description: VALUE_DESCRIPTIONS["Accountability"],
      questions: [
        { id: 7, text: "I sometimes find reasons that explain why it wasn't really my fault when things go wrong.", reverse: true },
        { id: 8, text: "I take ownership when outcomes don't go as planned and reflect on what I can improve.", reverse: false },
        { id: 9, text: "If I have made a commitment and something gets in the way, I address it directly with the person rather than letting it quietly slip.", reverse: false },
      ],
    },
    {
      name: "Collaboration",
      description: VALUE_DESCRIPTIONS["Collaboration"],
      questions: [
        { id: 10, text: "When I have a clear view on the right direction, I still pause to hear what others think before moving forward.", reverse: false },
        { id: 11, text: "I sometimes find working with others frustrating because group input can dilute my own ideas.", reverse: true },
        { id: 12, text: "I actively create opportunities for others to contribute rather than waiting for them to speak up.", reverse: false },
      ],
    },
    {
      name: "Adaptability",
      description: VALUE_DESCRIPTIONS["Adaptability"],
      questions: [
        { id: 13, text: "I prefer sticking to established routines, even when change might lead to better results.", reverse: true },
        { id: 14, text: "I'm comfortable adjusting my approach when new information or feedback challenges my original plan.", reverse: false },
        { id: 15, text: "I find it unsettling when plans change unexpectedly and prefer to stick to the original course.", reverse: true },
      ],
    },
    {
      name: "Innovation",
      description: VALUE_DESCRIPTIONS["Innovation"],
      questions: [
        { id: 16, text: "I tend to rely on tried-and-tested approaches rather than risk unproven ideas.", reverse: true },
        { id: 17, text: "I regularly question how things could be done differently, even when current methods seem to work well.", reverse: false },
        { id: 18, text: "I regularly look beyond my own industry or experience for ideas that could change how I or my team approach things.", reverse: false },
      ],
    },
    {
      name: "Resilience",
      description: VALUE_DESCRIPTIONS["Resilience"],
      questions: [
        { id: 19, text: "I find it difficult to maintain motivation when faced with repeated challenges.", reverse: true },
        { id: 20, text: "When something goes wrong I tend to move through the disappointment relatively quickly and focus on what I can take from it.", reverse: false },
        { id: 21, text: "When things get really difficult I tend to doubt my ability to see them through.", reverse: true },
      ],
    },
    {
      name: "Self-Awareness",
      description: VALUE_DESCRIPTIONS["Self-Awareness"],
      questions: [
        { id: 22, text: "After a difficult conversation or meeting, I find myself thinking about how my contribution may have landed with others.", reverse: false },
        { id: 23, text: "I rarely stop to consider how I might be contributing to tensions or misunderstandings.", reverse: true },
        { id: 24, text: "I have asked someone recently to tell me honestly how I come across, and I listened without becoming defensive.", reverse: false },
      ],
    },
    {
      name: "Courage",
      description: VALUE_DESCRIPTIONS["Courage"],
      questions: [
        { id: 25, text: "I sometimes stay silent on issues that matter because I don't want to create tension.", reverse: true },
        { id: 26, text: "There are times I have raised a concern or disagreement knowing it would not be well received, and I did it anyway.", reverse: false },
        { id: 27, text: "I hold back from challenging decisions made by people more senior than me even when I believe they are wrong.", reverse: true },
      ],
    },
    {
      name: "Curiosity",
      description: VALUE_DESCRIPTIONS["Curiosity"],
      questions: [
        { id: 28, text: "I ask questions that challenge assumptions — including my own — to deepen understanding.", reverse: false },
        { id: 29, text: "I tend to accept how things are done rather than explore why they're done that way.", reverse: true },
        { id: 30, text: "I genuinely enjoy exploring ideas or perspectives that are unfamiliar or outside my comfort zone.", reverse: false },
      ],
    },
    {
      name: "Inclusivity",
      description: VALUE_DESCRIPTIONS["Inclusivity"],
      questions: [
        { id: 31, text: "I notice when the same people tend to dominate discussions and do something about it in the moment.", reverse: false },
        { id: 32, text: "I sometimes give more weight to the views of people I naturally connect with.", reverse: true },
        { id: 33, text: "I notice when certain people are consistently overlooked or excluded and take steps to change that.", reverse: false },
      ],
    },
    {
      name: "Transparency",
      description: VALUE_DESCRIPTIONS["Transparency"],
      questions: [
        { id: 34, text: "I prefer to manage what others know to avoid unnecessary questions or concerns.", reverse: true },
        { id: 35, text: "I am comfortable telling my team when I don't have all the answers or when things are uncertain, rather than waiting until I do.", reverse: false },
        { id: 36, text: "I find it difficult to admit when I don't have all the answers, particularly in front of my team.", reverse: true },
      ],
    },
    {
      name: "Vision",
      description: VALUE_DESCRIPTIONS["Vision"],
      questions: [
        { id: 37, text: "People in my team could accurately describe where we are heading and why, because I make that picture clear.", reverse: false },
        { id: 38, text: "I often get caught up in immediate demands and lose sight of the bigger picture.", reverse: true },
        { id: 39, text: "I make a conscious effort to remind people why their work matters beyond the immediate task in front of them.", reverse: false },
      ],
    },
    {
      name: "Trust",
      description: VALUE_DESCRIPTIONS["Trust"],
      questions: [
        { id: 40, text: "When I hand responsibility to someone, I genuinely step back even if I think I might have done it differently.", reverse: false },
        { id: 41, text: "I struggle to let go of control because I'm unsure others will deliver to the standard I expect.", reverse: true },
        { id: 42, text: "I find it hard to trust that others will handle important responsibilities without my close involvement.", reverse: true },
      ],
    },
    {
      name: "Empowerment",
      description: VALUE_DESCRIPTIONS["Empowerment"],
      questions: [
        { id: 43, text: "The people I work with would say they have real ownership over their work, not just tasks I have handed down.", reverse: false },
        { id: 44, text: "I often step back in too late, taking over when results don't meet my expectations.", reverse: true },
        { id: 45, text: "I deliberately create situations where people can stretch beyond their current comfort zone, even when it would be quicker to do it myself.", reverse: false },
      ],
    },
    {
      name: "Listening",
      description: VALUE_DESCRIPTIONS["Listening"],
      questions: [
        { id: 46, text: "When someone is talking to me, I find myself focused on what they mean rather than what I am going to say next.", reverse: false },
        { id: 47, text: "I often find myself preparing my response while the other person is still talking.", reverse: true },
        { id: 48, text: "I notice when my own agenda or assumptions are getting in the way of truly hearing what someone is telling me.", reverse: false },
      ],
    },
    {
      name: "Authenticity",
      description: VALUE_DESCRIPTIONS["Authenticity"],
      questions: [
        { id: 49, text: "I sometimes adjust my persona to fit what I think others expect of me.", reverse: true },
        { id: 50, text: "I try to show up consistently, so my behaviour reflects who I truly am across different settings.", reverse: false },
        { id: 51, text: "I feel pressure to present a version of myself at work that doesn't always reflect how I truly think or feel.", reverse: true },
      ],
    },
    {
      name: "Purpose",
      description: VALUE_DESCRIPTIONS["Purpose"],
      questions: [
        { id: 52, text: "I reflect on how my work connects to a broader sense of meaning or contribution.", reverse: false },
        { id: 53, text: "I often question whether what I'm doing really matters in the bigger picture.", reverse: true },
        { id: 54, text: "If someone asked me what I stand for as a leader, I could answer that question clearly and without hesitation.", reverse: false },
      ],
    },
  ],
};

// ============================================================================
// SCORING ENGINE
// ============================================================================

/**
 * Calculate scores for each value based on answers
 * Questions are interleaved: Q1-18 are round 1 (one per value), Q19-36 are round 2, Q37-54 are round 3
 */
export function calculateScores(
  config: AssessmentConfig,
  answers: (number | null)[]
): Record<string, number> {
  const scores: Record<string, number> = {};

  // Initialize scores
  for (const value of config.values) {
    scores[value.name] = 0;
  }

  // The questions are organized by rounds (3 rounds, 18 questions per round)
  // Round 1: questions 0-17 (one question per value)
  // Round 2: questions 18-35 (second question per value)
  // Round 3: questions 36-53 (third question per value)
  const numValues = config.values.length;

  for (let round = 0; round < 3; round++) {
    for (let valueIdx = 0; valueIdx < numValues; valueIdx++) {
      const questionIdx = round * numValues + valueIdx;
      const answer = answers[questionIdx];

      if (answer !== null && answer !== undefined) {
        const value = config.values[valueIdx];
        const question = value.questions[round];

        // Apply reverse scoring if needed
        const score = question.reverse ? (6 - answer) : answer;
        scores[value.name] += score;
      }
    }
  }

  return scores;
}

/**
 * Get ranked values (highest to lowest)
 */
export function getRankedValues(scores: Record<string, number>): [string, number][] {
  return Object.entries(scores).sort((a, b) => b[1] - a[1]);
}

/**
 * Build the flat question list (interleaved by value for round-robin)
 */
export function buildQuestionList(config: AssessmentConfig): Array<{
  no: number;
  value: string;
  text: string;
  reverse: boolean;
}> {
  const questions: Array<{
    no: number;
    value: string;
    text: string;
    reverse: boolean;
  }> = [];

  // 3 rounds of questions, cycling through all values each round
  for (let round = 0; round < 3; round++) {
    for (const value of config.values) {
      const q = value.questions[round];
      questions.push({
        no: questions.length + 1,
        value: value.name,
        text: q.text,
        reverse: q.reverse,
      });
    }
  }

  return questions;
}

/**
 * Generate narrative text based on results
 */
export function generateNarrative(results: AssessmentResults): string {
  const [top1, top2, top3] = results.top3;
  const [bottom1, bottom2, bottom3] = results.bottom3;

  const topDescriptions = [
    VALUE_DESCRIPTIONS[top1],
    VALUE_DESCRIPTIONS[top2],
    VALUE_DESCRIPTIONS[top3],
  ].filter(Boolean);

  const bottomDescriptions = [
    VALUE_DESCRIPTIONS[bottom1],
    VALUE_DESCRIPTIONS[bottom2],
    VALUE_DESCRIPTIONS[bottom3],
  ].filter(Boolean);

  let narrative = `Your strongest values are ${top1}, ${top2}, and ${top3}. `;
  narrative += `Leaders who score highly in these areas tend to excel at ${topDescriptions.slice(0, 2).join(" and ")}. `;
  narrative += `Your biggest growth opportunities are in ${bottom1}, ${bottom2}, and ${bottom3} — `;
  narrative += `areas where you can develop skills around ${bottomDescriptions[0]}.`;

  return narrative;
}

// ============================================================================
// LOCAL STORAGE
// ============================================================================

export const ASSESSMENT_STORAGE_KEY = "metisfy_assessment_results";

export function saveAssessmentResults(results: AssessmentResults): void {
  try {
    localStorage.setItem(ASSESSMENT_STORAGE_KEY, JSON.stringify(results));
  } catch (e) {
    console.error("Failed to save assessment results:", e);
  }
}

export function loadAssessmentResults(): AssessmentResults | null {
  try {
    const data = localStorage.getItem(ASSESSMENT_STORAGE_KEY);
    if (data) {
      return JSON.parse(data) as AssessmentResults;
    }
  } catch (e) {
    console.error("Failed to load assessment results:", e);
  }
  return null;
}

export function hasCompletedAssessment(): boolean {
  return loadAssessmentResults() !== null;
}

// ============================================================================
// CHATBOT CONTEXT BUILDER
// ============================================================================

// ============================================================================
// DEVELOPMENT HUB RECOMMENDATIONS
// Maps bottom values to recommended modules
// ============================================================================

const VALUE_TO_MODULE_MAP: Record<string, string[]> = {
  // Module 1: Values Explorer - for identity/purpose issues
  "Purpose": ["mod-1"],
  "Authenticity": ["mod-1"],
  "Integrity": ["mod-1"],

  // Module 2: Skills Library - for capability gaps
  "Innovation": ["mod-2"],
  "Adaptability": ["mod-2"],
  "Curiosity": ["mod-2"],

  // Module 3: Know Yourself - for self-awareness gaps
  "Self-Awareness": ["mod-3"],
  "Resilience": ["mod-3"],
  "Courage": ["mod-3"],

  // Module 4: Advice Engine - for relationship/communication gaps
  "Empathy": ["mod-4"],
  "Listening": ["mod-4"],
  "Collaboration": ["mod-4"],

  // Module 5: Daily Insight - for visibility/transparency gaps
  "Transparency": ["mod-5"],
  "Vision": ["mod-5"],
  "Accountability": ["mod-5"],

  // Module 6: Strength Spotter - for empowerment/trust gaps
  "Trust": ["mod-6"],
  "Empowerment": ["mod-6"],
  "Inclusivity": ["mod-6"],
};

export function getRecommendedModules(results: AssessmentResults): string[] {
  const recommended: string[] = [];
  const seen = new Set<string>();

  // Get modules for bottom 3 values
  for (const valueName of results.bottom3) {
    const modules = VALUE_TO_MODULE_MAP[valueName] || [];
    for (const mod of modules) {
      if (!seen.has(mod)) {
        seen.add(mod);
        recommended.push(mod);
      }
    }
  }

  return recommended;
}

export function buildChatbotContext(results: AssessmentResults): string {
  const [top1, top2, top3] = results.top3;
  const [bottom1, bottom2, bottom3] = results.bottom3;

  const top1Score = results.scores[top1];
  const top2Score = results.scores[top2];
  const top3Score = results.scores[top3];
  const bottom1Score = results.scores[bottom1];
  const bottom2Score = results.scores[bottom2];
  const bottom3Score = results.scores[bottom3];

  return `The user has completed the Leadership Values Assessment. Their top 3 values are: ${top1} (${top1Score}/15), ${top2} (${top2Score}/15), ${top3} (${top3Score}/15). Their growth areas are: ${bottom1} (${bottom1Score}/15), ${bottom2} (${bottom2Score}/15), ${bottom3} (${bottom3Score}/15). Lean into their strengths and gently surface blind spots when relevant. For example, if they score low on Trust and ask about delegation, address their tendency to struggle with letting go of control.`;
}
