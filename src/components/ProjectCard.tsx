import type { Project } from "../data/projects";
import ProjectMedia from "./ProjectMedia";

type Props = { project: Project; index: number };

function ProjectCard({ project, index }: Props) {
  const flip = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");
  const isLive = project.status === "Live";

  return (
    <article className="grid items-center gap-8 border border-line bg-surface p-4 transition-colors hover:border-line-strong md:p-6 lg:grid-cols-12 lg:gap-12">
      {/* Demo / screenshot */}
      <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
        <div className="relative aspect-[16/10] overflow-hidden border border-line bg-raised">
          <ProjectMedia
            video={project.video}
            poster={project.poster}
            image={project.image}
            alt={project.imageAlt}
          />
        </div>
      </div>

      {/* Text */}
      <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
        <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.06em]">
          <span className="text-fg-dim">
            Build {number} · {project.kind}
          </span>
          <span
            className={`border px-2 py-0.5 ${
              isLive
                ? "border-signal text-signal"
                : "border-line-strong text-fg-muted"
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">
          {project.title}
        </h3>
        <p className="mt-3 max-w-[52ch] text-fg-muted">{project.summary}</p>

        {/* The hardest problem */}
        <div className="mt-6 border-l-2 border-warn pl-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-warn">
            The hardest problem
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-fg">
            {project.problem}
          </p>
        </div>

        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-dim">
          Constraint: <span className="text-fg-muted">{project.constraint}</span>
        </p>

        <ul className="mt-4 space-y-1.5 text-[15px] text-fg-muted">
          {project.solved.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden className="text-signal">–</span>
              {item}
            </li>
          ))}
        </ul>

        {/* Tags */}
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-fg-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* Links */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.06em]">
          <a
            href={`/projects/${project.slug}`}
            className="group inline-flex items-center gap-2 text-signal"
          >
            View details
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </a>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg-muted transition-colors hover:text-fg"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
