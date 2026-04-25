import { SevastolinkShell } from "../components/SevastolinkShell";

export default function TestimonialPage() {
  const transmissions = [
    {
      quote:
        "Nilesh's attention to detail and his ability to translate ideas into practical, high-impact solutions are exceptional.",
      attribution: "Monil Gosar, Senior Product Designer, Nexsales",
    },
  ];

  return (
    <SevastolinkShell title="TESTIMONIALS // CREW LOGS">
      <div className="seva-page-scroll">
        <section className="seva-page-section">
          <div className="seva-page-kicker">[ACTIVE] VERIFIED SIGNALS</div>
          <h1 className="seva-page-heading">Verified Transmissions</h1>
          <p>
            Field reports submitted by collaborators and clients who have worked alongside Nilesh
            Suvarna.
          </p>
          {transmissions.length === 0 ? (
            <>
              <p>[SYS] No transmissions on file. Incoming signals pending.</p>
              <p>Reference available on request.</p>
            </>
          ) : (
            transmissions.map((item) => (
              <div key={item.attribution}>
                <blockquote className="seva-page-quote">&ldquo;{item.quote}&rdquo;</blockquote>
                <p>— {item.attribution}</p>
                <p>SIGNAL: VERIFIED</p>
              </div>
            ))
          )}
        </section>
      </div>
    </SevastolinkShell>
  );
}
