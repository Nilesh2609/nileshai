import { ExternalLinkButton } from "../components/ExternalLinkButton";
import { SevastolinkShell } from "../components/SevastolinkShell";

type SignalTransmission = {
  heading: string;
  meta: string;
  quote: string;
  byline: string;
};

const TRANSMISSIONS: SignalTransmission[] = [
  {
    heading: "SIGNAL 01 – Monil (senior product designer)",
    meta: "// PRODUCT THINKING",
    quote:
      "Nilesh's attention to detail and his ability to translate ideas into practical, high-impact solutions are exceptional.",
    byline: "– Monil Gosar, Senior Product Designer",
  },
  {
    heading: "SIGNAL 02 – Sohail (freelance developer)",
    meta: "// EXPERIENCE DESIGN",
    quote:
      "One of the most dedicated experience designers I've worked with. His UX expertise helped us find more efficient solutions across projects.",
    byline: "– Sohail Jafri, Freelance Software Developer",
  },
  {
    heading: "SIGNAL 03 – Shailesh (software engineer)",
    meta: "// DELIVERY & HANDOFF",
    quote:
      "Nilesh showed great problem-solving skills, communicated his designs clearly, and delivered great results every time.",
    byline: "– Shailesh Bhimanpelli, Software Engineer",
  },
];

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

        <section className="seva-page-section" id="crew-signals">
          <div className="seva-page-kicker">[ACTIVE] VERIFIED SIGNALS</div>
          <h2 className="seva-page-heading">Verified Transmissions</h2>
          <p>Field reports from designers and engineers who have shipped with Nilesh Suvarna.</p>

          <div className="seva-page-signals">
            {TRANSMISSIONS.map((t, idx) => (
              <section key={t.heading} aria-labelledby={`signal-heading-${idx}`}>
                {idx > 0 ? <hr className="seva-page-rule" /> : null}
                <h3 className="seva-page-signal-heading" id={`signal-heading-${idx}`}>
                  {t.heading}
                </h3>
                <p className="seva-page-signal-meta">{t.meta}</p>
                <blockquote className="seva-page-quote seva-page-signal-quote">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <p className="seva-page-signal-by">{t.byline}</p>
              </section>
            ))}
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
