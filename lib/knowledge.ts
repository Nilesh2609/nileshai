import { readFile } from "node:fs/promises";
import path from "node:path";

/** Order matters for the model: broad identity → behavior → domain detail. */
const KNOWLEDGE_FILES = [
  "profile.md",
  "context.md",
  "personality.md",
  "goals.md",
  "skills.md",
  "experience.md",
  "education.md",
  "projects.md",
  "case-studies.md",
  "process.md",
  "testimonials.md",
] as const;

let cached: string | null = null;

function sectionTitle(filename: string): string {
  return filename.replace(/\.md$/i, "").replace(/-/g, " ");
}

export async function loadKnowledgeBase(): Promise<string> {
  if (process.env.NODE_ENV === "production" && cached !== null) {
    return cached;
  }

  const dir = path.join(process.cwd(), "content");
  const chunks: string[] = [];

  for (const name of KNOWLEDGE_FILES) {
    try {
      const text = (await readFile(path.join(dir, name), "utf8")).trim();
      if (text.length > 0) {
        chunks.push(`## ${sectionTitle(name)}\n\n${text}`);
      }
    } catch {
      /* optional files or rename — skip */
    }
  }

  const combined =
    chunks.length > 0
      ? chunks.join("\n\n---\n\n")
      : "";

  if (process.env.NODE_ENV === "production") {
    cached = combined;
  }
  return combined;
}
