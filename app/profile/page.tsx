import { ExternalLinkButton } from "../components/ExternalLinkButton";
import { SevastolinkShell } from "../components/SevastolinkShell";

export default function ProfilePage() {
  const links = [
    {
      href: "mailto:work.with.nileshsuvarna@gmail.com",
      label: "$ email -- channel",
    },
    {
      href: "https://www.linkedin.com/in/nilesh-suvarna/",
      label: "$ linkedin -- dossier",
    },
    {
      href: "https://nileshdesign.framer.website",
      label: "$ portfolio -- cases",
    },
    {
      href: "https://github.com/Nilesh2609",
      label: "$ github -- codebase",
    },
    {
      href: "mailto:work.with.nileshsuvarna@gmail.com?subject=Resume%20request",
      label: "$ resume -- file",
    },
    {
      href: "https://calendly.com/nileshsuvarna4/design-discovery-call",
      label: "$ calendly -- slot",
    },
  ] as const;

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
          <div className="seva-page-external-links">
            {links.map(({ href, label }) => (
              <ExternalLinkButton key={href} href={href}>
                {label}
              </ExternalLinkButton>
            ))}
          </div>
        </section>
      </div>
    </SevastolinkShell>
  );
}
