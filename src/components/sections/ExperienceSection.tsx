import { experienceEntries } from "../../data/experience";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export const ExperienceSection = () => {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="06"
            label="// EXPERIENCE"
            title="Where I've learned by doing."
            intro="Campus leadership and internships across software development, operations, and digital marketing."
            headingId="experience-heading"
          />
        </Reveal>

        <div className="timeline">
          {experienceEntries.map((entry, idx) => (
            <Reveal key={entry.id} delayMs={idx * 50}>
              <article className="timeline-item">
                <div className="timeline-date">
                  {entry.current && <span className="status-dot" aria-hidden="true" />}
                  <span>{entry.period}</span>
                  <span
                    className={`timeline-type-pill ${
                      entry.type === "leadership" ? "timeline-type-pill--leadership" : ""
                    }`}
                  >
                    {entry.type === "leadership" ? "Leadership" : "Internship"}
                  </span>
                </div>

                <div className="timeline-content">
                  <h3 className="timeline-role">{entry.role}</h3>
                  <p className="timeline-org">{entry.organization}</p>
                  <p className="timeline-desc">{entry.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
