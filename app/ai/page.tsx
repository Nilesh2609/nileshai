"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useCallback, useMemo, useState, useEffect, useRef } from "react";
import { SevastolinkShell } from "../components/SevastolinkShell";

const STARTER_COMMANDS = [
  {
    command: "PROFILE --SUMMARY",
    prompt: "What do you work on?",
  },
  {
    command: "PROFILE --WORK",
    prompt: "Summarize your background in a few bullets.",
  },
  {
    command: "PROFILE --CASE-STUDIES",
    prompt: "Share key case studies and outcomes.",
  },
  {
    command: "PROFILE --CONTACT",
    prompt: "How can I get in touch?",
  },
];

function getMessageText(message: UIMessage): string {
  return message.parts
    .filter(
      (part): part is { type: "text"; text: string } => part.type === "text",
    )
    .map((part) => part.text)
    .join("");
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function TypewriterMessage({ content }: { content: string }) {
  const [displayedLength, setDisplayedLength] = useState(0);

  useEffect(() => {
    if (displayedLength < content.length) {
      const timeout = setTimeout(() => {
        setDisplayedLength((l) => l + 1);
      }, 18);
      return () => clearTimeout(timeout);
    }
  }, [displayedLength, content]);

  const textToShow = content.slice(0, displayedLength);
  const isTyping = displayedLength < content.length;

  return (
    <>
      {textToShow}
      {isTyping && <span className="seva-cursor"></span>}
    </>
  );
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
  const [time, setTime] = useState(formatTime(new Date()));
  const [isTyping, setIsTyping] = useState(false);
  const typingTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(formatTime(new Date())), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  const busy = status === "submitted" || status === "streaming";

  const onInput = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
    setIsTyping(true);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 1500);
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

  const cursorClass = busy ? "cursor-processing" : isTyping ? "cursor-typing" : "cursor-idle";

  return (
    <SevastolinkShell
      title="MODULE: CHAT_AI_V2.4 | OPERATOR: CREW | ENCRYPTION: AES-256"
      ariaLive="polite"
      ariaRelevant="additions text"
    >
              <div className="seva-chat-scroll">
                {messages.length === 0 ? (
                  <div className="seva-cli-intro">
                    <div className="seva-cli-system-line">
                      [SYS] NILESH.AI ONLINE — Connection established.
                    </div>
                    <div className="seva-cli-system-line">
                      [INFO] You are now accessing Nilesh Suvarna's personal portfolio interface.
                    </div>
                    <div className="seva-cli-system-line">
                      [INFO] Query projects, experience, skills, or contact to begin.
                    </div>
                    <div className="seva-cli-system-line">
                      [SYS] TERMINAL IDLE. Enter a query to inspect Nilesh's portfolio data.
                    </div>
                    <div className="seva-cli-system-line">
                      [ACTIVE] AVAILABLE MACROS:
                    </div>
                    <div className="seva-cli-command-grid">
                      {STARTER_COMMANDS.map(({ command, prompt }) => (
                        <button
                          key={command}
                          type="button"
                          className="seva-cli-command-button"
                          disabled={busy}
                          onClick={() => {
                            void sendMessage({ text: prompt });
                          }}
                        >
                          <span className="seva-cli-command-prefix">$</span>
                          {command}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                <ul className="seva-cli-transcript">
                  {messages.map((m) => {
                    const msgTime = time;
                    
                    return (
                      <li
                        key={m.id}
                        className={`seva-cli-entry ${m.role === "user" ? "user" : "assistant"}`}
                      >
                        {m.role === "user" ? (
                          <div className="seva-cli-command-line">
                            <span className="seva-cli-prompt">
                              CREW@NILESH.AI:~$
                            </span>
                            <span className="seva-cli-command">
                              {getMessageText(m)}
                            </span>
                          </div>
                        ) : (
                          <>
                            <div className="seva-cli-output-meta">
                              [{msgTime}] NILESH_AI OUTPUT_STREAM
                            </div>
                            <pre className="seva-cli-output"><TypewriterMessage content={getMessageText(m)} /></pre>
                          </>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {busy ? (
                  <div className="seva-cli-status-line">
                    <span>[SYS]</span>
                    <span>PROCESSING QUERY</span>
                    <div className="seva-typing-dots">
                      <div className="seva-dot" />
                      <div className="seva-dot" />
                      <div className="seva-dot" />
                    </div>
                  </div>
                ) : null}

                {error ? (
                  <div className="seva-cli-error">[ERR] {error.message}</div>
                ) : null}

                <form className="seva-input-container" onSubmit={onSubmitForm}>
                  <span className="seva-input-prefix">CREW@NILESH.AI:~$</span>
                  <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
                    <div className="seva-input-display" style={{ pointerEvents: 'none', position: 'absolute', left: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', whiteSpace: 'pre', overflow: 'hidden' }}>
                      {draft}<span className={cursorClass}></span>
                    </div>
                    <input
                      id="chat-input"
                      name="message"
                      className="seva-input"
                      style={{ color: 'transparent', caretColor: 'transparent', background: 'transparent', width: '100%', height: '100%', zIndex: 1 }}
                      value={draft}
                      onChange={onInput}
                      disabled={busy}
                      autoComplete="off"
                      spellCheck={false}
                    />
                  </div>
                  {busy ? (
                    <button
                      type="button"
                      className="seva-inline-abort"
                      onClick={() => stop()}
                    >
                      [ABORT]
                    </button>
                  ) : null}
                </form>
              </div>
    </SevastolinkShell>
  );
}