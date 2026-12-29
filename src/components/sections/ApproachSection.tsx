import { profile } from "../../data/profile";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export const ApproachSection = () => {
  return (
    <section id="approach" className="section" aria-labelledby="approach-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="01"
            label="// APPROACH"
            title="From problem to product."
            intro="A practical process keeps the work focused—from understanding what matters to shipping something people can use."
            headingId="approach-heading"
          />
        </Reveal>

        <div className="approach-grid">
          {profile.approach.map((phase, idx) => (
            <Reveal key={phase.step} delayMs={idx * 70}>
              <article className="approach-card">
                <div className="approach-card__header">
                  <span className="approach-card__num">{phase.step}</span>
                  <span className="mono-label" style={{ color: "var(--accent)" }}>
                    Phase {phase.step}
                  </span>
                </div>
                <h3 className="approach-card__title">{phase.title}</h3>
                <p className="approach-card__desc">{phase.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
