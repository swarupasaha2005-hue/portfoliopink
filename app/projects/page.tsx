import type { Metadata } from "next";
import ProjectsNav from "@/components/projects/ProjectsNav";
import ProjectCardLarge from "@/components/projects/ProjectCardLarge";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects — Swarupa Saha",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#F4DCE5]">
      <ProjectsNav />

      <div className="w-full px-6 pb-24 sm:px-9">
        <h1 className="font-display text-6xl font-bold lowercase tracking-tight text-[#A95F7B] sm:text-8xl">
          projects
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-x-9 gap-y-16 sm:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCardLarge
              key={project.name}
              name={project.name}
              tag={project.tag}
              image={project.image}
              repoUrl={project.repoUrl}
              index={i}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
