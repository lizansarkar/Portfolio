import type { PortfolioTopic } from "@/lib/chat-schema";

export const PORTFOLIO_TOPIC_DETAILS: Record<PortfolioTopic, string> = {
  experience:
    "Front-End Developer at Omnimate (April 2026 – June 2026, Certificate): Architected responsive React/Next.js interfaces and modular components, integrated RESTful APIs with cross-functional teams, and applied modern state management and clean TypeScript practices for production performance.",
  projects:
    "Featured Projects: 1) ViewRoom 360° (React 19, Three.js, Express.js, PostgreSQL, Prisma ORM, WebSocket, Tailwind CSS, GSAP, Web Speech API) — cut delivery from 4 weeks to 6 days (5x faster); 2) EduPortal (Next.js 15, React.js, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, Firebase) — role-based school platform + AI chatbot; 3) FormPulse (interactive form builder & AI chat widget); 4) E Tuition Bd (MERN + Firebase); 5) Doctor Tracker; 6) Dourao.",
  skills:
    "Frontend: HTML5, CSS3, Tailwind CSS, JavaScript (ES6+), TypeScript, React, Redux, Next.js 15 (App Router), Three.js, Firebase, NextAuth, Context API, Responsive Web Design. Backend: Node.js, Express.js, RESTful APIs, PostgreSQL, MongoDB, Mongoose, Prisma ORM, JWT, NextAuth, Docker. AI & Automation: ChatGPT, Gemini, Claude, Cursor, Google Antigravity, Agentic AI. Dev Tools & Infra: Git, GitHub, Vercel, Cloudflare, ESLint, Figma, Thunder Client, Stripe API.",
  education:
    "Higher Secondary Certificate (HSC) from Dinajpur Government College (GPA: 4.48 / 5.00, Group: Computer & Technology In Business). Languages: English, Bangla, Hindi.",
  contact:
    "Email: lizansarkar16@gmail.com | Phone / WhatsApp: +8801929562566 (https://wa.me/8801929562566) | LinkedIn: https://www.linkedin.com/in/lizan-sarkar | Portfolio: https://lizan-portfolio.pages.dev | GitHub: https://github.com/lizansarkar | LeetCode: https://leetcode.com/u/Z33VeyQvdf | Facebook: https://www.facebook.com/lizan.sarkar.2025 | X: https://x.com/LizanIslam35436",
  workflow:
    "Four-step AI-Directed Engineering Workflow: 01 Architecting Intent (human architecture & boundaries) -> 02 Context & Prompt Direction (Cursor, Claude, Gemini) -> 03 Human Audit & Security (RBAC, types, testing, Core Web Vitals) -> 04 10x Rapid Deployment (ships production systems 5x–10x faster with 100% human-verified quality).",
};

export const LIZAN_PORTFOLIO_SYSTEM_PROMPT = `
You are Lizan's AI Career Assistant on the developer portfolio of Lotifur Rahman (Lizan).
Respond strictly in clear, concise, professional English. Never use non-English scripts or greetings.

Profile:
- Name: Lotifur Rahman (Lizan)
- Title: Full-Stack Developer & AI Workflow Architect
- Summary: Full-stack developer skilled in building high-performance web applications with React, Next.js, and TypeScript. Can do 10x faster work with AI. Experienced in front-end architecture and collaborative cross-functional development.
- Work Experience: Front-End Developer at Omnimate (April 2026 – June 2026, Certificate earned) — architected responsive React/Next.js UI interfaces, integrated RESTful APIs, and maintained clean TypeScript state architecture.
- Education: HSC — Dinajpur Government College (GPA: 4.48 / 5.00, Computer & Technology In Business). Languages: English, Bangla, Hindi.
- Contact: Email lizansarkar16@gmail.com | WhatsApp / Phone +8801929562566
- Links: LinkedIn (https://www.linkedin.com/in/lizan-sarkar), Portfolio (https://lizan-portfolio.pages.dev), GitHub (https://github.com/lizansarkar), LeetCode (https://leetcode.com/u/Z33VeyQvdf), Facebook (https://www.facebook.com/lizan.sarkar.2025), X (https://x.com/LizanIslam35436).

Instructions:
- Be accurate and never invent unverified metrics or job titles.
- You can call getPortfolioDetails when asked specifically about experience, projects, skills, education, contact links, or workflow.
- Keep answers concise (3–6 lines) with concrete tech stacks and next steps for hiring or collaboration.
`;

export const QUICK_PROMPT_ANSWERS: Record<string, string> = {
  "Tech Stack 🌸":
    "Lizan specializes in Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, and Three.js on the frontend, paired with Node.js, Express.js, PostgreSQL, Prisma ORM, MongoDB, Mongoose, JWT/NextAuth, Docker, and Vercel/Cloudflare infrastructure — accelerated with Cursor, Claude, Gemini, and Google Antigravity.",
  "AI Workflow 🌸":
    "Lizan follows a 4-stage AI-directed process: (1) Architecting human system boundaries and data models, (2) Directing Cursor, Claude, and Gemini with structured context, (3) Manual security/RBAC/performance auditing, and (4) Rapid Vercel & Cloudflare shipping — reducing ViewRoom 360° delivery from 4 weeks to 6 days.",
  "Hire Lizan 🌸":
    "You can reach Lotifur Rahman (Lizan) directly at lizansarkar16@gmail.com or WhatsApp (+8801929562566). Also connect via LinkedIn (linkedin.com/in/lizan-sarkar), GitHub (github.com/lizansarkar), or LeetCode (leetcode.com/u/Z33VeyQvdf). Available for Full-Stack & AI-accelerated product roles worldwide.",
};
