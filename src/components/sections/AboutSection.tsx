import { profile } from "../../data/profile";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export const AboutSection = () => {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="03"
            label="// WHO I AM"
            title={profile.about.heading}
            headingId="about-heading"
          />
        </Reveal>

        <div className="about-grid">
          <Reveal>
            <div className="about-copy">
              {profile.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
              <p className="about-closing">{profile.about.closingLine}</p>

              <div className="education-strip" aria-label="Education">
                {profile.about.education.map((edu) => (
                  <div key={edu.degree} className="education-item">
                    <span className="mono-label" style={{ color: "var(--accent)" }}>
                      {edu.period}
                    </span>
                    <h3 className="education-item__degree">{edu.degree}</h3>
                    <p className="education-item__inst">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <figure className="about-portrait-frame">
              <img
                src={profile.portraits.about.src}
                alt={profile.portraits.about.alt}
                width={720}
                height={900}
                loading="lazy"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
