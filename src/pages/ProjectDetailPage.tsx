import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Code2, ExternalLink, IdCard } from "lucide-react";
import { getProjectBySlug, projects } from "../data/projects";
import { NotFoundPage } from "./NotFoundPage";

export const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (project) {
      document.title = `${project.title} — Pawan Selotkar`;
    }
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const isPrototype = project.status !== "Live";

  return (
    <article className="case-study" aria-labelledby="case-title">
      <div className="container">
        <Link to="/#work" className="case-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to selected work
        </Link>

        <div className="section-meta-row" style={{ marginBottom: "14px" }}>
          <span className="section-index">{project.number}</span>
          <span className="mono-label">{project.category.join(" · ")}</span>
          <span className="mono-label">· {project.year}</span>
          <span className="status-badge">
            <span
              className={`status-dot ${isPrototype ? "status-dot--prototype" : ""}`}
              aria-hidden="true"
            />
            {project.status}
          </span>
        </div>

        <h1
          id="case-title"
          style={{
            fontSize: "clamp(2.4rem, 6vw, 4.75rem)",
            fontWeight: 700,
            lineHeight: 0.96,
            maxWidth: "16ch",
          }}
        >
          {project.title}
        </h1>

        <p
          style={{
            marginTop: "18px",
            fontSize: "clamp(1.08rem, 1.4vw, 1.3rem)",
            lineHeight: 1.6,
            color: "var(--muted)",
            maxWidth: "66ch",
          }}
        >
          {project.description}
        </p>

        <div className="case-hero-media">
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.coverAlt}
              width={1600}
              height={900}
              loading="eager"
            />
          ) : (
            <div className="project-card__bespoke-preview" aria-label={project.coverAlt}>
              <span className="project-card__bespoke-badge">
                <IdCard size={15} aria-hidden="true" />
                Live Browser Utility
              </span>
              <div className="project-card__bespoke-mock">
                <div>
                  <p className="mono-label" style={{ color: "var(--accent)" }}>
                    Hacker House Goa
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                      fontWeight: 600,
                      marginTop: "6px",
                    }}
                  >
                    ID &amp; Project Card Generator
                  </p>
                </div>
                <span className="tag-pill">Deployed on Vercel</span>
              </div>
              <span className="mono-label">https://id-card-sigma-hazel.vercel.app/</span>
            </div>
          )}
        </div>

        <div className="case-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {project.safeguardNote && (
              <div className="case-safeguard" role="note">
                {project.safeguardNote}
              </div>
            )}

            <section className="case-section-block" aria-labelledby="case-problem">
              <h2 id="case-problem">Problem &amp; Context</h2>
              <p>{project.problem}</p>
            </section>

            <section className="case-section-block" aria-labelledby="case-approach">
              <h2 id="case-approach">Product Approach</h2>
              <p>{project.approach}</p>
            </section>

            <section className="case-section-block" aria-labelledby="case-features">
              <h2 id="case-features">Key Workflows &amp; Features</h2>
              <ul className="case-feature-list">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <section className="case-section-block" aria-labelledby="case-contribution">
              <h2 id="case-contribution">My Contribution</h2>
              <p>{project.contribution}</p>
            </section>

            <section className="case-section-block" aria-labelledby="case-arch">
              <h2 id="case-arch">Technical Architecture</h2>
              <p>{project.architecture}</p>
            </section>

            <section className="case-section-block" aria-labelledby="case-challenges">
              <h2 id="case-challenges">Challenges &amp; Decisions</h2>
              <p>{project.challenges}</p>
            </section>
          </div>

          <aside className="case-sidebar" aria-label="Project metadata and links">
            <div>
              <p className="mono-label" style={{ marginBottom: "10px" }}>
                Technology Stack
              </p>
              <ul className="skill-tags-wrap">
                {project.stack.map((item) => (
                  <li key={item} className="tag-pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  {project.liveLabel ?? "Open Live Demo"}
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              )}

              {!project.liveUrl && project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  <Code2 size={16} aria-hidden="true" />
                  View Source Code
                </a>
              )}
            </div>
          </aside>
        </div>

        <nav className="case-next-nav" aria-label="Next project">
          <div>
            <p className="mono-label">Next Project</p>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                fontWeight: 600,
                marginTop: "6px",
              }}
            >
              {nextProject.number} · {nextProject.title}
            </p>
          </div>

          <Link to={`/projects/${nextProject.slug}`} className="btn btn--secondary">
            Explore {nextProject.title}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </article>
  );
};
