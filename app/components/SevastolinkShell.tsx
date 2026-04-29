"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type AriaAttributes, type ReactNode } from "react";

const NAV_ITEMS = [
  { href: "/ai", label: "CHAT_AI" },
  { href: "/about", label: "ABOUT" },
  { href: "/profile", label: "PROFILE" },
  { href: "/case-study", label: "PROJECT LOGS" },
  { href: "/testimonial", label: "TESTIMONIAL" },
];

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

type SevastolinkShellProps = {
  title: ReactNode;
  children: ReactNode;
  ariaLive?: "off" | "polite" | "assertive";
  ariaRelevant?: AriaAttributes["aria-relevant"];
  infoLine?: string;
};

export function SevastolinkShell({
  title,
  children,
  ariaLive,
  ariaRelevant,
  infoLine,
}: SevastolinkShellProps) {
  const pathname = usePathname();
  /** Avoid SSR/client clock mismatch (hydration errors in dev). */
  const [time, setTime] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const tick = () => setTime(formatTime(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Close menu when clicking outside the sidebar (menu control lives in header on mobile)
  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (sidebarRef.current?.contains(t)) return;
      if (menuToggleRef.current?.contains(t)) return;
      setMenuOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [menuOpen]);

  return (
    <div className="seva-root h-dvh w-dvw overflow-hidden bg-[var(--bg)] text-[var(--phosphor)]">
      <div className="crt-overlay" />
      <div className="crt-flicker-wrapper">
        <header className="seva-header">
          <div className="seva-header-left">
            <div className="seva-logo-icon">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden
              >
                <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <div>
              <div className="seva-sys-name">NILESH.AI</div>
              <div className="seva-subtitle">
                Personal portfolio terminal. Designed by Nilesh Suvarna.
              </div>
            </div>
          </div>
          <div className="seva-header-right">
            <div className="seva-status">
              <div className="seva-status-dot" />
              ONLINE
            </div>
            <div>SESSION: ACTIVE</div>
            <div>{time ?? "--:--:--"}</div>
            <button
              ref={menuToggleRef}
              type="button"
              className="seva-menu-toggle seva-menu-toggle--header"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? "[CLOSE]" : "[MENU]"}
            </button>
          </div>
        </header>

        <div className="seva-body">
          <aside className="seva-sidebar" ref={sidebarRef}>
            <div className="seva-sidebar-folders-label">
              <div className="seva-sidebar-section">FOLDERS</div>
            </div>

            <div className={`seva-sidebar-nav${menuOpen ? " open" : ""}`}>
              {NAV_ITEMS.map(({ href, label }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`seva-sidebar-item seva-sidebar-item-link ${
                      isActive ? "active" : ""
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {isActive ? (
                      <>
                        <span className="seva-tab-rail seva-tab-rail-left" />
                        <span className="seva-tab-label">{label}</span>
                        <span className="seva-tab-rail seva-tab-rail-right" />
                      </>
                    ) : (
                      label
                    )}
                  </Link>
                );
              })}
            </div>
          </aside>

          <main className="seva-main">
            <div className="seva-title-chip">
              {typeof title === "string" ? (
                <span className="seva-title-chip-text">{title}</span>
              ) : (
                <div className="seva-title-chip-text seva-title-chip-text--composite">
                  {title}
                </div>
              )}
            </div>

            {infoLine ? (
              <div className="seva-module-info">{infoLine}</div>
            ) : null}

            <div
              aria-live={ariaLive}
              aria-relevant={ariaRelevant}
              className="seva-chat-area"
            >
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
