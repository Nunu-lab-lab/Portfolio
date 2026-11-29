import SpringField from "../components/SpringField";

const HERO_CONTENT = {
  eyebrow: "FRONTEND DEVELOPER / OPEN TO OPPORTUNITIES",
  headline: ["I build", "thoughtful", "digital experiences."],
  description:
    "I turn ideas into functional, intuitive interfaces through clean code, thoughtful design, and attention to detail.",
  primaryAction: "Explore my work",
  secondaryAction: "Download CV",
  technologies: ["React", "JavaScript", "TypeScript"],
  scroll: "Scroll",
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B98CFF]";

function Hero() {
  const lastLine = HERO_CONTENT.headline.length - 1;

  return (
    <section id="home" className="relative flex min-h-svh flex-col pt-24">
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-4 md:px-8">
        {/* Main grid */}
        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-6">
          {/* Text */}
          <div className="lg:col-span-7">
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.06em] text-[#B98CFF]">
              {HERO_CONTENT.eyebrow}
            </p>

            <h1 className="text-[clamp(3rem,min(9vw,14vh),8rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-fg">
              {HERO_CONTENT.headline.map((line, index) => (
                <span
                  key={line}
                  className={`block ${index === lastLine ? "text-[#B98CFF]" : ""}`}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-8 max-w-[52ch] leading-relaxed text-[#A79FB8] md:text-[17px]">
              {HERO_CONTENT.description}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className={`inline-flex h-11 items-center justify-center bg-[#B98CFF] px-6 font-mono text-[11px] uppercase tracking-[0.06em] text-[#0D0B12] transition-opacity hover:opacity-90 ${focusRing}`}
              >
                {HERO_CONTENT.primaryAction}
              </a>
              <a
                href="/Nour_Mahmoud_Mekky_CV.pdf"
                download
                className={`inline-flex h-11 items-center justify-center border border-[#463D57] px-6 font-mono text-[11px] uppercase tracking-[0.06em] text-[#EEE9F7] transition-colors hover:border-[#B98CFF] ${focusRing}`}
              >
                {HERO_CONTENT.secondaryAction}
              </a>
            </div>
          </div>

          {/* Spring Field */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[5/4] w-full overflow-hidden border border-[#463D57] bg-[#14111A]">
              <SpringField />
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex items-center justify-between border-t border-[#2A2433] py-5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#6B6279] md:text-[11px]">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {HERO_CONTENT.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <a
            href="#projects"
            className="group flex items-center gap-2 transition-colors hover:text-fg"
          >
            {HERO_CONTENT.scroll}
            <span aria-hidden className="inline-block animate-bob text-signal">
              ↓
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;