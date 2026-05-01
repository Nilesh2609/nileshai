const EMAIL = "work.with.nileshsuvarna@gmail.com";
const LINKEDIN_HREF = "https://www.linkedin.com/in/nilesh-suvarna/";
const RESUME_HREF =
  "https://drive.google.com/file/d/1ohQHkqioEwycODQl5wvcoXqtTnkFV-x8/view";

function IconMail({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6h16v12H4V6zm0 0 8 7 8-7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconLinkedIn({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.5 8.5h2.2V17H6.5V8.5zm1-2.1c.7 0 1.2.6 1.2 1.2s-.5 1.1-1.2 1.1-1.2-.5-1.2-1.1.5-1.2 1.2-1.2zM11 12.3V17h2.2v-4.5c0-1.2.4-2 1.5-2 1 0 1.4.7 1.4 1.9V17H18v-5.2c0-2.4-1.3-3.5-3.1-3.5-1.4 0-2.3.8-2.7 1.4h-.1V8.5H11v3.8z" />
    </svg>
  );
}

function IconDoc({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 4h6l4 4v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M14 4v4h4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function SidebarProfileCard() {
  return (
    <div className="seva-sidebar-card">
      <h2 className="seva-sidebar-card-name">NILESH SUVARNA</h2>
      <p className="seva-sidebar-card-role">
        <span className="seva-sidebar-card-role-prompt">&gt;</span> DESIGN ENGINEER
        <span className="seva-sidebar-card-cursor" aria-hidden>
          _
        </span>
      </p>

      <div className="seva-sidebar-card-bio">
        <p>I am a designer who also likes building things that feel simple, even when they aren&apos;t.</p>
        <p>Designing for better future.</p>
      </div>

      <div className="seva-sidebar-card-kicker seva-sidebar-card-kicker--spaced">
        <span className="seva-sidebar-card-kicker-label">FIND ME AT</span>
        <span className="seva-sidebar-card-kicker-bars" aria-hidden>
          ═══
        </span>
      </div>

      <ul className="seva-sidebar-card-links">
        <li>
          <a
            className="seva-sidebar-card-link"
            href={`mailto:${EMAIL}`}
            aria-label={`Email ${EMAIL}`}
            title={`Email — ${EMAIL}`}
          >
            <IconMail className="seva-sidebar-card-link-icon" />
          </a>
        </li>
        <li>
          <a
            className="seva-sidebar-card-link"
            href={LINKEDIN_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nilesh Suvarna on LinkedIn"
            title="LinkedIn — profile and experience"
          >
            <IconLinkedIn className="seva-sidebar-card-link-icon" />
          </a>
        </li>
        <li>
          <a
            className="seva-sidebar-card-link"
            href={RESUME_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open resume"
            title="Résumé — opens in Google Drive"
          >
            <IconDoc className="seva-sidebar-card-link-icon" />
          </a>
        </li>
      </ul>

      <div className="seva-sidebar-card-rule" aria-hidden />

      <div className="seva-sidebar-card-footer">
        <span>SYS.STATUS // STABLE</span>
        <span className="seva-sidebar-card-footer-nav" aria-hidden>
          [ &lt; .... &gt; ]
        </span>
      </div>
    </div>
  );
}
