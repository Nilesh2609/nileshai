"use client";

import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

/** Routes that use the Sevastolink boot overlay; everything else (e.g. real 404s) shows immediately. */
const PATHS_WITH_BOOT_OVERLAY = new Set([
  "/",
  "/ai",
  "/about",
  "/case-study",
]);

const READY_AT_MS = 6000;
const TOTAL_LOADING_MS = 7000;
const FADE_MS = 450;

const BOOT_LINES_BEFORE_BAR: string[] = [
  "INITIALIZING PERSONAL KNOWLEDGE MODULES...",
  "LOADING: EXPERIENCE, PROJECTS, CASE STUDIES",
];

const BOOT_LINES_AFTER_BAR: string[] = [
  "VISITOR ACCESS GRANTED",
];

const TOTAL_BOOT_STEPS =
  BOOT_LINES_BEFORE_BAR.length + BOOT_LINES_AFTER_BAR.length + 1;
const BOOT_STAGGER_MS = READY_AT_MS / TOTAL_BOOT_STEPS;
const MIN_MS = TOTAL_LOADING_MS - FADE_MS;

type Props = {
  children: ReactNode;
};

export function IntroLoadingGate({ children }: Props) {
  const pathname = usePathname();
  const wantsBoot = PATHS_WITH_BOOT_OVERLAY.has(pathname);

  /** When true, boot overlay is removed (after fade or immediately on unknown routes). */
  const [introDismissed, setIntroDismissed] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [bootLines, setBootLines] = useState(0);

  const showOverlay = wantsBoot && !introDismissed;

  useEffect(() => {
    if (!wantsBoot) {
      return;
    }
    const timers: number[] = [];
    for (let i = 1; i <= TOTAL_BOOT_STEPS; i++) {
      timers.push(
        window.setTimeout(() => {
          setBootLines(i);
        }, i * BOOT_STAGGER_MS),
      );
    }
    return () => {
      for (const t of timers) {
        window.clearTimeout(t);
      }
    };
  }, [wantsBoot]);

  useEffect(() => {
    if (!wantsBoot) {
      return;
    }
    const minTimer = window.setTimeout(() => {
      setFadeOut(true);
    }, MIN_MS);

    return () => window.clearTimeout(minTimer);
  }, [wantsBoot]);

  useEffect(() => {
    if (!fadeOut || !showOverlay) {
      return;
    }
    const fallback = window.setTimeout(() => {
      setIntroDismissed(true);
    }, FADE_MS + 250);
    return () => window.clearTimeout(fallback);
  }, [fadeOut, showOverlay]);

  useEffect(() => {
    if (!showOverlay) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showOverlay]);

  const onOverlayTransitionEnd = useCallback(
    (e: React.TransitionEvent<HTMLDivElement>) => {
      if (e.propertyName !== "opacity" || !fadeOut) {
        return;
      }
      setIntroDismissed(true);
    },
    [fadeOut],
  );

  const showReady = bootLines >= TOTAL_BOOT_STEPS;
  /** Reveal app as soon as overlay fades — do not keep `invisible` during fade or the screen goes blank. */
  const hideAppUnderOverlay = showOverlay && !fadeOut;

  const renderLine = (line: string, idx: number, offset: number) => {
    const n = idx + offset;
    if (bootLines < n) {
      return null;
    }
    return (
      <div
        key={line}
        className="boot-line"
        style={{ animation: "boot-appear 0.2s ease forwards" }}
      >
        {line}
      </div>
    );
  };

  return (
    <>
      <div
        className={
          hideAppUnderOverlay ? "invisible h-dvh flex flex-col" : "h-dvh flex flex-col"
        }
        aria-hidden={hideAppUnderOverlay}
        inert={hideAppUnderOverlay ? true : undefined}
      >
        {children}
      </div>
      {showOverlay ? (
        <div
          className="intro-loading-root fixed inset-0 z-[2147483000] flex flex-col justify-center pl-[8%] pr-6 sm:pl-[15%]"
          style={{
            backgroundColor: "var(--bg)",
            backgroundImage:
              "radial-gradient(ellipse 70% 60% at 50% 35%, rgba(0, 255, 65, 0.06) 0%, transparent 55%)",
            opacity: fadeOut ? 0 : 1,
            transition: `opacity ${FADE_MS}ms ease-out`,
            pointerEvents: fadeOut ? "none" : "auto",
          }}
          onTransitionEnd={onOverlayTransitionEnd}
          role="status"
          aria-live="polite"
          aria-busy={showOverlay && !fadeOut}
          aria-label="Initializing Sevastolink"
        >
          <div
            className="intro-loading-scanlines pointer-events-none absolute inset-0"
            aria-hidden
          />
          <div
            className="intro-loading-vignette pointer-events-none absolute inset-0"
            aria-hidden
          />
          <div
            className="intro-loading-flicker pointer-events-none absolute inset-0"
            aria-hidden
          />

          <div className="relative z-10 flex max-w-3xl flex-col">
            <h1 className="boot-heading m-0 text-[clamp(2rem,8vw,4rem)] leading-none">
              NILESH.AI // PORTFOLIO TERMINAL v2.4
            </h1>
            <p
              className="mt-3 text-right text-[0.72rem] tracking-[0.28em] text-[var(--phosphor-dim)] sm:text-[0.78rem]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              A PERSONAL LINK INTERFACE
            </p>

            <div
              className="mt-8 flex flex-col gap-1 text-[0.85rem] leading-relaxed tracking-wide text-[var(--phosphor)] sm:text-[1rem]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {BOOT_LINES_BEFORE_BAR.map((line, idx) =>
                renderLine(line, idx, 1),
              )}
            </div>

            <div
              className="flex flex-col gap-1 text-[0.85rem] leading-relaxed tracking-wide text-[var(--phosphor)] sm:text-[1rem]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {BOOT_LINES_AFTER_BAR.map((line, idx) =>
                renderLine(line, idx, BOOT_LINES_BEFORE_BAR.length + 1),
              )}
            </div>

            {showReady ? (
              <div
                className="boot-line boot-line-ready"
                style={{ animation: "boot-appear 0.2s ease forwards" }}
              >
                [SYS] QUERY THE TERMINAL TO LEARN ABOUT NILESH
              </div>
            ) : null}

            {bootLines >= BOOT_LINES_BEFORE_BAR.length ? (
              <div className="intro-loading-bar-wrap mt-8 w-full max-w-md">
                <div
                  className="intro-loading-bar-outer relative h-3 w-full border border-[var(--border-bright)]"
                  style={{
                    boxShadow:
                      "0 0 10px var(--phosphor-glow), inset 0 0 10px rgba(0, 0, 0, 0.45)",
                  }}
                >
                  <div className="intro-loading-bar-fill absolute inset-y-0 left-0 bg-[var(--phosphor)]" />
                </div>
              </div>
            ) : null}

            <p
              className="mt-10 text-right text-[0.65rem] tracking-[0.22em] text-[var(--phosphor-dim)] sm:text-[0.7rem]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              (C) LM-LINK DATA SYSTEMS
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
