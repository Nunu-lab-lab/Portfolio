import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="mt-24 pb-24 md:mt-32 md:pb-32">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8">
        <div className="mb-12 flex items-center justify-between border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.06em]">
          <h2 className="font-mono text-[11px] font-normal text-fg-muted">
            02 / Projects
          </h2>
          <span className="text-fg-dim">{PROJECTS.length} builds</span>
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
