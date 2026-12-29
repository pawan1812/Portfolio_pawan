import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";

export const HeroSection = () => {
  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section id="home" className="hero-section section section--first" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.eyebrow}</span>
            </div>

            <h1 id="hero-title" className="hero-headline">
              {profile.heroHeadline}
            </h1>

            <p className="hero-role">{profile.roleLine}</p>

            <p className="hero-summary">{profile.heroSummary}</p>

            <div className="hero-ctas">
              <a
                href="#work"
                className="btn btn--primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("work");
                }}
              >
                Explore My Work
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="btn btn--secondary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
              >
                Let&apos;s Connect
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-meta-rail">
              <span className="mono-label">{profile.location}</span>
              <span className="mono-label">{profile.academicLine}</span>
              <span className="mono-label">{profile.availability}</span>
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <figure className="hero-portrait-frame">
              <img
                src={profile.portraits.hero.src}
                alt={profile.portraits.hero.alt}
                width={800}
                height={1000}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
              />
              <figcaption className="hero-portrait-caption">
                <span className="mono-label" style={{ color: "var(--text)" }}>
                  {profile.name}
                </span>
                <span className="mono-label" style={{ color: "var(--accent)" }}>
                  Builder · India
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <a
          href="#approach"
          className="hero-scroll-cue"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("approach");
          }}
        >
          <ArrowDown size={14} aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>
      </div>
    </section>
  );
};
