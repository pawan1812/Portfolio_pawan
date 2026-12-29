import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HeroSection } from "../components/sections/HeroSection";
import { ApproachSection } from "../components/sections/ApproachSection";
import { WorkSection } from "../components/sections/WorkSection";
import { AboutSection } from "../components/sections/AboutSection";
import { PhilosophySection } from "../components/sections/PhilosophySection";
import { AtAGlanceSection } from "../components/sections/AtAGlanceSection";
import { ExperienceSection } from "../components/sections/ExperienceSection";
import { RecognitionSection } from "../components/sections/RecognitionSection";
import { SkillsSection } from "../components/sections/SkillsSection";
import { CertificationsSection } from "../components/sections/CertificationsSection";
import { ContactSection } from "../components/sections/ContactSection";

export const HomePage = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Pawan Selotkar — Full-Stack Developer & AI Builder";
  }, []);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const id = location.hash.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      });
    }
  }, [location.hash]);

  return (
    <>
      <HeroSection />
      <ApproachSection />
      <WorkSection />
      <AboutSection />
      <PhilosophySection />
      <AtAGlanceSection />
      <ExperienceSection />
      <RecognitionSection />
      <SkillsSection />
      <CertificationsSection />
      <ContactSection />
    </>
  );
};
