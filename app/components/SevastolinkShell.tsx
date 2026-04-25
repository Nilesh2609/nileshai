"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type AriaAttributes, type ReactNode } from "react";

const NAV_ITEMS = [
  { href: "/ai", label: "CHAT_AI" },
  { href: "/about", label: "ABOUT" },
  { href: "/profile", label: "PROFILE" },
  { href: "/case-study", label: "CASE STUDY" },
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
  title: string;
  children: ReactNode;
  ariaLive?: "off" | "polite" | "assertive";
  ariaRelevant?: AriaAttributes["aria-relevant"];
};

export function SevastolinkShell({
  title,
  children,
  ariaLive,
  ariaRelevant,
}: SevastolinkShellProps) {
  const pathname = usePathname();
  const [time, setTime] = useState(formatTime(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime(new Date())), 1000);
    return () => window.clearInterval(timer);
  }, []);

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
            <div>{time}</div>
          </div>
        </header>

        <div className="seva-body">
          <aside className="seva-sidebar">
            <div className="seva-sidebar-section">FOLDERS</div>
            <div className="seva-sidebar-nav">
              {NAV_ITEMS.map(({ href, label }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`seva-sidebar-item seva-sidebar-item-link ${
                      isActive ? "active" : ""
                    }`}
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
              <span className="seva-title-chip-text">{title}</span>
            </div>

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
