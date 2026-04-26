"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type AriaAttributes, type ReactNode } from "react";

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
  const [time, setTime] = useState(formatTime(new Date()));
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime(new Date())), 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Close menu when clicking outside the sidebar
  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [menuOpen]);

  const activeLabel = NAV_ITEMS.find((item) => item.href === pathname)?.label ?? "";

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
          <aside className="seva-sidebar" ref={sidebarRef}>
            {/* Mobile compact bar: label + current section + toggle */}
            <div className="seva-sidebar-header">
              <div className="seva-sidebar-section">FOLDERS</div>
              {activeLabel ? (
                <span className="seva-sidebar-crumb">&gt; {activeLabel}</span>
              ) : null}
              <button
                className="seva-menu-toggle"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="Toggle navigation menu"
                type="button"
              >
                {menuOpen ? "[CLOSE]" : "[MENU]"}
              </button>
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
              <span className="seva-title-chip-text">{title}</span>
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
