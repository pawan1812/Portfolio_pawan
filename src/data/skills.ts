export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "development",
    title: "Development",
    items: [
      "C",
      "C++",
      "Python",
      "Java",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    id: "data-backend",
    title: "Data & Backend",
    items: [
      "SQL",
      "MongoDB",
      "Firebase",
      "Database Integration",
      "Backend Development",
      "Python Automation",
    ],
  },
  {
    id: "ai-workflows",
    title: "AI & Intelligent Workflows",
    items: [
      "Generative AI",
      "Prompt Engineering",
      "AI Agents",
      "NLP Fundamentals",
      "AI-Assisted Development",
      "Model / API Integration",
    ],
  },
  {
    id: "tools-platforms",
    title: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "Power BI",
      "Microsoft Excel",
      "Microsoft Office",
      "Vercel",
      "Hugging Face",
    ],
  },
];
