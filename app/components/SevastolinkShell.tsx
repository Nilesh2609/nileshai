"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type AriaAttributes, type ReactNode } from "react";
import { SidebarProfileCard } from "./SidebarProfileCard";

const NAV_ITEMS = [
  { href: "/ai", label: "CHAT_AI" },
  { href: "/about", label: "ABOUT" },
  { href: "/case-study", label: "PROJECT LOGS" },
];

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
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  // Close mobile nav when clicking outside the sidebar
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
        <div className="seva-body">
          <aside className="seva-sidebar" ref={sidebarRef} aria-label="Site navigation">
            <div className="seva-sidebar-mobile-bar">
              <button
                ref={menuToggleRef}
                type="button"
                className="seva-menu-toggle seva-menu-toggle--mobile-nav"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="Toggle navigation menu"
              >
                {menuOpen ? "[CLOSE]" : "[MENU]"}
              </button>
            </div>
            <SidebarProfileCard />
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
