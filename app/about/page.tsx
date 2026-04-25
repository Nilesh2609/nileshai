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
