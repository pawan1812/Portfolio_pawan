export type ProjectStatus = "Live" | "Working Prototype" | "Prototype" | "In Progress";

export type Project = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string[];
  year: string;
  summary: string;
  description: string;
  status: ProjectStatus;
  stack: string[];
  featuredTags: string[];
  coverImage?: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
  liveUrl?: string;
  liveLabel?: string;
  repositoryUrl?: string;
  featured: boolean;
  problem: string;
  approach: string;
  features: string[];
  contribution: string;
  architecture: string;
  challenges: string;
  safeguardNote?: string;
};

export const projects: Project[] = [
  {
    slug: "khethisaathi",
    number: "01",
    title: "KhetiSaathi",
    subtitle: "AI-powered smart farming assistant",
    category: ["AI", "AgriTech", "Full-Stack Product"],
    year: "2026",
    summary:
      "Agricultural decision support bringing crop guidance, weather radar, APMC mandi rates, and multilingual voice interaction into one farmer-focused platform.",
    description:
      "KhetiSaathi brings practical agricultural information and digital farming tools into one farmer-focused platform. It is designed to make crop guidance, weather information, market awareness, and farm planning easier to access, with multilingual and voice-oriented experiences.",
    status: "Working Prototype",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Firebase",
      "Gemini API",
      "DeepSeek",
      "Groq",
      "Weather & Agri APIs",
    ],
    featuredTags: ["NEXT.JS", "REACT", "FIREBASE", "GENERATIVE AI"],
    coverImage: "/images/KhetiSaathi%20Project.png",
    coverAlt: "KhetiSaathi web platform showing farm profit forecast, live APMC mandi rates, and AI agronomist insights",
    gallery: [
      {
        src: "/images/KhetiSaathi%20Project.png",
        alt: "KhetiSaathi home dashboard with APMC mandi ticker, Open-Meteo weather integration, and AI agronomist card",
      },
    ],
    liveUrl: "https://khethisaathi.vercel.app/",
    liveLabel: "Visit Live App",
    featured: true,
    problem:
      "Agricultural information—local APMC mandi prices, hyper-local weather updates, fertilizer planning, and government scheme awareness—is fragmented across disconnected portals and often hard to navigate in regional languages.",
    approach:
      "Consolidated market rates, weather data, soil and crop-stage guidance, and conversational AI assistance into a single responsive interface with English, Hindi, and Marathi support plus voice-oriented workflows.",
    features: [
      "AI farming assistant for practical agricultural guidance",
      "Crop photograph analysis for possible issue identification",
      "Weather updates and rainfall information via Open-Meteo",
      "APMC mandi and regional market-price awareness",
      "Soil information, crop-stage guidance, and NPK fertilizer tools",
      "Nano-fertilizer comparison and government scheme / DBT info",
      "Voice interaction, audio read-aloud, and EN / HI / MR language support",
    ],
    contribution:
      "Designed and built the full-stack Next.js and React application, Firebase backend integration, multi-model AI routing (Gemini, DeepSeek, Groq), and multilingual interface.",
    architecture:
      "Next.js and React frontend styled with Tailwind CSS, backed by Firebase for authentication and persistence, connecting external weather and market feeds with LLM inference APIs.",
    challenges:
      "Balancing rich agricultural workflows—from calculators to voice read-aloud—while keeping the interface readable and low-friction across mobile screens and multiple regional languages.",
  },
  {
    slug: "carecircle",
    number: "02",
    title: "CareCircle",
    subtitle: "AI-powered elderly care assistant",
    category: ["AI", "Health-Tech Concept", "Full-Stack"],
    year: "2026",
    summary:
      "Shared care platform connecting elderly parents and family caregivers with medication tracking, SOS alerts, real-time sync, and informational AI assistance.",
    description:
      "CareCircle is designed to make elderly care more connected through dedicated experiences for elderly users and caregivers. The platform brings together medication support, emergency assistance, health tracking, and AI-assisted information in one application.",
    status: "Live",
    stack: [
      "React",
      "Material UI",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Groq LLM",
      "Socket.IO",
      "Twilio",
      "Recharts",
    ],
    featuredTags: ["REACT", "NODE.JS", "SOCKET.IO", "GROQ LLM"],
    coverImage: "/images/CareCircle.png",
    coverAlt: "CareCircle shared elder care interface displaying morning medication schedule and family sync status",
    gallery: [
      {
        src: "/images/CareCircle.png",
        alt: "CareCircle landing view featuring routine medication tracking and one-tap confirmation demo",
      },
    ],
    liveUrl: "https://care-circle-beta.vercel.app/",
    liveLabel: "Open Live Demo",
    featured: true,
    problem:
      "Families caring for aging parents often coordinate medications, daily check-ins, and urgent alerts across fragmented chat threads, while complex portals create friction for elderly users.",
    approach:
      "Built separate, purpose-fit experiences: a calm, high-contrast, low-friction view for elderly users alongside a live caregiver dashboard for schedules, alerts, and health summaries.",
    features: [
      "Separate caregiver and elderly-user dashboards",
      "Medication management, routine schedules, and reminders",
      "Emergency SOS alert workflows",
      "Health monitoring and progress charts via Recharts",
      "AI-powered medicine information chatbot and voice-enabled help",
      "Real-time family notifications powered by Socket.IO and Twilio",
    ],
    contribution:
      "Developed the full-stack React + Node.js/Express application, JWT role flows, Socket.IO live sync, notification pipelines, and accessible UI typography.",
    architecture:
      "React and Material UI client communicating with an Express REST + Socket.IO server, MongoDB database, JWT auth, Twilio messaging, and Groq LLM for informational queries.",
    challenges:
      "Designing a genuinely dignified, zero-clutter interface for elderly users—large tap targets and clear typography—while keeping real-time state synchronized for caregivers.",
    safeguardNote:
      "Note: CareCircle's AI medicine assistant provides general informational assistance only and is not a replacement for doctors or professional medical advice.",
  },
  {
    slug: "nexora",
    number: "03",
    title: "Nexora",
    subtitle: "AI-powered legal services platform",
    category: ["AI", "Legal-Tech", "Full-Stack"],
    year: "2025",
    summary:
      "Role-based legal services application combining AI-assisted case classification, advocate matching, and structured dashboards for clients, advocates, and admins.",
    description:
      "Nexora explores how AI can make legal information and service workflows easier to navigate. It brings together role-based experiences for clients, advocates, and administrators, with AI-assisted legal queries and structured case-related workflows.",
    status: "Live",
    stack: ["React", "TypeScript", "Node.js", "MongoDB Atlas", "DeepSeek AI"],
    featuredTags: ["REACT", "NODE.JS", "MONGODB", "DEEPSEEK AI"],
    coverImage: "/images/project-1.png",
    coverAlt: "Nexora AI legal platform interface showing case classification and advocate matching cards",
    gallery: [
      {
        src: "/images/project-1.png",
        alt: "Nexora legal platform hero and AI case analysis preview",
      },
    ],
    liveUrl: "https://nexora-olive.vercel.app/",
    liveLabel: "Visit Live App",
    featured: false,
    problem:
      "People seeking legal help often struggle to categorize their issue, gauge urgency, or locate an advocate suited to their specific matter.",
    approach:
      "Structured a multi-role platform where clients submit case context for AI-assisted classification and receive tailored advocate recommendations, while advocates and admins manage workflows from dedicated panels.",
    features: [
      "Client, advocate, and administrator panels",
      "AI-assisted legal query handling and case classification",
      "Urgency detection and legal-resource recommendations",
      "Database-backed case and matching workflows",
    ],
    contribution:
      "Built the role-based frontend, API integration with DeepSeek AI for structured case classification, and MongoDB-backed persistence.",
    architecture:
      "React frontend connected to Node.js backend endpoints, MongoDB Atlas collections for users and cases, and DeepSeek inference for case triage.",
    challenges:
      "Ensuring AI case classification outputs remained structured and predictable enough to drive downstream matching without replacing human legal judgment.",
  },
  {
    slug: "mailmind",
    number: "04",
    title: "MailMind",
    subtitle: "Email triage and response AI agent",
    category: ["AI Agents", "Python", "Productivity"],
    year: "2026",
    summary:
      "Python AI agent environment for classifying incoming emails, scoring triage decisions, prioritizing messages, and drafting response suggestions.",
    description:
      "MailMind is a Python-based AI agent concept for analyzing incoming emails, organizing them by relevance, prioritizing messages, and generating response suggestions. It explores how language models and workflow automation can reduce repetitive email handling.",
    status: "Live",
    stack: ["Python", "NLP", "AI Agents", "Hugging Face Spaces", "Workflow Automation"],
    featuredTags: ["PYTHON", "AI AGENTS", "NLP", "HUGGING FACE"],
    coverImage: "/images/MailMind%20Agent.png",
    coverAlt: "MailMind AI agent running on Hugging Face Spaces with inbox classification actions and episode reward timeline",
    gallery: [
      {
        src: "/images/MailMind%20Agent.png",
        alt: "MailMind interactive agent interface on Hugging Face Spaces",
      },
    ],
    liveUrl: "https://huggingface.co/spaces/pawan1812/mailmind-ai-agent",
    liveLabel: "Open Hugging Face Space",
    featured: false,
    problem:
      "High-volume inboxes mix urgent operational threads, routine follow-ups, and noise, creating repetitive manual triage overhead.",
    approach:
      "Modeled email triage as an interactive agent episode with explicit classification, archive, flag, follow-up, and response-drafting actions.",
    features: [
      "Email content analysis and relevance classification",
      "Priority-based inbox organization and action selection",
      "Suggested response generation for routine threads",
      "Interactive episode tracking and scoring on Hugging Face Spaces",
    ],
    contribution:
      "Designed the Python agent logic, triage action schema, and interactive Hugging Face Spaces deployment.",
    architecture:
      "Python agent pipeline hosted on Hugging Face Spaces with structured inbox episodes, action evaluation, and activity logging.",
    challenges:
      "Defining clean boundaries between safe automated categorization and human-reviewed reply actions.",
  },
  {
    slug: "ai-voice-assistant",
    number: "05",
    title: "AI Voice Assistant",
    subtitle: "A voice-driven assistant for everyday tasks",
    category: ["Python", "NLP", "Automation"],
    year: "2025",
    summary:
      "Python desktop voice assistant linking speech recognition, NLP intent handling, spoken feedback, and task automation.",
    description:
      "A Python-based voice assistant exploring speech input, language processing, spoken responses, and task automation. The project focuses on connecting voice interaction with useful desktop or application workflows.",
    status: "Prototype",
    stack: ["Python", "Speech Recognition", "NLP", "Text-to-Speech", "Task Automation"],
    featuredTags: ["PYTHON", "SPEECH", "NLP", "AUTOMATION"],
    coverImage: "/images/project-7.png",
    coverAlt: "AI Voice Assistant GitHub repository overview for the Python voice automation project",
    gallery: [
      {
        src: "/images/project-7.png",
        alt: "AIVoiceAssistant repository view on GitHub",
      },
    ],
    repositoryUrl: "https://github.com/Pa18wan/AIVoiceAssistant",
    featured: false,
    problem:
      "Routine desktop triggers and quick queries often break focus when switching across windows or manually typing commands.",
    approach:
      "Built a modular Python voice loop connecting microphone speech-to-text capture, intent parsing, automated command execution, and spoken TTS confirmation.",
    features: [
      "Speech-to-text voice command capture",
      "NLP-based intent parsing and routing",
      "Text-to-speech spoken responses",
      "Extensible Python desktop task automation hooks",
    ],
    contribution:
      "Implemented the speech pipeline, intent dispatcher, and task handlers in Python.",
    architecture:
      "Local Python runtime orchestrating audio capture, recognition, intent matching, action execution, and speech synthesis.",
    challenges:
      "Keeping intent parsing responsive and modular so new task commands can be added cleanly without breaking the core listening loop.",
  },
  {
    slug: "hirable",
    number: "06",
    title: "Hirable",
    subtitle: "Career intelligence and AI resume analysis",
    category: ["AI", "Career Technology", "Web Application"],
    year: "2025",
    summary:
      "AI-assisted career intelligence app that analyzes resumes, surfaces skill gaps, and outlines personalized career roadmaps.",
    description:
      "Hirable explores AI-assisted career workflows, including resume analysis and tools that help users understand and improve their job-application materials.",
    status: "Live",
    stack: ["Next.js", "React", "Tailwind CSS", "Node.js", "MongoDB Atlas", "DeepSeek AI"],
    featuredTags: ["REACT", "NEXT.JS", "MONGODB", "DEEPSEEK AI"],
    coverImage: "/images/project-3.png",
    coverAlt: "Hirable career intelligence interface for quantifying job readiness and analyzing resumes",
    gallery: [
      {
        src: "/images/project-3.png",
        alt: "Hirable resume analysis and job readiness landing interface",
      },
    ],
    liveUrl: "https://hirable-x.vercel.app/",
    liveLabel: "Visit Live App",
    featured: false,
    problem:
      "Students and early-career applicants rarely get structured, role-specific feedback on how their resume aligns with target skills.",
    approach:
      "Created a focused workflow that evaluates uploaded resume details, highlights skill gaps, and presents an actionable learning roadmap.",
    features: [
      "AI-assisted resume evaluation and readiness summary",
      "Skill gap detection against target job expectations",
      "Structured career roadmap guidance",
      "Clean, guided web experience deployed on Vercel",
    ],
    contribution:
      "Built the frontend workflow, resume parsing prompts, backend persistence, and Vercel deployment.",
    architecture:
      "React/Next.js frontend styled with Tailwind CSS, paired with server endpoints, MongoDB Atlas, and DeepSeek AI analysis.",
    challenges:
      "Translating unstructured resume text into consistent, helpful gap feedback rather than generic keyword advice.",
  },
  {
    slug: "hacker-house-goa",
    number: "07",
    title: "Hacker House Goa — Card Generator",
    subtitle: "Event ID & project card generator",
    category: ["Web App", "Event Tooling", "Frontend"],
    year: "2026",
    summary:
      "Interactive web utility built to generate customized ID and project cards for Hacker House Goa participants right in the browser.",
    description:
      "An interactive web application created for Hacker House Goa to generate customized event identity and project cards. Built for fast customization, live visual previewing, and effortless card generation without external design software.",
    status: "Live",
    stack: ["React", "TypeScript", "Modern CSS", "Vercel"],
    featuredTags: ["WEB APP", "EVENT TOOLING", "VERCEL"],
    coverAlt: "Hacker House Goa interactive ID and project card generator preview",
    gallery: [],
    liveUrl: "https://id-card-sigma-hazel.vercel.app/",
    liveLabel: "Open Card Generator",
    featured: false,
    problem:
      "Hackathon and hacker-house cohorts need quick, cohesive identity and project cards without manually editing design templates for every participant.",
    approach:
      "Built a browser-first generator that takes participant or project details and renders an instant, ready-to-share Hacker House Goa card.",
    features: [
      "Live interactive card preview as details are entered",
      "Consistent event-branded layout for builders and projects",
      "Instant browser-based workflow deployed on Vercel",
    ],
    contribution:
      "Designed and shipped the interactive web card generator and Vercel deployment.",
    architecture:
      "Client-side web application focused on fast state updates, responsive preview rendering, and zero-setup browser execution.",
    challenges:
      "Keeping the card layout crisp and legible across varying name lengths and mobile screen widths.",
  },
  {
    slug: "smartalloc",
    number: "08",
    title: "SmartAlloc",
    subtitle: "Resource allocation web & mobile platform",
    category: ["Full-Stack", "Web & Mobile", "Operations"],
    year: "2025",
    summary:
      "Operational resource management system with an admin approval dashboard, request workflows, and cross-platform web and mobile structure.",
    description:
      "SmartAlloc is a resource-allocation application designed to help organizations track shared assets, review allocation requests, and manage user access from a unified dashboard.",
    status: "Prototype",
    stack: ["React", "React Native", "Node.js", "Express", "MongoDB", "REST API"],
    featuredTags: ["REACT", "REACT NATIVE", "NODE.JS", "MONGODB"],
    coverImage: "/images/project-2.png",
    coverAlt: "SmartAlloc admin dashboard displaying pending resource allocation requests and approve/reject actions",
    gallery: [
      {
        src: "/images/project-2.png",
        alt: "SmartAlloc resource allocation admin dashboard",
      },
    ],
    repositoryUrl: "https://github.com/pawan1812/SmartAlloc-Web-Mobile-application-",
    featured: false,
    problem:
      "Teams sharing equipment, rooms, or technical assets often lose track of overlapping bookings and approval status.",
    approach:
      "Built a centralized request and approval workflow pairing a web admin console with mobile-ready REST endpoints.",
    features: [
      "Admin dashboard for approving or rejecting allocation requests",
      "Resource inventory and availability tracking",
      "User management and request history",
      "Shared REST API supporting both web and React Native clients",
    ],
    contribution:
      "Implemented the MERN backend, admin dashboard UI, and React Native mobile client structure.",
    architecture:
      "Express and MongoDB REST API serving a React web dashboard and React Native mobile interface.",
    challenges:
      "Keeping request states and role permissions consistent across web and mobile views.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
