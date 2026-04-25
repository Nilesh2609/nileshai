import { SevastolinkShell } from "../components/SevastolinkShell";

export default function AboutPage() {
  return (
    <SevastolinkShell title="MODULE: ABOUT_V1.0 | OPERATOR: CREW | ENCRYPTION: AES-256">
      <div className="seva-page-scroll">
        <section className="seva-page-section">
          <div className="seva-page-kicker">[FILE] PERSONAL / ABOUT</div>
          <h1 className="seva-page-heading">ABOUT NILESH</h1>
          <p>
            Nilesh Suvarna is a product designer focused on turning complex workflows into clear,
            trusted digital experiences across SaaS and consumer products.
          </p>
        </section>

        <section className="seva-page-section">
          <div className="seva-page-kicker">[SYS] OPERATING PRINCIPLES</div>
          <ul className="seva-terminal-list">
            <li>Translate ambiguity into structured product decisions.</li>
            <li>Design interfaces that make complex actions feel controlled.</li>
            <li>Balance research, interaction design, visual systems, and handoff quality.</li>
          </ul>
        </section>
      </div>
    </SevastolinkShell>
  );
}
