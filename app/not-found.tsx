import Link from "next/link";
import { ExternalLinkButton } from "./components/ExternalLinkButton";
import { SevastolinkShell } from "./components/SevastolinkShell";

export default function NotFound() {
  return (
    <SevastolinkShell title="404 // ROUTE NOT IN SCOPE">
      <div className="seva-page-scroll">
        <section className="seva-page-section">
          <div className="seva-page-kicker">[WARN] NO MODULE AT THIS PATH</div>
          <h1 className="seva-page-heading">That page does not exist here</h1>
          <p>
            The URL you opened is not part of this site — maybe a typo, an old bookmark, or a link
            that pointed the wrong way. Nothing is wrong with your connection.
          </p>
          <p>
            Head back to the main terminal to chat or browse modules, or reach Nilesh directly if
            you were following a link someone sent you.
          </p>
          <div className="seva-page-kicker seva-page-kicker-spacing">[ACTION] PICK A DESTINATION</div>
          <div className="seva-page-external-links">
            <Link href="/ai" className="seva-cli-command-button">
              $ cd -- /ai (CHAT_AI)
            </Link>
            <Link href="/about" className="seva-cli-command-button">
              $ cd -- /about (ABOUT)
            </Link>
            <ExternalLinkButton href="mailto:work.with.nileshsuvarna@gmail.com">
              $ email -- channel
            </ExternalLinkButton>
            <ExternalLinkButton href="https://www.linkedin.com/in/nilesh-suvarna/">
              $ linkedin -- dossier
            </ExternalLinkButton>
          </div>
        </section>
      </div>
    </SevastolinkShell>
  );
}
