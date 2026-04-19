"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import {
  PButton,
  PHeading,
  PInputText,
  PSpinner,
  PText,
} from "@porsche-design-system/components-react/ssr";
import { useCallback, useMemo, useState } from "react";

const STARTER_PROMPTS = [
  "What do you work on?",
  "Summarize your background in a few bullets.",
  "How can I get in touch?",
];

function getMessageText(message: UIMessage): string {
  return message.parts
    .filter(
      (part): part is { type: "text"; text: string } => part.type === "text",
    )
    .map((part) => part.text)
    .join("");
}

export default function AiChatPage() {
  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    [],
  );

  const { messages, sendMessage, status, error, stop } = useChat({
    transport,
  });

  const [draft, setDraft] = useState("");

  const busy = status === "submitted" || status === "streaming";

  const onInput = useCallback((event: CustomEvent) => {
    const target = event.target as unknown as { value?: string };
    if (typeof target?.value === "string") {
      setDraft(target.value);
    }
  }, []);

  const submit = useCallback(async () => {
    const text = draft.trim();
    if (!text || busy) {
      return;
    }
    setDraft("");
    await sendMessage({ text });
  }, [busy, draft, sendMessage]);

  const onSubmitForm = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      await submit();
    },
    [submit],
  );

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <header className="border-contrast-low border-b border-solid px-fluid-md py-fluid-sm">
        <PHeading tag="h1" size="large">
          Hi — ask me anything
        </PHeading>
        <PText size="small" className="mt-static-xs">
          Answers are based on the profile in this site’s knowledge file.
        </PText>
      </header>

      <div
        aria-live="polite"
        aria-relevant="additions text"
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
      >
        <div className="flex min-h-0 flex-1 flex-col gap-fluid-md overflow-y-auto px-fluid-md py-fluid-md">
          {messages.length === 0 ? (
            <div className="grid gap-fluid-sm">
              <PText size="small" color="contrast-medium">
                Try one of these:
              </PText>
              <div className="flex flex-wrap gap-static-sm">
                {STARTER_PROMPTS.map((label) => (
                  <PButton
                    key={label}
                    type="button"
                    variant="secondary"
                    compact={true}
                    disabled={busy}
                    onClick={() => {
                      void sendMessage({ text: label });
                    }}
                  >
                    {label}
                  </PButton>
                ))}
              </div>
            </div>
          ) : null}

          <ul className="m-0 flex list-none flex-col gap-fluid-md p-0">
            {messages.map((m) => (
              <li
                key={m.id}
                className={
                  m.role === "user"
                    ? "self-end rounded-lg bg-frosted px-fluid-sm py-static-sm"
                    : "self-start rounded-lg border-contrast-low border border-solid bg-canvas px-fluid-sm py-static-sm"
                }
              >
                <PText size="x-small" color="contrast-medium">
                  {m.role === "user" ? "You" : "Assistant"}
                </PText>
                <PText size="medium" className="mt-static-xs whitespace-pre-wrap">
                  {getMessageText(m)}
                </PText>
              </li>
            ))}
          </ul>

          {error ? (
            <PText color="notification-error" size="small">
              {error.message}
            </PText>
          ) : null}
        </div>

        <form
          className="border-contrast-low border-t border-solid px-fluid-md py-fluid-sm"
          onSubmit={onSubmitForm}
        >
          <div className="flex flex-col gap-static-sm md:flex-row md:items-end">
            <div className="min-w-0 flex-1">
              <PInputText
                name="message"
                label="Message"
                placeholder="Type your question…"
                value={draft}
                onInput={onInput}
                disabled={busy}
              />
            </div>
            <div className="flex shrink-0 gap-static-sm">
              {busy ? (
                <PButton
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    stop();
                  }}
                >
                  Stop
                </PButton>
              ) : null}
              <PButton
                type="submit"
                variant="primary"
                disabled={busy || draft.trim().length === 0}
                loading={busy}
              >
                Send
              </PButton>
            </div>
          </div>
          {busy ? (
            <div className="mt-static-sm flex items-center gap-static-xs">
              <PSpinner size="small" />
              <PText size="x-small" color="contrast-medium">
                Thinking…
              </PText>
            </div>
          ) : null}
        </form>
      </div>
    </div>
  );
}
