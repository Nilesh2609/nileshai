"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import {
  useCallback,
  useMemo,
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { SevastolinkShell } from "../components/SevastolinkShell";

function subscribeReducedMotion(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/** Sequential boot typing only on small viewports; desktop shows all lines at once. */
const MOBILE_BOOT_MQ = "(max-width: 767px)";

function subscribeMobileBoot(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  const mq = window.matchMedia(MOBILE_BOOT_MQ);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getMobileBootSnapshot() {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia(MOBILE_BOOT_MQ).matches;
}

function getMobileBootServerSnapshot() {
  return false;
}

const PERSONA_CHIPS = [
  { id: "RECRUITER", label: "RECRUITER" },
  { id: "FOUNDER", label: "FOUNDER" },
  { id: "DESIGNER", label: "DESIGNER" },
  { id: "COLLABORATOR", label: "COLLABORATOR" },
  { id: "TRAVELLER", label: "TRAVELLER" },
] as const;

/** Boot lines through clearance prompt only; terminal-ready + macros come after profile select. */
const BOOT_LINES_BEFORE_CLEARANCE = [
  "[SYS] NILESH.AI ONLINE — Connection established.",
  "[INFO] You are now accessing Nilesh Suvarna's personal portfolio interface.",
  "[INFO] Query projects, experience, skills, or contact to begin.",
  "[INFO] Query projects, experience, skills, or contact to begin.",
  "[SYS] SELECT CLEARANCE PROFILE:",
] as const;

function bootCharMs(line: string): number {
  return line.length < 30 ? 40 : 30;
}

/** Pause after each boot line finishes (typing complete) before the next line. */
const BOOT_LINE_PAUSE_MS = 1000;

function getPostClearanceLines(persona: string): string[] {
  return [
    `AUTH CLEARANCE GRANTED → ${persona}. SESSION PERSONALIZED.`,
    "[SYS] TERMINAL READY. ENTER QUERY OR SELECT MACRO.",
  ];
}

const CLI_PROMPT = "CREW@NILESH.AI:~$";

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
  const [visitorPersona, setVisitorPersona] = useState<string | null>(null);
  const visitorPersonaRef = useRef<string | null>(null);
  visitorPersonaRef.current = visitorPersona;

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        fetch: async (input, init) => {
          const nextInit: RequestInit = init ? { ...init } : {};
          if (typeof nextInit.body === "string") {
            try {
              const parsed: Record<string, unknown> = JSON.parse(nextInit.body);
              nextInit.body = JSON.stringify({
                ...parsed,
                persona: visitorPersonaRef.current ?? undefined,
              });
            } catch {
              /* keep original body */
            }
          }
          return fetch(input, nextInit);
        },
      }),
    [],
  );

  const { messages, sendMessage, status, error, stop } = useChat({
    transport,
  });

  const busy = status === "submitted" || status === "streaming";

  const [draft, setDraft] = useState("");
  /** Desktop: lines stay visible as the boot sequence advances. */
  const [bootCompletedLines, setBootCompletedLines] = useState<string[]>([]);
  const [bootActiveLine, setBootActiveLine] = useState("");
  /** Mobile: single line at a time (previous behavior). */
  const [bootLineText, setBootLineText] = useState("");
  const [phase1BootDone, setPhase1BootDone] = useState(false);
  /** After clearance: same typewriter boot as phase 1 (desktop cumulative / mobile stepping). */
  const [phase2CompletedLines, setPhase2CompletedLines] = useState<string[]>([]);
  const [phase2ActiveLine, setPhase2ActiveLine] = useState("");
  const [phase2MobileLineText, setPhase2MobileLineText] = useState("");
  const [phase2BootDone, setPhase2BootDone] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const isMobileBoot = useSyncExternalStore(
    subscribeMobileBoot,
    getMobileBootSnapshot,
    getMobileBootServerSnapshot,
  );
  /** Match server first paint; real clock only after mount (avoids hydration mismatch). */
  const [time, setTime] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const chatScrollContentRef = useRef<HTMLDivElement>(null);

  /**
   * While the model is responding, keep the tail in view. Otherwise only scroll if the user
   * is already near the bottom (so typewriter/stream growth does not require manual scrolling).
   */
  const applyScrollIfStuckToBottom = useCallback(() => {
    const el = chatScrollRef.current;
    if (!el) {
      return;
    }
    if (busy && messages.length > 0) {
      el.scrollTop = el.scrollHeight;
      return;
    }
    const thresholdPx = 140;
    const dist = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (dist <= thresholdPx) {
      el.scrollTop = el.scrollHeight;
    }
  }, [busy, messages.length]);

  useEffect(() => {
    const tick = () => setTime(formatTime(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  const clearanceOk = Boolean(visitorPersona);

  useLayoutEffect(() => {
    applyScrollIfStuckToBottom();
  }, [
    applyScrollIfStuckToBottom,
    messages,
    status,
    clearanceOk,
    visitorPersona,
    phase1BootDone,
    bootCompletedLines,
    bootActiveLine,
    bootLineText,
    phase2CompletedLines,
    phase2ActiveLine,
    phase2MobileLineText,
    phase2BootDone,
    busy,
    error,
    draft,
  ]);

  useEffect(() => {
    const scrollEl = chatScrollRef.current;
    const inner = chatScrollContentRef.current;
    if (!scrollEl || !inner) {
      return;
    }

    const ro = new ResizeObserver(() => {
      requestAnimationFrame(() => {
        applyScrollIfStuckToBottom();
      });
    });
    ro.observe(inner);
    return () => ro.disconnect();
  }, [applyScrollIfStuckToBottom]);

  useEffect(() => {
    if (!clearanceOk) {
      setPhase2CompletedLines([]);
      setPhase2ActiveLine("");
      setPhase2MobileLineText("");
      setPhase2BootDone(false);
    }
  }, [clearanceOk]);

  useEffect(() => {
    if (!clearanceOk || visitorPersona == null || messages.length > 0) {
      return;
    }

    const lines = getPostClearanceLines(visitorPersona);

    if (prefersReducedMotion) {
      setPhase2CompletedLines(lines);
      setPhase2ActiveLine("");
      setPhase2MobileLineText("");
      setPhase2BootDone(true);
      return;
    }

    let cancelled = false;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const sch = (fn: () => void, ms: number) => {
      timeouts.push(
        setTimeout(() => {
          if (!cancelled) {
            fn();
          }
        }, ms),
      );
    };

    function typeIn(
      line: string,
      setLine: (s: string) => void,
      done: () => void,
    ) {
      let pos = 0;
      const delay = bootCharMs(line);
      function step() {
        if (cancelled) {
          return;
        }
        if (pos > line.length) {
          done();
          return;
        }
        setLine(line.slice(0, pos));
        pos += 1;
        sch(step, delay);
      }
      step();
    }

    setPhase2CompletedLines([]);
    setPhase2ActiveLine("");
    setPhase2MobileLineText("");
    setPhase2BootDone(false);

    if (isMobileBoot) {
      const setLine = (s: string) => {
        if (!cancelled) {
          setPhase2MobileLineText(s);
        }
      };

      function runSegment(i: number) {
        if (cancelled) {
          return;
        }
        const line = lines[i];
        const isLast = i === lines.length - 1;

        typeIn(line, setLine, () => {
          if (cancelled) {
            return;
          }
          sch(() => {
            if (cancelled) {
              return;
            }
            setPhase2CompletedLines((prev) => [...prev, line]);
            setPhase2MobileLineText("");
            if (isLast) {
              setPhase2BootDone(true);
            } else {
              runSegment(i + 1);
            }
          }, BOOT_LINE_PAUSE_MS);
        });
      }

      runSegment(0);

      return () => {
        cancelled = true;
        for (const t of timeouts) {
          clearTimeout(t);
        }
      };
    }

    const setLine = (s: string) => {
      if (!cancelled) {
        setPhase2ActiveLine(s);
      }
    };

    function runSegment(i: number) {
      if (cancelled) {
        return;
      }
      const line = lines[i];
      const isLast = i === lines.length - 1;

      typeIn(line, setLine, () => {
        if (cancelled) {
          return;
        }
        sch(() => {
          if (cancelled) {
            return;
          }
          setPhase2CompletedLines((prev) => [...prev, line]);
          setPhase2ActiveLine("");
          if (isLast) {
            setPhase2BootDone(true);
          } else {
            runSegment(i + 1);
          }
        }, BOOT_LINE_PAUSE_MS);
      });
    }

    runSegment(0);

    return () => {
      cancelled = true;
      for (const t of timeouts) {
        clearTimeout(t);
      }
    };
  }, [
    clearanceOk,
    visitorPersona,
    prefersReducedMotion,
    isMobileBoot,
    messages.length,
  ]);

  useEffect(() => {
    if (clearanceOk) {
      return;
    }

    if (prefersReducedMotion) {
      setBootCompletedLines([]);
      setBootActiveLine("");
      setBootLineText("");
      setPhase1BootDone(true);
      return;
    }

    let cancelled = false;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const sch = (fn: () => void, ms: number) => {
      timeouts.push(
        setTimeout(() => {
          if (!cancelled) {
            fn();
          }
        }, ms),
      );
    };

    function typeIn(
      line: string,
      setLine: (s: string) => void,
      done: () => void,
    ) {
      let pos = 0;
      const delay = bootCharMs(line);
      function step() {
        if (cancelled) {
          return;
        }
        if (pos > line.length) {
          done();
          return;
        }
        setLine(line.slice(0, pos));
        pos += 1;
        sch(step, delay);
      }
      step();
    }

    /* Mobile: one ephemeral line, cleared before the next (original behavior). */
    if (isMobileBoot) {
      const setLine = (s: string) => {
        if (!cancelled) {
          setBootLineText(s);
        }
      };

      function runSegment(i: number) {
        if (cancelled) {
          return;
        }
        const line = BOOT_LINES_BEFORE_CLEARANCE[i];
        const isLast = i === BOOT_LINES_BEFORE_CLEARANCE.length - 1;

        typeIn(line, setLine, () => {
          if (cancelled) {
            return;
          }
          sch(() => {
            if (cancelled) {
              return;
            }
            setLine("");
            if (isLast) {
              setPhase1BootDone(true);
            } else {
              runSegment(i + 1);
            }
          }, BOOT_LINE_PAUSE_MS);
        });
      }

      setBootCompletedLines([]);
      setBootActiveLine("");
      setBootLineText("");
      setPhase1BootDone(false);
      runSegment(0);

      return () => {
        cancelled = true;
        for (const t of timeouts) {
          clearTimeout(t);
        }
      };
    }

    /* Desktop: cumulative lines — finished lines stay visible. */
    const setLine = (s: string) => {
      if (!cancelled) {
        setBootActiveLine(s);
      }
    };

    function runSegment(i: number) {
      if (cancelled) {
        return;
      }
      const line = BOOT_LINES_BEFORE_CLEARANCE[i];
      const isLast = i === BOOT_LINES_BEFORE_CLEARANCE.length - 1;

      typeIn(line, setLine, () => {
        if (cancelled) {
          return;
        }
        sch(() => {
          if (cancelled) {
            return;
          }
          setBootCompletedLines((prev) => [...prev, line]);
          setBootActiveLine("");
          if (isLast) {
            setPhase1BootDone(true);
          } else {
            runSegment(i + 1);
          }
        }, BOOT_LINE_PAUSE_MS);
      });
    }

    setBootCompletedLines([]);
    setBootActiveLine("");
    setBootLineText("");
    setPhase1BootDone(false);
    runSegment(0);

    return () => {
      cancelled = true;
      for (const t of timeouts) {
        clearTimeout(t);
      }
    };
  }, [clearanceOk, prefersReducedMotion, isMobileBoot]);

  const shellTitle = useMemo(
    () =>
      `MODULE: CHAT_AI_V2.4 | OPERATOR: ${visitorPersona ?? "GUEST"} | ENCRYPTION: AES-256`,
    [visitorPersona],
  );

  const selectPersonaChip = useCallback((id: (typeof PERSONA_CHIPS)[number]["id"]) => {
    setVisitorPersona(id);
  }, []);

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
    if (!text || busy || !visitorPersona) {
      return;
    }
    setDraft("");
    await sendMessage({ text });
  }, [busy, draft, sendMessage, visitorPersona]);

  const onSubmitForm = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      await submit();
    },
    [submit],
  );

  const cursorClass = busy ? "cursor-processing" : isTyping ? "cursor-typing" : "cursor-idle";

  const inputPlaceholderText = clearanceOk
    ? "ENTER QUERY ABOUT NILESH..."
    : "AWAITING CLEARANCE PROFILE...";

  const showBootStaticLines = !clearanceOk && prefersReducedMotion;
  const showMobileBootEphemeral =
    !clearanceOk && isMobileBoot && !prefersReducedMotion && !phase1BootDone;
  const showDesktopBootCumulative =
    !clearanceOk && !isMobileBoot && !prefersReducedMotion;
  const showPersonaPicker =
    !clearanceOk && (phase1BootDone || prefersReducedMotion);

  return (
    <SevastolinkShell
      title={shellTitle}
      ariaLive="polite"
      ariaRelevant="additions text"
    >
      <div ref={chatScrollRef} className="seva-chat-scroll">
        <div ref={chatScrollContentRef} className="seva-chat-scroll-inner">
        {messages.length === 0 ? (
          <>
            <div
              className={`seva-boot-intro-wrap${clearanceOk ? " seva-boot-intro-wrap--post-clearance" : ""}`}
            >
              {clearanceOk ? (
                <>
                  <div className="seva-cli-boot-static-lines">
                    {BOOT_LINES_BEFORE_CLEARANCE.map((line, idx) => (
                      <div
                        key={`boot-persist-${idx}`}
                        className="seva-cli-system-line seva-ephemeral-boot-line"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                  <div className="seva-cli-boot-static-lines" aria-live="polite">
                    {phase2CompletedLines.map((line, idx) => (
                      <div
                        key={`phase2-done-${idx}`}
                        className="seva-cli-system-line seva-ephemeral-boot-line"
                      >
                        {line}
                      </div>
                    ))}
                    {!prefersReducedMotion && isMobileBoot && phase2MobileLineText ? (
                      <div className="seva-cli-system-line seva-ephemeral-boot-line">
                        {phase2MobileLineText}
                        <span className="seva-cursor" />
                      </div>
                    ) : null}
                    {!prefersReducedMotion &&
                    !isMobileBoot &&
                    !phase2BootDone &&
                    phase2ActiveLine.length > 0 ? (
                      <div className="seva-cli-system-line seva-ephemeral-boot-line">
                        {phase2ActiveLine}
                        <span className="seva-cursor" />
                      </div>
                    ) : null}
                  </div>
                  {phase2BootDone ? (
                    <div className="seva-cli-command-grid">
                      {STARTER_COMMANDS.map(({ command }) => (
                        <button
                          key={command}
                          type="button"
                          className="seva-cli-command-button"
                          disabled={busy}
                          onClick={() => {
                            if (busy || !visitorPersona) return;
                            setDraft(command);
                            void (async () => {
                              await sendMessage({ text: command });
                              setDraft("");
                            })();
                          }}
                        >
                          <span className="seva-cli-command-prefix">$</span>
                          {command}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </>
              ) : (
                <>
                  {showBootStaticLines ? (
                    <div className="seva-cli-boot-static-lines">
                      {BOOT_LINES_BEFORE_CLEARANCE.map((line, idx) => (
                        <div
                          key={`boot-line-${idx}`}
                          className="seva-cli-system-line"
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {showMobileBootEphemeral ? (
                    <div
                      className="seva-cli-system-line seva-ephemeral-boot-line"
                      aria-live="polite"
                    >
                      {bootLineText}
                      {bootLineText ? <span className="seva-cursor" /> : null}
                    </div>
                  ) : null}
                  {showDesktopBootCumulative ? (
                    <div className="seva-cli-boot-static-lines" aria-live="polite">
                      {bootCompletedLines.map((line, idx) => (
                        <div
                          key={`boot-done-${idx}`}
                          className="seva-cli-system-line seva-ephemeral-boot-line"
                        >
                          {line}
                        </div>
                      ))}
                      {!phase1BootDone && bootActiveLine.length > 0 ? (
                        <div className="seva-cli-system-line seva-ephemeral-boot-line">
                          {bootActiveLine}
                          <span className="seva-cursor" />
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                  {showPersonaPicker ? (
                    <div className="seva-persona-chip-row">
                      {PERSONA_CHIPS.map(({ id, label }) => (
                        <button
                          key={id}
                          type="button"
                          className="seva-persona-chip"
                          disabled={busy}
                          onClick={() => selectPersonaChip(id)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </>
              )}
            </div>
          </>
        ) : null}

          {messages.length > 0 ? (
            <ul className="seva-cli-transcript">
              {messages.map((m) => {
                const msgTime = time ?? "--:--:--";

                return (
                  <li
                    key={m.id}
                    className={`seva-cli-entry ${m.role === "user" ? "user" : "assistant"}`}
                  >
                    {m.role === "user" ? (
                      <div className="seva-cli-command-line">
                        <span className="seva-cli-prompt">{CLI_PROMPT}</span>
                        <span className="seva-cli-command">
                          {getMessageText(m)}
                        </span>
                      </div>
                    ) : (
                      <>
                        <div className="seva-cli-output-meta">
                          [{msgTime}] NILESH_AI OUTPUT_STREAM
                        </div>
                        <pre className="seva-cli-output">
                          <TypewriterMessage content={getMessageText(m)} />
                        </pre>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : null}

          {busy ? (
            <div className="seva-cli-status-line">
              <span>SYS</span>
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

        {clearanceOk ? (
          <form className="seva-input-container" onSubmit={onSubmitForm}>
            <span className="seva-input-prefix">{CLI_PROMPT}</span>
            <div className="seva-input-field">
              <div className="seva-input-display">
                {draft || (
                  <span className="seva-input-placeholder">{inputPlaceholderText}</span>
                )}
                <span className={cursorClass}></span>
              </div>
              <input
                id="chat-input"
                name="message"
                className="seva-input"
                style={{ color: "transparent", caretColor: "transparent" }}
                value={draft}
                onChange={onInput}
                disabled={busy}
                autoComplete="off"
                spellCheck={false}
                aria-label="Chat input"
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
        ) : null}
        </div>
      </div>
    </SevastolinkShell>
  );
}
