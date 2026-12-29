import { Award } from "lucide-react";
import { achievements } from "../../data/achievements";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export const RecognitionSection = () => {
  return (
    <section id="recognition" className="section" aria-labelledby="recognition-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="07"
            label="// RECOGNITION"
            title="Milestones worth remembering."
            headingId="recognition-heading"
          />
        </Reveal>

        <div className="recognition-grid">
          {achievements.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article className="recognition-card">
                <div className="recognition-card__top">
                  <span className="recognition-card__award">
                    <Award size={15} aria-hidden="true" />
                    {item.award}
                  </span>
                  {item.year && <span className="mono-label">{item.year}</span>}
                </div>

                <div>
                  <h3 className="recognition-card__title">{item.event}</h3>
                  <p className="recognition-card__desc" style={{ marginTop: "10px" }}>
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
