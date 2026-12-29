export type CertificationCategory = "All" | "AI & Data" | "Development & Cloud" | "Programs & Hackathons";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificationCategory, "All">;
  details?: string;
};

export const certifications: Certification[] = [
  {
    id: "oracle-ai-foundations",
    title: "AI Foundations Associate",
    issuer: "Oracle",
    date: "2025",
    category: "AI & Data",
    details: "Foundational concepts in artificial intelligence, machine learning, and generative AI systems.",
  },
  {
    id: "skill-nation-power-bi",
    title: "AI Dashboards Using Microsoft Power BI",
    issuer: "Skill Nation",
    date: "2025",
    category: "AI & Data",
    details: "Interactive reporting, data modeling, and AI-assisted dashboard workflows in Microsoft Power BI.",
  },
  {
    id: "it-networkz-ai-python",
    title: "AI Using Python",
    issuer: "IT-NetworkZ",
    date: "March 2026",
    category: "AI & Data",
    details: "Practical AI workflows and model integration using Python.",
  },
  {
    id: "oneroadmap-python",
    title: "Python",
    issuer: "OneRoadmap",
    date: "August 2026",
    category: "Development & Cloud",
  },
  {
    id: "oneroadmap-data-analyst",
    title: "Data Analyst",
    issuer: "OneRoadmap",
    date: "July 2026",
    category: "AI & Data",
  },
  {
    id: "mckinsey-forward",
    title: "McKinsey.org Forward Program",
    issuer: "McKinsey & Company",
    date: "December 2025",
    category: "Programs & Hackathons",
    details: "Structured problem solving, communication, and digital adaptability program.",
  },
  {
    id: "deloitte-cyber-forage",
    title: "Deloitte Australia — Cyber Job Simulation",
    issuer: "Forage",
    date: "August 2025",
    category: "Programs & Hackathons",
  },
  {
    id: "daimsr-fullstack-fundamental",
    title: "Full Stack Fundamental",
    issuer: "DAIMSR",
    date: "2025",
    category: "Development & Cloud",
  },
  {
    id: "sapalogy-salesforce",
    title: "Salesforce",
    issuer: "Sapalogy",
    date: "2024",
    category: "Development & Cloud",
  },
  {
    id: "learncode-web-dev",
    title: "Web Development for Beginners",
    issuer: "LearnCode.academy",
    date: "2023",
    category: "Development & Cloud",
  },
  {
    id: "daimsr-digital-marketing",
    title: "Digital & Social Media Marketing",
    issuer: "DAIMSR",
    date: "2023",
    category: "Programs & Hackathons",
  },
  {
    id: "mkcl-adcs-it",
    title: "Advanced Diploma in Computer Software + IT (ADCS+IT)",
    issuer: "MKCL / Proper Institute",
    date: "April 2023",
    category: "Development & Cloud",
  },
  {
    id: "proper-advance-excel",
    title: "Advance Excel",
    issuer: "Proper Institute",
    date: "2023",
    category: "AI & Data",
  },
  {
    id: "unstop-ai-product-hackathon",
    title: "AI Product Hackathon (Participation)",
    issuer: "Unstop",
    date: "November 2026",
    category: "Programs & Hackathons",
  },
  {
    id: "unstop-data-analytics-hackathon",
    title: "Data Analytics Hackathon",
    issuer: "Unstop",
    date: "October 2026",
    category: "Programs & Hackathons",
  },
  {
    id: "unstop-think-tank",
    title: "Think Tank: The Deal Room",
    issuer: "Unstop",
    date: "September 2026",
    category: "Programs & Hackathons",
  },
];
