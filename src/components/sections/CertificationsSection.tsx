import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  certifications,
  type CertificationCategory,
} from "../../data/certifications";
import { Reveal } from "../ui/Reveal";

const CATEGORIES: CertificationCategory[] = [
  "All",
  "AI & Data",
  "Development & Cloud",
  "Programs & Hackathons",
];

const INITIAL_VISIBLE = 6;

export const CertificationsSection = () => {
  const [category, setCategory] = useState<CertificationCategory>("All");
  const [showAll, setShowAll] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered =
    category === "All"
      ? certifications
      : certifications.filter((item) => item.category === category);

  const displayed = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hasMore = filtered.length > INITIAL_VISIBLE;

  return (
    <section
      id="certifications"
      className="section"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-heading-block section-heading-block--split">
            <div>
              <div className="section-meta-row" style={{ marginBottom: "14px" }}>
                <span className="section-index">08B</span>
                <span className="mono-label">// CERTIFICATIONS &amp; LEARNING</span>
              </div>
              <h2 id="certifications-heading" className="section-title">
                Continuous learning &amp; credentials.
              </h2>
            </div>
            <p className="section-intro">
              Verified courses, simulations, and hackathon credentials across AI, data analytics, and software foundations.
            </p>
          </div>
        </Reveal>

        <div className="filter-tabs" role="group" aria-label="Filter certifications">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className="filter-tab"
              aria-pressed={category === cat}
              onClick={() => {
                setCategory(cat);
                setShowAll(false);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <ul className="cert-list">
          {displayed.map((cert) => {
            const isExpanded = expandedId === cert.id;
            const hasDetails = Boolean(cert.details);
            return (
              <li key={cert.id} className="cert-row">
                <button
                  type="button"
                  className="cert-row__trigger"
                  aria-expanded={hasDetails ? isExpanded : undefined}
                  onClick={() => {
                    if (!hasDetails) return;
                    setExpandedId((prev) => (prev === cert.id ? null : cert.id));
                  }}
                  style={{ cursor: hasDetails ? "pointer" : "default" }}
                >
                  <span className="cert-row__main">
                    <span className="cert-row__title">{cert.title}</span>
                    <span className="cert-row__meta">
                      <span>{cert.issuer}</span>
                      <span>·</span>
                      <span>{cert.date}</span>
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                    <span className="tag-pill">{cert.category}</span>
                    {hasDetails &&
                      (isExpanded ? (
                        <ChevronUp size={16} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={16} aria-hidden="true" />
                      ))}
                  </span>
                </button>
                {hasDetails && isExpanded && (
                  <p className="cert-row__panel">{cert.details}</p>
                )}
              </li>
            );
          })}
        </ul>

        {hasMore && (
          <div className="cert-toggle-wrap">
            <button
              type="button"
              className="btn btn--secondary"
              aria-expanded={showAll}
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? "Show fewer certifications"
                : `Show all ${filtered.length} certifications`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
