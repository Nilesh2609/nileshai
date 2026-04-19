import { readFile } from "node:fs/promises";
import path from "node:path";

let cached: string | null = null;

export async function loadKnowledgeBase(): Promise<string> {
  if (process.env.NODE_ENV === "production" && cached !== null) {
    return cached;
  }
  const filePath = path.join(process.cwd(), "content", "profile.md");
  const text = await readFile(filePath, "utf8");
  if (process.env.NODE_ENV === "production") {
    cached = text;
  }
  return text;
}
