"use client";

import { projects } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto w-full max-w-5xl border-t border-line/15 px-6 py-20 sm:px-10">
      <h2 className="mb-6 font-display text-sm uppercase tracking-widest text-muted">
        Projects
      </h2>
      <div>
        {projects.map((project, i) => (
          <ProjectCard key={project.name} index={i} {...project} />
        ))}
      </div>
    </section>
  );
}
