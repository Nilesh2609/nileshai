import { SevastolinkShell } from "../components/SevastolinkShell";

export default function CaseStudyPage() {
  return (
    <SevastolinkShell title="MODULE: CASE_STUDY_V1.0 | OPERATOR: CREW | ENCRYPTION: AES-256">
      <div className="seva-page-scroll">
        <section className="seva-page-section">
          <div className="seva-page-kicker">[FILE] PERSONAL / CASE STUDY</div>
          <h1 className="seva-page-heading">CASE STUDY</h1>
          <p>
            LeadFlo: redesigned fragmented sales workflows into one unified experience, enabling
            faster campaign setup and better self-serve reporting.
          </p>
        </section>

        <section className="seva-page-section">
          <div className="seva-page-kicker">[LOG] PROJECT TRACE</div>
          <ul className="seva-terminal-list">
            <li>Mapped fragmented campaign setup and reporting workflows.</li>
            <li>Reduced cognitive load by grouping actions into a unified operating model.</li>
            <li>Improved self-serve clarity for campaign status and performance review.</li>
          </ul>
        </section>
      </div>
    </SevastolinkShell>
  );
}
