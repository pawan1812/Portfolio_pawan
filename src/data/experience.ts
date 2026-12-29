export type ExperienceEntry = {
  id: string;
  type: "leadership" | "internship";
  organization: string;
  role: string;
  period: string;
  current?: boolean;
  description: string;
  highlights?: string[];
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "iicc-president",
    type: "leadership",
    organization: "Inter Institutional Computer Centre (IICC), RTM Nagpur University",
    role: "President",
    period: "Oct 2025 – Present",
    current: true,
    description:
      "Contribute to student technical initiatives, coordination, communication, and execution of campus activities.",
  },
  {
    id: "cognizen",
    type: "internship",
    organization: "CogniZen Innovations",
    role: "Marketing & HR Intern",
    period: "May 2025 – July 2025",
    description:
      "Supported marketing and HR-related work, coordination, and operational tasks in a professional team environment.",
  },
  {
    id: "ambe-ai",
    type: "internship",
    organization: "Ambe AI Tech. Pvt. Ltd.",
    role: "Project Development Intern",
    period: "March 2025 – April 2025",
    description:
      "Worked on project development using Python and application workflows. The internship provided practical exposure to software implementation and collaborative development.",
  },
  {
    id: "growthacad",
    type: "internship",
    organization: "GrowthAcad",
    role: "Digital & Social Media Marketing Intern",
    period: "March 2024",
    description:
      "Supported digital and social media marketing activities and gained exposure to content and audience analysis.",
  },
];
