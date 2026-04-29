// lib/llmRouter.ts
import type { ModelMessage } from "ai";
import { callGemini, callGeminiWithMessages } from "./gemini";
import { callGroq, callGroqWithMessages } from "./groq";

function isRateLimitError(err: unknown): boolean {
  if (typeof err !== "object" || err === null) {
    return false;
  }
  const rec = err as Record<string, unknown>;
  const response =
    typeof rec.response === "object" && rec.response !== null
      ? (rec.response as Record<string, unknown>)
      : undefined;
  const code =
    rec.status ??
    rec.code ??
    ("statusCode" in rec ? rec.statusCode : undefined) ??
    response?.status;
  const codeStr =
    typeof code === "string" ? code : code != null ? String(code) : "";
  return (
    code === 429 ||
    codeStr === "RESOURCE_EXHAUSTED"
  );
}

export type GenerateReplyInput =
  | string
  | { system: string; messages: ModelMessage[] };

export async function generateReply(input: GenerateReplyInput): Promise<string> {
  if (typeof input === "string") {
    try {
      return await callGemini(input);
    } catch (err) {
      if (isRateLimitError(err)) {
        return await callGroq(input);
      }
      throw err;
    }
  }

  try {
    return await callGeminiWithMessages(input.system, input.messages);
  } catch (err) {
    if (isRateLimitError(err)) {
      return await callGroqWithMessages(input.system, input.messages);
    }
    throw err;
  }
}

/** `standard` — Gemini with Groq fallback on rate limit. `fast` — Groq only. */
export type Mode = "standard" | "fast";

export async function generateReplyWithMode(
  prompt: string,
  mode: Mode,
): Promise<string>;
export async function generateReplyWithMode(
  input: { system: string; messages: ModelMessage[] },
  mode: Mode,
): Promise<string>;
export async function generateReplyWithMode(
  input: GenerateReplyInput,
  mode: Mode,
): Promise<string> {
  if (mode === "fast") {
    if (typeof input === "string") {
      return callGroq(input);
    }
    return callGroqWithMessages(input.system, input.messages);
  }
  return generateReply(input);
}
