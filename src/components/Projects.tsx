import { projectsData } from "@/data/projects";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <h2 className="text-xl font-bold tracking-tight text-slate-200 sm:text-2xl mb-4 relative z-20">Projects</h2>
      {([
        { category: "software", title: "Software Projects" },
        { category: "hardware", title: "Hardware Projects" },
      ] as const).map(({ category, title }) => (
        <div key={category} className="mt-8">
          <h3 className="mb-6 text-lg font-semibold tracking-tight text-slate-200">{title}</h3>
          <div className="group/list">
            {projectsData.filter((project) => project.category === category).map((project) => (
              <ProjectCard key={project.name} {...project} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Projects;
