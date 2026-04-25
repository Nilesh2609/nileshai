import { SevastolinkShell } from "../components/SevastolinkShell";

export default function CaseStudyPage() {
  const missionLogs = [
    "MISSION: LeadFlo redesign for B2B sales workflows.",
    "STACK: UX research, IA, interaction design, visual design, design systems.",
    "OUTCOME: Campaign setup 35% faster, analyst requests reduced around 30%.",
    "STATUS: COMPLETE",
  ];

  return (
    <SevastolinkShell title="CASE STUDIES // SELECTED MISSIONS">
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
      </div>
    </SevastolinkShell>
  );
}
