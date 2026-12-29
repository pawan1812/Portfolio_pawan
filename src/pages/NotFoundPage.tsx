import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export const NotFoundPage = () => {
  useEffect(() => {
    document.title = "Page Not Found — Pawan Selotkar";
  }, []);

  return (
    <section
      className="case-study"
      style={{ minHeight: "72svh", display: "flex", alignItems: "center" }}
      aria-labelledby="not-found-heading"
    >
      <div className="container">
        <div className="section-meta-row" style={{ marginBottom: "16px" }}>
          <span className="section-index">404</span>
          <span className="mono-label">// PAGE NOT FOUND</span>
        </div>

        <h1
          id="not-found-heading"
          style={{
            fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
            fontWeight: 700,
            lineHeight: 0.98,
            maxWidth: "16ch",
            marginBottom: "18px",
          }}
        >
          That route doesn&apos;t exist.
        </h1>

        <p className="section-intro" style={{ marginBottom: "28px" }}>
          The project or page you requested may have moved. Head back to the main portfolio to explore selected work.
        </p>

        <Link to="/" className="btn btn--primary">
          <ArrowLeft size={16} aria-hidden="true" />
          Return to Portfolio
        </Link>
      </div>
    </section>
  );
};
