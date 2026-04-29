import { google } from "@ai-sdk/google";
import { generateText, type ModelMessage } from "ai";

const GEMINI_SYSTEM =
  "You are NILESH.AI's fast mode. Match the tone and constraints of the main assistant.";

export async function callGeminiWithMessages(
  system: string,
  messages: ModelMessage[],
): Promise<string> {
  const { text } = await generateText({
    model: google("gemini-2.5-flash"),
    system,
    messages,
    temperature: 0.4,
  });

  return text ?? "";
}

export async function callGemini(prompt: string): Promise<string> {
  return callGeminiWithMessages(GEMINI_SYSTEM, [
    { role: "user", content: prompt },
  ]);
}
