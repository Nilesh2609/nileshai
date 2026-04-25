import { SevastolinkShell } from "../components/SevastolinkShell";

export default function ProfilePage() {
  return (
    <SevastolinkShell title="MODULE: PROFILE_V1.0 | OPERATOR: CREW | ENCRYPTION: AES-256">
      <div className="seva-page-scroll">
        <section className="seva-page-section">
          <div className="seva-page-kicker">[FILE] PERSONAL / PROFILE</div>
          <h1 className="seva-page-heading">PROFILE</h1>
          <p>
            3+ years of product design experience, 25+ websites and web apps, and a strong
            end-to-end process from research to handoff.
          </p>
        </section>

        <section className="seva-page-section seva-page-grid">
          <div>
            <div className="seva-page-kicker">[STAT] EXPERIENCE</div>
            <p>3+ YEARS</p>
          </div>
          <div>
            <div className="seva-page-kicker">[STAT] SHIPPED SURFACES</div>
            <p>25+ WEBSITES / WEB APPS</p>
          </div>
          <div>
            <div className="seva-page-kicker">[STAT] FOCUS</div>
            <p>PRODUCT DESIGN, UX SYSTEMS, HANDOFF</p>
          </div>
        </section>
      </div>
    </SevastolinkShell>
  );
}
