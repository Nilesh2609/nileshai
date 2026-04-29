// lib/groq.ts
import { createGroq } from "@ai-sdk/groq";
import { generateText, type ModelMessage } from "ai";

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY ?? "",
});

const MODEL = "llama-3.3-70b-versatile" as const;

const FALLBACK_SYSTEM =
  "You are NILESH.AI's fast mode. Match the tone and constraints of the main assistant.";

export async function callGroqWithMessages(
  system: string,
  messages: ModelMessage[],
): Promise<string> {
  const { text } = await generateText({
    model: groq(MODEL),
    system,
    messages,
    temperature: 0.4,
  });

  return text ?? "";
}

export async function callGroq(prompt: string): Promise<string> {
  return callGroqWithMessages(FALLBACK_SYSTEM, [
    { role: "user", content: prompt },
  ]);
}
