import { ExternalLinkButton } from "../components/ExternalLinkButton";
import { SevastolinkShell } from "../components/SevastolinkShell";

/**
 * External link CLI labels:
 * - Framer-written case studies: `$ portfolio -- <slug>`
 * - Live shipped vibe-coded demos: `$ Vibecoded project -- <slug>`
 * - Other prefixes (e.g. `$ github --`): use `customLabel`.
 */
type CaseStudyLink =
  | { href: string; slug: string; vibeCoded?: boolean }
  | { href: string; customLabel: string };

function caseStudyLinkVisibleLabel(link: CaseStudyLink): string {
  if ("customLabel" in link) {
    return link.customLabel;
  }
  return link.vibeCoded
    ? `$ Vibecoded project -- ${link.slug}`
    : `$ portfolio -- ${link.slug}`;
}

const PORTFOLIO_CASE_STUDIES: CaseStudyLink[] = [
  {
    href: "https://nileshsuvarna.vercel.app/work/hotel-muster",
    slug: "hotel-muster",
  },
  {
    href: "https://nileshdesign.framer.website/projects/leadflo",
    slug: "leadflo",
  },
  {
    href: "https://nileshdesign.framer.website/projects/tam-calculator",
    slug: "tam",
  },
  {
    href: "https://nileshdesign.framer.website/projects/gusto",
    slug: "gusto",
  },
  {
    href: "https://party-pop-nine.vercel.app/",
    slug: "partypop-live",
    vibeCoded: true,
  },
  {
    href: "https://github.com/Nilesh2609/PartyPop",
    customLabel: "$ github -- partypop",
  },
];

export default function CaseStudyPage() {
  const missionLogs = [
    "MISSION: Website and booking flow redesign for Hotel Muster, a fictional sample hotel standing in for a real family-run 4-star hotel.",
    "CONTEXT: established family-run 4-star hotel with an outdated site and unclear paths to booking and contact.",
    "STACK: Market research, information architecture, responsive UI design, visual refresh and booking flow optimization.",
    "IMPACT: Clearer room/offer presentation, smoother inquiry flow, and a site better aligned with the hotel's brand and guests' expectations.",
    "STATUS: ONGOING.",
  ];

  return (
    <SevastolinkShell title="PROJECT LOGS // SELECTED MISSIONS">
      <div className="seva-page-scroll">
        <section className="seva-page-section">
          <div className="seva-page-kicker">[ACTIVE] MISSION ARCHIVE</div>
          <h1 className="seva-page-heading">Project Logs</h1>
          <p>
            Documented design operations from Nilesh&apos;s work history. Each log includes the
            problem, approach, and measured outcome.
          </p>
        </section>

        <section className="seva-page-section">
          <div className="seva-page-kicker">[LOG] MISSION RECORD</div>
          {missionLogs.length === 0 ? (
            <p>[SYS] No mission logs found. Query the chat terminal for project details.</p>
          ) : (
            <ul className="seva-terminal-list">
              {missionLogs.map((log) => (
                <li key={log}>{log}</li>
              ))}
            </ul>
          )}
        </section>

        <section className="seva-page-section">
          <div className="seva-page-kicker">[EXTERN] PORTFOLIO &amp; LIVE DEMOS</div>
          <p>Case studies and builds open in a new tab.</p>
          <div className="seva-page-external-links">
            {PORTFOLIO_CASE_STUDIES.map((link) => (
              <ExternalLinkButton key={link.href} href={link.href}>
                {caseStudyLinkVisibleLabel(link)}
              </ExternalLinkButton>
            ))}
          </div>
        </section>
      </div>
    </SevastolinkShell>
  );
}
