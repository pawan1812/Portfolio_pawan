import { projects } from "../../data/projects";
import { ProjectCard } from "../projects/ProjectCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export const WorkSection = () => {
  const featuredProjects = projects.filter((p) => p.featured);
  const gridProjects = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="02"
            label="// SELECTED WORK"
            title="A few things I've built."
            intro="A selection of projects exploring AI, full-stack development, automation, and products designed around real-world needs."
            headingId="work-heading"
          />
        </Reveal>

        <div className="work-featured-list">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.slug} delayMs={idx * 60}>
              <ProjectCard project={project} featuredLayout />
            </Reveal>
          ))}
        </div>

        <div className="work-grid">
          {gridProjects.map((project, idx) => (
            <Reveal key={project.slug} delayMs={(idx % 2) * 70}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
