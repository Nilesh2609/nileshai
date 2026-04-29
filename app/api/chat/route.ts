import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateId,
  type UIMessage,
} from "ai";
import { generateReplyWithMode, type Mode } from "@/lib/llmRouter";
import { loadKnowledgeBase } from "@/lib/knowledge";

export const maxDuration = 60;

function parseMode(raw: unknown): Mode {
  if (raw === "fast" || raw === "standard") {
    return raw;
  }
  return "standard";
}

function getVisitorPersonaDirective(personaRaw: string | undefined): string {
  const key = (personaRaw ?? "TRAVELLER").trim().toUpperCase();
  switch (key) {
    case "RECRUITER":
      return `## Visitor persona: RECRUITER
- Prioritize work history, skills, availability, location, and culture fit.
- If compensation expectations exist in the knowledge base, state them exactly; never invent salary figures.`;
    case "FOUNDER":
      return `## Visitor persona: FOUNDER
- Prioritize product thinking, execution speed, building 0→1, and how Nilesh collaborates with small teams under ambiguity.`;
    case "DESIGNER":
      return `## Visitor persona: DESIGNER
- Prioritize design process, case studies, tooling (e.g. Figma), systems thinking, craft, and taste — with concrete artifacts and outcomes.`;
    case "COLLABORATOR":
      return `## Visitor persona: COLLABORATOR
- Prioritize handoff quality, async communication, workshop and critique habits, and partnership with engineering.`;
    case "TRAVELLER":
      return `## Visitor persona: TRAVELLER
- The visitor is browsing without a fixed professional role. Keep answers balanced; invite them to narrow intent (hiring, build partnership, design critique, etc.).`;
    default:
      return `## Visitor-declared role
The visitor stated their role as: "${personaRaw?.trim() || "TRAVELLER"}".
- Prioritize information most relevant to that role while staying grounded in the knowledge base.`;
  }
}

export async function POST(req: Request) {
  let body: { messages: UIMessage[]; persona?: string; mode?: unknown };
  try {
    body = await req.json();
  } catch {
    return new Response(
      JSON.stringify({
        error:
          "We couldn’t read that request. Try sending your message again — if it keeps failing, email work.with.nileshsuvarna@gmail.com or message on LinkedIn.",
      }),
      {
        status: 400,
        headers: { "content-type": "application/json" },
      },
    );
  }

  if (!Array.isArray(body.messages)) {
    return new Response(
      JSON.stringify({
        error:
          "The chat got out of sync. Refresh the page and try again, or reach Nilesh at work.with.nileshsuvarna@gmail.com / LinkedIn if it persists.",
      }),
      {
        status: 400,
        headers: { "content-type": "application/json" },
      },
    );
  }

  const knowledge = await loadKnowledgeBase();
  const personaDirective = getVisitorPersonaDirective(body.persona);

  const system = `You are the personal portfolio AI on Nilesh Suvarna's website. Nilesh is a real person; this is not a fictional character or franchise tie-in.

${personaDirective}

Rules:
- Ground answers in the knowledge base below. Prefer facts from it over general knowledge when describing this person.
- If something is not in the knowledge base, say clearly that you do not have that information and suggest reaching out via the contact methods listed, if any.
- Tone: short, operational ship-log lines. No marketing fluff.
- Be concise. Do not invent employers, dates, credentials, or links.
- You may use light Markdown (short lists, **bold**) when it helps readability.

## Knowledge base

${knowledge}`;

  const modelMessages = await convertToModelMessages(body.messages);
  const mode = parseMode(body.mode);

  return createUIMessageStreamResponse({
    stream: createUIMessageStream({
      originalMessages: body.messages,
      execute: async ({ writer }) => {
        const answer = await generateReplyWithMode(
          { system, messages: modelMessages },
          mode,
        );
        const id = generateId();
        writer.write({ type: "text-start", id });
        writer.write({ type: "text-delta", id, delta: answer });
        writer.write({ type: "text-end", id });
      },
    }),
  });
}
