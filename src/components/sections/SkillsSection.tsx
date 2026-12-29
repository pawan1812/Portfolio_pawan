import { useState } from "react";
import { skillGroups } from "../../data/skills";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export const SkillsSection = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>("all");

  const visibleGroups =
    selectedGroup === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedGroup);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            number="08"
            label="// TOOLKIT"
            title="Tools I use to bring ideas to life."
            headingId="skills-heading"
          />
        </Reveal>

        <div className="filter-tabs" role="group" aria-label="Filter toolkit by category">
          <button
            type="button"
            className="filter-tab"
            aria-pressed={selectedGroup === "all"}
            onClick={() => setSelectedGroup("all")}
          >
            All
          </button>
          {skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              className="filter-tab"
              aria-pressed={selectedGroup === group.id}
              onClick={() => setSelectedGroup(group.id)}
            >
              {group.title}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group) => (
            <article key={group.id} className="skill-group-card">
              <h3 className="skill-group-card__title">{group.title}</h3>
              <ul className="skill-tags-wrap" aria-label={group.title}>
                {group.items.map((skill) => (
                  <li key={skill} className="tag-pill">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
