# Pawan Selotkar — Personal Portfolio

A dark editorial personal portfolio showcasing **Pawan Selotkar** — **Full-Stack Developer & AI Builder** based in Nagpur, India. Built with React, TypeScript, Vite, and React Router with dedicated project case-study pages, responsive layouts, accessible navigation, and restrained motion.

## Live Site

- **Portfolio:** [portfolio-pawan-eta.vercel.app](https://portfolio-pawan-eta.vercel.app/)

## Features

- **Editorial Design System** — High-contrast dark palette (`#0B0C0D` background, `#F2F0EA` text, `#C7F36B` accent) with Space Grotesk, Inter, and JetBrains Mono typography.
- **Responsive Mobile-First Layout** — Tested structure across mobile, tablet, and desktop breakpoints with a keyboard-accessible mobile navigation drawer.
- **Dedicated Project Case Studies** — Individual routes (`/projects/:slug`) with problem context, approach, key workflows, architecture, challenges, and technology stack.
- **Structured Data Layer** — All profile copy, projects, experience, achievements, skills, and certifications live cleanly under `src/data/`.
- **Interactive Filtering & Accordions** — Filterable toolkit categories (no arbitrary percentage bars) and expandable/filterable certifications list.
- **Accessibility & Performance** — Semantic landmarks, skip-to-content link, visible focus states, `prefers-reduced-motion` support, and a lightweight production bundle (~78 kB gzipped JS).
- **SEO & Deployment Ready** — Open Graph metadata, custom `favicon.svg`, `robots.txt`, `sitemap.xml`, custom 404 route, and `vercel.json` SPA rewrites.

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework** | React 18, TypeScript, Vite 5 |
| **Routing** | React Router DOM |
| **Styling** | Modular CSS custom properties (`tokens.css`, `globals.css`, `components.css`) |
| **Icons** | Lucide React |
| **Analytics** | Vercel Analytics |
| **Deployment** | Vercel |

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/                # Real portraits and project screenshots
├── src/
│   ├── components/
│   │   ├── layout/            # SiteHeader, MobileNavigation, SiteFooter
│   │   ├── projects/          # ProjectCard
│   │   ├── sections/          # Hero, Approach, Work, About, Philosophy,
│   │   │                      # AtAGlance, Experience, Recognition, Skills,
│   │   │                      # Certifications, Contact
│   │   └── ui/                # Reveal, SectionHeading
│   ├── data/                  # profile, projects, experience, achievements,
│   │                          # skills, certifications
│   ├── pages/                 # HomePage, ProjectDetailPage, NotFoundPage
│   ├── styles/                # tokens.css, globals.css, components.css
│   ├── App.tsx                # Router and global layout shell
│   └── main.tsx               # Application entry point
├── index.html
├── vercel.json
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Selected Projects

| # | Project | Focus | Link |
| --- | --- | --- | --- |
| 01 | **KhetiSaathi** | AI-powered smart farming assistant (Working Prototype) | [Live App](https://khethisaathi.vercel.app/) |
| 02 | **CareCircle** | AI-powered elderly care assistant | [Live Demo](https://care-circle-beta.vercel.app/) |
| 03 | **Nexora** | AI-powered legal services platform | [Live App](https://nexora-olive.vercel.app/) |
| 04 | **MailMind** | Email triage and response AI agent | [Hugging Face Space](https://huggingface.co/spaces/pawan1812/mailmind-ai-agent) |
| 05 | **AI Voice Assistant** | Python voice-driven assistant for everyday tasks | [GitHub](https://github.com/Pa18wan/AIVoiceAssistant) |
| 06 | **Hirable** | Career intelligence and AI resume analysis | [Live App](https://hirable-x.vercel.app/) |
| 07 | **Hacker House Goa — Card Generator** | Event ID and project card generator | [Live App](https://id-card-sigma-hazel.vercel.app/) |
| 08 | **SmartAlloc** | Resource allocation web & mobile platform | [GitHub](https://github.com/pawan1812/SmartAlloc-Web-Mobile-application-) |

## Getting Started

### Prerequisites

- Node.js v18+
- npm

### Installation & Local Development

```bash
git clone https://github.com/pawan1812/Portfolio_pawan.git
cd Portfolio_pawan
npm install
npm run dev
```

Vite starts a local dev server (default `http://localhost:5173/`, or the next free port if 5173 is occupied).

### Production Build

```bash
npm run build
```

Type-checks with `tsc -b` and outputs the production build to `dist/`.

### Deploy on Vercel

1. Push the repository to GitHub.
2. Import `Portfolio_pawan` in [Vercel](https://vercel.com).
3. Verify the Vite preset (`npm run build`, output directory `dist`). `vercel.json` handles SPA rewrites for `/projects/:slug` routes.

## Connect

- **Email:** [pawanselotkar18@gmail.com](mailto:pawanselotkar18@gmail.com)
- **LinkedIn:** [linkedin.com/in/pawan-selotkar-18dec2004](https://www.linkedin.com/in/pawan-selotkar-18dec2004/)
- **GitHub:** [@pawan1812](https://github.com/pawan1812) · [@Pa18wan](https://github.com/Pa18wan)
- **Hugging Face:** [huggingface.co/pawan1812](https://huggingface.co/pawan1812/)
- **Instagram:** [@pawan_182004](https://www.instagram.com/pawan_182004/)

## License

Copyright (c) 2026 Pawan Selotkar. All Rights Reserved. See [LICENSE](LICENSE) for full personal license terms.
