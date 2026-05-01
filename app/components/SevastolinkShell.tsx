"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type AriaAttributes, type ReactNode } from "react";
import { SidebarProfileCard } from "./SidebarProfileCard";

/** Set to `true` to show the Calm / Focus theme switcher again. */
const SHOW_THEME_TOGGLE = false;

const ThemeToggle = dynamic(
  () => import("./ThemeToggle").then((mod) => ({ default: mod.ThemeToggle })),
  { ssr: false },
);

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
  const bodyRef = useRef<HTMLDivElement>(null);
  const titleChipRef = useRef<HTMLDivElement>(null);
  const [sidebarTitleConnector, setSidebarTitleConnector] = useState<{
    w: number;
    h: number;
    pts: string;
  } | null>(null);

  /** Orthogonal white link: active tab (right-center) → gutter mid-X → title chip (left-center). */
  useLayoutEffect(() => {
    const mq = window.matchMedia("(max-width: 1000px)");

    function updateConnectorPath() {
      const body = bodyRef.current;
      const chip = titleChipRef.current;
      const sidebar = sidebarRef.current;

      if (!body || !chip || mq.matches) {
        setSidebarTitleConnector(null);
        return;
      }

      const tab = sidebar?.querySelector<HTMLElement>("a.seva-sidebar-item.active");
      if (!tab) {
        setSidebarTitleConnector(null);
        return;
      }

      const br = body.getBoundingClientRect();
      const tr = tab.getBoundingClientRect();
      const cr = chip.getBoundingClientRect();

      const w = Math.round(br.width);
      const h = Math.round(br.height);

      const sx = Math.round(tr.right - br.left);
      const sy = Math.round(tr.top + tr.height / 2 - br.top);
      const ex = Math.round(cr.left - br.left);
      const ey = Math.round(cr.top + cr.height / 2 - br.top);
      const midX = Math.round(sx + (ex - sx) / 2);

      const pts = `${sx},${sy} ${midX},${sy} ${midX},${ey} ${ex},${ey}`;
      setSidebarTitleConnector({ w, h, pts });
    }

    updateConnectorPath();

    const ro = new ResizeObserver(() => {
      requestAnimationFrame(updateConnectorPath);
    });

    const body = bodyRef.current;
    const chip = titleChipRef.current;
    const sidebar = sidebarRef.current;

    if (body) ro.observe(body);
    if (chip) ro.observe(chip);
    if (sidebar) ro.observe(sidebar);

    window.addEventListener("resize", updateConnectorPath);
    mq.addEventListener("change", updateConnectorPath);
    sidebar?.addEventListener("scroll", updateConnectorPath, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateConnectorPath);
      mq.removeEventListener("change", updateConnectorPath);
      sidebar?.removeEventListener("scroll", updateConnectorPath);
    };
  }, [pathname, menuOpen]);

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
    <div className="seva-root h-dvh w-dvw overflow-hidden bg-[var(--bg)] text-[var(--text-primary)]">
      {SHOW_THEME_TOGGLE ? <ThemeToggle /> : null}
      <div className="crt-overlay" />
      <div className="crt-flicker-wrapper">
        <div className="seva-body" ref={bodyRef}>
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
            <div className="seva-title-chip" ref={titleChipRef}>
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
          {sidebarTitleConnector ? (
            <svg
              className="seva-sidebar-title-connector"
              width={sidebarTitleConnector.w}
              height={sidebarTitleConnector.h}
              viewBox={`0 0 ${sidebarTitleConnector.w} ${sidebarTitleConnector.h}`}
              aria-hidden
            >
              <polyline
                className="seva-sidebar-title-connector-line"
                points={sidebarTitleConnector.pts}
              />
            </svg>
          ) : null}
        </div>
      </div>
    </div>
  );
}
