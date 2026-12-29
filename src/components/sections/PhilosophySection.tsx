import { profile } from "../../data/profile";
import { Reveal } from "../ui/Reveal";

export const PhilosophySection = () => {
  return (
    <section id="philosophy" className="section" aria-labelledby="philosophy-heading">
      <div className="container">
        <Reveal>
          <div className="philosophy-block">
            <div className="section-meta-row">
              <span className="section-index">04</span>
              <span className="mono-label">// WHAT DRIVES THE WORK</span>
            </div>

            <h2 id="philosophy-heading" className="philosophy-statement">
              Technology matters when it makes something{" "}
              <span className="philosophy-statement__accent">
                easier, clearer, or more possible.
              </span>
            </h2>

            <p className="philosophy-supporting">{profile.philosophy.supporting}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
