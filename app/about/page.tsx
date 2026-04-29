import { ExternalLinkButton } from "../components/ExternalLinkButton";
import { SevastolinkShell } from "../components/SevastolinkShell";

export default function AboutPage() {
  return (
    <SevastolinkShell title="ABOUT // NILESH.AI">
      <div className="seva-page-scroll">
        <section className="seva-page-section">
          <div className="seva-page-kicker">[ACTIVE] ABOUT MODULE</div>
          <h1 className="seva-page-heading">What is this terminal?</h1>
          <p>
            NILESH.AI is an interactive portfolio interface built to help visitors explore Nilesh
            Suvarna&apos;s work, background, and design thinking through conversation.
          </p>
          <p>
            Instead of scrolling a static portfolio, you can query his projects, inspect case
            studies, review skills, and get a quick read on who he is and what he builds - all
            through a conversational terminal.
          </p>
          <p>
            Nilesh is a Product Designer &amp; Builder with 3+ years of experience across B2B SaaS
            and hospitality. He specialises in UX design, design systems, and AI-assisted
            prototyping.
          </p>
          <div className="seva-page-kicker seva-page-kicker-spacing">
            [EXTERN] CONTACT &amp; PROFILES (OPEN IN NEW TAB)
          </div>
          <div className="seva-page-external-links">
            <ExternalLinkButton href="mailto:work.with.nileshsuvarna@gmail.com">
              $ email -- channel
            </ExternalLinkButton>
            <ExternalLinkButton href="https://www.linkedin.com/in/nilesh-suvarna/">
              $ linkedin -- dossier
            </ExternalLinkButton>
            <ExternalLinkButton href="https://github.com/Nilesh2609">
              $ github -- codebase
            </ExternalLinkButton>
            <ExternalLinkButton href="https://nileshdesign.framer.website">
              $ portfolio -- cases
            </ExternalLinkButton>
            <ExternalLinkButton href="mailto:work.with.nileshsuvarna@gmail.com?subject=Resume%20request">
              $ resume -- file
            </ExternalLinkButton>
            <ExternalLinkButton href="https://calendly.com/nileshsuvarna4/design-discovery-call">
              $ calendly -- slot
            </ExternalLinkButton>
          </div>
        </section>

        <section className="seva-page-section">
          <div className="seva-page-kicker">
            [INFO] Interface designed and built by Nilesh Suvarna. Not affiliated with
            Weyland-Yutani Corp.
          </div>
        </section>
      </div>
    </SevastolinkShell>
  );
}
