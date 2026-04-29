"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ExternalLinkButton } from "./ExternalLinkButton";

/** Strip common assistant markdown (e.g. **url**) for display + link detection. */
export function normalizeAssistantFormatting(raw: string): string {
  return raw.replace(/\*\*([^*\n]+)\*\*/g, "$1");
}

function cleanUrlCandidate(s: string): string {
  return s
    .trim()
    .replace(/^[\s*]+/g, "")
    .replace(/\*+$/g, "");
}

function cliLabelForHref(href: string): string {
  const h = href.trim();
  if (/^mailto:/i.test(h)) {
    const addr = decodeURIComponent(h.replace(/^mailto:/i, "").split("?")[0] ?? "");
    return `$ mailto -- ${addr || "compose"}`;
  }
  if (/^tel:/i.test(h)) {
    return `$ tel -- call`;
  }
  try {
    const u = new URL(h);
    const host = u.hostname.replace(/^www\./i, "");
    const path = u.pathname.replace(/\/$/, "");

    if (host.includes("linkedin.com")) {
      return "$ linkedin -- profile";
    }
    if (host.includes("github.com")) {
      const segs = path.split("/").filter(Boolean);
      if (segs.length >= 2) {
        return `$ github -- ${segs.slice(0, 2).join("/")}`;
      }
      return "$ github -- repo";
    }
    if (host.includes("calendly.com")) {
      const slug = path.replace(/^\//, "").split("/")[0];
      return slug ? `$ calendly -- ${slug}` : "$ calendly -- book";
    }
    if (/\.pdf($|\?)/i.test(path) || host.includes("drive.google") || /\.pdf$/i.test(h)) {
      return "$ pdf -- resume";
    }
    const short = `${host}${path && path !== "/" ? path : ""}`.slice(0, 42);
    return `$ open -- ${short}${short.length >= 42 ? "…" : ""}`;
  } catch {
    return "$ open -- link";
  }
}

/**
 * Split visible text into runnable text + link buttons (https/mailto/tel).
 */
function linkifySliceToNodes(text: string): ReactNode[] {
  const trimmed = normalizeAssistantFormatting(text);
  if (!trimmed) {
    return [];
  }

  const linkRe = /\b(?:https?:\/\/[^\s<>]+|mailto:[^\s<>]+|tel:[^\s<>]+)/gi;
  const nodes: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let ri = 0;
  while ((m = linkRe.exec(trimmed)) !== null) {
    if (m.index > last) {
      const chunk = trimmed.slice(last, m.index);
      nodes.push(
        <span key={`t-${ri}`} className="seva-cli-output-fragment">
          {chunk}
        </span>,
      );
      ri += 1;
    }
    let href = cleanUrlCandidate(m[0]);
    if (/^tel:/i.test(href)) {
      href = href.replace(/\s+/g, "");
    }
    const label = cliLabelForHref(href);
    nodes.push(
      <span key={`b-${ri}-${m.index}`} className="seva-cli-output-link-wrap">
        <ExternalLinkButton href={href}>{label}</ExternalLinkButton>
      </span>,
    );
    ri += 1;
    last = m.index + m[0].length;
  }
  if (last < trimmed.length) {
    nodes.push(
      <span key={`t-end-${last}`} className="seva-cli-output-fragment">
        {trimmed.slice(last)}
      </span>,
    );
  }

  return nodes;
}

/** Typewriter replay + clickable URL/mail buttons (terminal styling). */
export function AssistantChatOutput({ content }: { content: string }) {
  const [displayedLength, setDisplayedLength] = useState(0);

  useEffect(() => {
    if (displayedLength < content.length) {
      const t = setTimeout(() => {
        setDisplayedLength((n) => n + 1);
      }, 18);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [displayedLength, content]);

  useEffect(() => {
    if (displayedLength > content.length) {
      setDisplayedLength(0);
    }
  }, [content, displayedLength]);

  const slice = content.slice(0, displayedLength);
  const body = useMemo(() => linkifySliceToNodes(slice), [slice]);
  const isTyping = displayedLength < content.length;

  return (
    <div className="seva-cli-output seva-cli-output-rich">
      {body}
      {isTyping ? <span className="seva-cursor" /> : null}
    </div>
  );
}
