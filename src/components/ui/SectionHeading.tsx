type SectionHeadingProps = {
  number: string;
  label: string;
  title: string;
  intro?: string;
  headingId: string;
};

export const SectionHeading = ({
  number,
  label,
  title,
  intro,
  headingId,
}: SectionHeadingProps) => {
  return (
    <div className={`section-heading-block ${intro ? "section-heading-block--split" : ""}`}>
      <div>
        <div className="section-meta-row" style={{ marginBottom: "14px" }}>
          <span className="section-index">{number}</span>
          <span className="mono-label">{label}</span>
        </div>
        <h2 id={headingId} className="section-title">
          {title}
        </h2>
      </div>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
};
