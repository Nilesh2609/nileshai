import type { UIMessage } from "ai";

const STORAGE_KEY = "nilesh.ai.chatUiSession.v1";

export type PersistedChatUiState = {
  messages: UIMessage[];
  visitorPersona: string | null;
  draft: string;
};

function parseStored(raw: string): PersistedChatUiState | null {
  try {
    const p = JSON.parse(raw) as unknown;
    if (!p || typeof p !== "object") {
      return null;
    }
    const obj = p as Record<string, unknown>;
    const messages = obj.messages;
    if (!Array.isArray(messages)) {
      return null;
    }
    const draft = typeof obj.draft === "string" ? obj.draft : "";
    let visitorPersona: string | null = null;
    if (obj.visitorPersona === null || obj.visitorPersona === undefined) {
      visitorPersona = null;
    } else if (typeof obj.visitorPersona === "string") {
      visitorPersona = obj.visitorPersona;
    }
    return { messages: messages as UIMessage[], visitorPersona, draft };
  } catch {
    return null;
  }
}

/** Last saved CHAT_AI UI state for this browser tab (`sessionStorage` — survives SPA route changes). */
export function loadPersistedChatUi(): PersistedChatUiState | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    return parseStored(raw);
  } catch {
    return null;
  }
}

export function savePersistedChatUi(state: PersistedChatUiState): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* quota / privacy mode */
  }
}
