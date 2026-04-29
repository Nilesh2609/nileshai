/** Contact targets shown when the chat assistant fails — keep in sync with profile / about page. */
export const CHAT_ERROR_CONTACT = {
  emailHref: "mailto:work.with.nileshsuvarna@gmail.com",
  emailLabel: "Email Nilesh",
  linkedinHref: "https://www.linkedin.com/in/nilesh-suvarna/",
  linkedinLabel: "LinkedIn",
  calendlyHref: "https://calendly.com/nileshsuvarna4/design-discovery-call",
  calendlyLabel: "Book a call",
} as const;

function errorText(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "string") {
    return error;
  }
  if (error && typeof error === "object" && "message" in error) {
    const m = (error as { message: unknown }).message;
    if (typeof m === "string") {
      return m;
    }
  }
  return "";
}

/**
 * Turns provider / transport errors into short, human copy. Never leaks raw stack traces;
 * always pair UI with {@link CHAT_ERROR_CONTACT} links.
 */
export function getHumanizedChatErrorSummary(error: unknown): string {
  const message = errorText(error);
  const lower = message.toLowerCase();

  if (!message.trim()) {
    return "Something went wrong and the assistant couldn’t respond. That’s frustrating — it’s almost always a temporary glitch on the service side.";
  }

  if (
    lower.includes("quota") ||
    lower.includes("rate limit") ||
    lower.includes("resource_exhausted") ||
    lower.includes("too many requests") ||
    lower.includes("generate_content_free_tier") ||
    /\b429\b/.test(lower)
  ) {
    return "The assistant hit a usage limit for the moment (think of it as a crowded line at the API). Nothing wrong on your end — try again in a little while.";
  }

  if (
    lower.includes("invalid json body") ||
    lower.includes("expected messages array") ||
    lower.includes("invalid json")
  ) {
    return "Your message didn’t go through cleanly. Give it another try — if it keeps happening, I’d really like to know so I can track it down.";
  }

  if (
    lower.includes("failed to fetch") ||
    lower.includes("networkerror") ||
    lower.includes("network request failed") ||
    lower.includes("load failed") ||
    lower.includes("net::err")
  ) {
    return "We couldn’t reach the server from your browser. Check your connection, then try again — offline and strict networks are the usual culprits.";
  }

  if (
    lower.includes("abort") ||
    lower.includes("aborted") ||
    lower.includes("timeout") ||
    lower.includes("504") ||
    lower.includes("timed out")
  ) {
    return "That request took too long and gave up. Try a shorter question, or reach out below and we’ll talk directly.";
  }

  if (
    lower.includes("401") ||
    lower.includes("403") ||
    lower.includes("unauthorized") ||
    lower.includes("permission denied")
  ) {
    return "The assistant service refused the request for auth reasons — that’s a setup issue on my side, not yours.";
  }

  if (
    lower.includes("500") ||
    lower.includes("internal server error") ||
    lower.includes("502") ||
    lower.includes("503")
  ) {
    return "Something broke on the server while answering. I’m the one who needs to fix that — please try again later, or use the links below.";
  }

  return "The assistant couldn’t finish that reply. It’s usually temporary — try once more, or say hello using the links below and I’ll help you there.";
}

export function getHumanizedChatErrorContactCue(): string {
  return "You can still reach me here:";
}
