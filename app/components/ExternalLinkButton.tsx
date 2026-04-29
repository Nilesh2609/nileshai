import type { ComponentPropsWithoutRef } from "react";

const INTERNAL_HOST_SUFFIXES = [
  "nileshai.vercel.app",
  "localhost",
  "127.0.0.1",
];

function hostnameOf(href: string): string | null {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/** True for URLs that leave this site — used when you need to branch UX. */
export function isExternalHref(href: string): boolean {
  const h = href.trim();
  if (/^mailto:/i.test(h) || /^tel:/i.test(h)) {
    return true;
  }
  if (!/^https?:\/\//i.test(h)) {
    return false;
  }
  const host = hostnameOf(h);
  if (!host) {
    return true;
  }
  return !INTERNAL_HOST_SUFFIXES.some((s) => host === s || host.endsWith(`.${s}`));
}

export type ExternalLinkButtonProps = Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "className" | "target" | "rel"
> & {
  href: string;
};

/**
 * Styled like {@link SevastolinkShell} terminal command buttons (`seva-cli-command-button`).
 * For http(s), opens in a new tab with `noopener`. For mailto/tel, no new tab (browser behaviour).
 */
export function ExternalLinkButton({
  href,
  children,
  ...rest
}: ExternalLinkButtonProps) {
  const h = href.trim();
  const opaque = /^mailto:|^tel:/i.test(h);

  return (
    <a
      href={href}
      className="seva-cli-command-button seva-external-link-btn"
      target={opaque ? undefined : "_blank"}
      rel={opaque ? undefined : "noopener noreferrer"}
      {...rest}
    >
      {children}
    </a>
  );
}
