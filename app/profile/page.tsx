import { SevastolinkShell } from "../components/SevastolinkShell";

export default function ProfilePage() {
  const records = [
    "resume.pdf          - [DOWNLOAD]",
    "linkedin.com        - [OPEN]",
    "portfolio.framer    - [OPEN]",
    "github.com          - [OPEN]",
  ];

  return (
    <SevastolinkShell title="PROFILE // NILESH SUVARNA">
      <div className="seva-page-scroll">
        <section className="seva-page-section">
          <div className="seva-page-kicker">[ACTIVE] PROFILE DIRECTORY</div>
          <h1 className="seva-page-heading">External Links &amp; Documents</h1>
          <p>
            Direct access to Nilesh&apos;s professional records, repositories, and networks.
          </p>
        </section>

        <section className="seva-page-section">
          <div className="seva-page-kicker">AVAILABLE RECORDS</div>
          {records.length === 0 ? (
            <p>[SYS] No external records found. Contact Nilesh directly.</p>
          ) : (
            <ul className="seva-terminal-list">
              {records.map((record) => (
                <li key={record}>{record}</li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </SevastolinkShell>
  );
}
