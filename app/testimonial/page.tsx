import { SevastolinkShell } from "../components/SevastolinkShell";

export default function TestimonialPage() {
  return (
    <SevastolinkShell title="MODULE: TESTIMONIAL_V1.0 | OPERATOR: CREW | ENCRYPTION: AES-256">
      <div className="seva-page-scroll">
        <section className="seva-page-section">
          <div className="seva-page-kicker">[FILE] PERSONAL / TESTIMONIAL</div>
          <h1 className="seva-page-heading">TESTIMONIAL</h1>
          <blockquote className="seva-page-quote">
            &ldquo;Nilesh&apos;s attention to detail and his ability to translate ideas into practical,
            high-impact solutions are exceptional.&rdquo;
          </blockquote>
        </section>

        <section className="seva-page-section">
          <div className="seva-page-kicker">[STATUS] SIGNAL QUALITY</div>
          <p>REFERENCE CONFIDENCE: HIGH / COLLABORATION SIGNAL: STRONG</p>
        </section>
      </div>
    </SevastolinkShell>
  );
}
