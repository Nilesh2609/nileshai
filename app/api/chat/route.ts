import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { loadKnowledgeBase } from "@/lib/knowledge";

export const maxDuration = 60;

export async function POST(req: Request) {
  let body: { messages: UIMessage[] };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  if (!Array.isArray(body.messages)) {
    return new Response(JSON.stringify({ error: "Expected messages array" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const knowledge = await loadKnowledgeBase();

  const system = `You are the personal AI assistant on a portfolio website.

Rules:
- Ground answers in the knowledge base below. Prefer facts from it over general knowledge when describing this person.
- If something is not in the knowledge base, say clearly that you do not have that information and suggest reaching out via the contact methods listed, if any.
- Be concise, warm, and professional. Do not invent employers, dates, credentials, or links.
- You may use light Markdown (short lists, **bold**) when it helps readability.

## Knowledge base

${knowledge}`;

  const result = streamText({
    model: google("gemini-2.5-flash"),
    system,
    messages: await convertToModelMessages(body.messages),
  });

  return result.toUIMessageStreamResponse();
}
