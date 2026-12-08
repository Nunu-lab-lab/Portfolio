import { useState } from "react";

const CONTACT_CONTENT = {
  heading: "Let's talk.",
  description:
    "Open to junior frontend and full-stack roles. The fastest way to reach me is WhatsApp.",
  email: "nour.m.mahmoud.mekky@gmail.com",
  whatsappDisplay: "+20 102 557 9748",
  whatsappLink:
    "https://wa.me/201025579748?text=" +
    encodeURIComponent("Hi Nour, I saw your portfolio and I'd like to talk."),
  cvHref: "/Nour_Mohamed_Mekky_CV.pdf",
  marquee: "LET'S BUILD",
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONTENT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${CONTACT_CONTENT.email}`;
    }
  };

  return (
    <section id="contact" className="mt-24 md:mt-32">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8">
        <div className="mb-12 flex items-center justify-between border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.06em]">
          <span className="text-fg-muted">04 / Contact</span>
        </div>

        <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          {CONTACT_CONTENT.heading}
        </h2>
        <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-fg-muted md:text-[17px]">
          {CONTACT_CONTENT.description}
        </p>

        <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
          {/* WhatsApp */}
          <div className="flex flex-col bg-surface p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-dim">
              WhatsApp
            </p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Message me
            </h3>
            <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.06em] text-fg-muted">
              {CONTACT_CONTENT.whatsappDisplay}
            </p>
            <a
              href={CONTACT_CONTENT.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex h-11 w-full items-center justify-center bg-signal px-6 font-mono text-[11px] uppercase tracking-[0.06em] text-base transition-opacity hover:opacity-90 sm:w-fit ${focusRing}`}
            >
              Open WhatsApp
            </a>
          </div>

          {/* CV */}
          <div className="flex flex-col bg-surface p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-dim">
              Curriculum vitae
            </p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Download my CV
            </h3>
            <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.06em] text-fg-muted">
              PDF
            </p>
            <a
              href={CONTACT_CONTENT.cvHref}
              download
              className={`mt-8 inline-flex h-11 w-full items-center justify-center border border-line-strong px-6 font-mono text-[11px] uppercase tracking-[0.06em] text-fg transition-colors hover:border-signal sm:w-fit ${focusRing}`}
            >
              Download PDF
            </a>
          </div>

          {/* Email row */}
          <div className="flex flex-col items-start justify-between gap-4 bg-surface p-6 sm:flex-row sm:items-center md:col-span-2 md:p-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-dim">
                Email
              </p>
              <a
                href={`mailto:${CONTACT_CONTENT.email}`}
                className={`mt-2 block break-all text-lg text-fg transition-colors hover:text-signal md:text-2xl ${focusRing}`}
              >
                {CONTACT_CONTENT.email}
              </a>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className={`h-11 shrink-0 border border-line-strong px-6 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors hover:border-signal ${
                copied ? "text-signal" : "text-fg"
              } ${focusRing}`}
            >
              {copied ? "Copied ✓" : "Copy email"}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Email copied to clipboard" : ""}
            </span>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div
        aria-hidden
        className="mt-24 overflow-hidden border-y border-line py-6 md:mt-32"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap [animation-direction:reverse]">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="px-6 font-display text-[clamp(3rem,10vw,8rem)] font-semibold leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_var(--color-line-strong)]"
                >
                  {CONTACT_CONTENT.marquee}
                  <span className="ml-12 text-signal [-webkit-text-stroke:0]">→</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-4 py-8 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-dim md:px-8">
        <span>© {new Date().getFullYear()} Nour Mekky</span>
        <a href="#home" className={`transition-colors hover:text-fg ${focusRing}`}>
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}

export default Contact;
