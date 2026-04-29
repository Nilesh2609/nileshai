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

export default function TestimonialPage() {
  return (
    <SevastolinkShell title="TESTIMONIALS // CREW LOGS">
      <div className="seva-page-scroll">
        <section className="seva-page-section">
          <div className="seva-page-kicker">[ACTIVE] VERIFIED SIGNALS</div>
          <h1 className="seva-page-heading">Verified Transmissions</h1>
          <p>
            Field reports from designers and engineers who have shipped with Nilesh Suvarna.
          </p>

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
      </div>
    </SevastolinkShell>
  );
}
