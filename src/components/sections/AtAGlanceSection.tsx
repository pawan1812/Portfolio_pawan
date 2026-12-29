import { profile } from "../../data/profile";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export const AtAGlanceSection = () => {
  return (
    <section id="at-a-glance" className="section" aria-labelledby="glance-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="05"
            label="// AT A GLANCE"
            title="A little context."
            headingId="glance-heading"
          />
        </Reveal>

        <Reveal>
          <div className="glance-grid">
            {profile.atAGlance.map((item) => (
              <div key={item.label} className="glance-card">
                <span className="mono-label" style={{ color: "var(--accent)" }}>
                  {item.label}
                </span>
                <p className="glance-card__value">{item.value}</p>
                <p className="glance-card__detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
