const ABOUT_CONTENT = {
  heading: ["A little", "about me."],
  paragraphs: [
    "I'm a developer with a curiosity for how things work, from the details of an interface to the logic behind it.",
    "Alongside my journey in software development, I'm studying dentistry, a field where precision and attention to detail are essential. Working with something as small and complex as a tooth has taught me to appreciate the little things, approach problems carefully, and understand how individual details contribute to the bigger picture.",
    "I enjoy building functional, thoughtful experiences, solving problems, and exploring the engineering behind the tools we use. I'm always looking to learn something new and challenge myself with projects that take me beyond what I already know.",
  ],
  currently: ["Finishing Recall", "Building Unsplash Collector", "Polishing this portfolio"],
  facts: [
    { label: "Based in", value: "Egypt" },
    { label: "Studying", value: "Dentistry" },
    { label: "Focus", value: "Frontend, TypeScript" },
    { label: "Approach", value: "Detail-oriented" },
    { label: "Also", value: "Drawing & 3D modeling" },
    { label: "Status", value: "Open to roles" },
  ],
  portrait: {
    src: "/Picture.jpeg",
    alt: "Portrait of Nour",
    caption: "Fig. 01",
  },
};

function About() {
  return (
    <section id="about" className="mt-24 pb-24 md:mt-32 md:pb-32">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8">
        <div className="mb-12 flex items-center justify-between border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.06em]">
          <span className="text-fg-muted">03 / About</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Portrait */}
          <div className="lg:col-span-4">
            <figure className="lg:sticky lg:top-28">
              <div className="relative aspect-[3/4] overflow-hidden border border-line-strong bg-surface">
                <img
                  src={ABOUT_CONTENT.portrait.src}
                  alt={ABOUT_CONTENT.portrait.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
                {/* Corner marks */}
                <span aria-hidden className="absolute left-2 top-2 h-3 w-3 border-l border-t border-signal" />
                <span aria-hidden className="absolute right-2 top-2 h-3 w-3 border-r border-t border-signal" />
                <span aria-hidden className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-signal" />
                <span aria-hidden className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-signal" />
              </div>
              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.06em] text-fg-dim">
                {ABOUT_CONTENT.portrait.caption}
              </figcaption>
            </figure>
          </div>

          {/* Text */}
          <div className="lg:col-span-8 lg:pl-8">
            <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
              <span className="block">{ABOUT_CONTENT.heading[0]}</span>
              <span className="block text-signal">{ABOUT_CONTENT.heading[1]}</span>
            </h2>

            <div className="mt-8 max-w-[62ch] space-y-5 text-base leading-relaxed text-fg-muted md:text-[17px]">
              {ABOUT_CONTENT.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* Currently */}
            <div className="mt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-dim">
                Currently
              </p>
              <ul className="mt-3 space-y-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-fg-muted">
                {ABOUT_CONTENT.currently.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="text-signal">&gt;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Facts grid */}
            <dl className="mt-12 grid grid-cols-2 border-l border-t border-line md:grid-cols-3">
              {ABOUT_CONTENT.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-b border-r border-line bg-surface p-4 transition-colors hover:bg-raised md:p-5"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-fg-dim">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-base text-fg md:text-lg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
