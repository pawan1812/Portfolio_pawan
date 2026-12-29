import { Link } from "react-router-dom";
import { ArrowUpRight, Code2, ExternalLink, IdCard } from "lucide-react";
import type { Project } from "../../data/projects";

type ProjectCardProps = {
  project: Project;
  featuredLayout?: boolean;
};

export const ProjectCard = ({ project, featuredLayout = false }: ProjectCardProps) => {
  const isPrototype = project.status !== "Live";

  return (
    <article className={`project-card ${featuredLayout ? "project-card--featured" : ""}`}>
      <Link
        to={`/projects/${project.slug}`}
        className="project-card__media"
        aria-label={`View ${project.title} case study`}
      >
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.coverAlt}
            width={1280}
            height={800}
            loading="lazy"
          />
        ) : (
          <div className="project-card__bespoke-preview" aria-label={project.coverAlt}>
            <span className="project-card__bespoke-badge">
              <IdCard size={14} aria-hidden="true" />
              Live Web Utility
            </span>
            <div className="project-card__bespoke-mock">
              <div>
                <p className="mono-label" style={{ color: "var(--accent)" }}>
                  Hacker House Goa
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    fontWeight: 600,
                    marginTop: "4px",
                  }}
                >
                  ID &amp; Project Card Generator
                </p>
              </div>
              <span className="tag-pill">Vercel App</span>
            </div>
            <span className="mono-label">id-card-sigma-hazel.vercel.app</span>
          </div>
        )}
      </Link>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="mono-label">
            {project.number} / {project.category.join(" · ")}
          </span>
          <span className="status-badge">
            <span
              className={`status-dot ${isPrototype ? "status-dot--prototype" : ""}`}
              aria-hidden="true"
            />
            {project.status}
          </span>
        </div>

        <div>
          <h3 className="project-card__title">
            <Link to={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="project-card__subtitle">{project.subtitle}</p>
        </div>

        <p className="project-card__summary">{project.summary}</p>

        <ul className="project-card__tags" aria-label={`${project.title} technologies`}>
          {project.featuredTags.slice(0, 4).map((tag) => (
            <li key={tag} className="tag-pill">
              {tag}
            </li>
          ))}
        </ul>

        <div className="project-card__actions">
          <Link to={`/projects/${project.slug}`} className="project-link-inline">
            View project
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>

          <div className="project-external-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-inline"
                aria-label={`${project.title} live link (opens in new tab)`}
              >
                Live
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {!project.liveUrl && project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-inline"
                aria-label={`${project.title} source code on GitHub (opens in new tab)`}
              >
                Code
                <Code2 size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
