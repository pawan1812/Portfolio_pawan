import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";

export const SiteFooter = () => {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-identity">
          <img
            src={profile.portraits.hero.src}
            alt={profile.name}
            width={40}
            height={40}
            className="footer-avatar"
            loading="lazy"
          />
          <div>
            <p style={{ fontSize: "0.92rem", color: "var(--text)" }}>
              © {currentYear} {profile.name}. Designed and built with care.
            </p>
            <p className="mono-label" style={{ marginTop: "2px" }}>
              {profile.shortLocation}
            </p>
          </div>
        </div>

        <div className="footer-links">
          <a href={`mailto:${profile.social.email}`}>Email</a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={profile.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            Top
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
