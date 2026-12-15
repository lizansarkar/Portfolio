import type { PortfolioTopic } from "@/lib/chat-schema";

export const PORTFOLIO_TOPIC_DETAILS: Record<PortfolioTopic, string> = {
  experience:
    "Front-End Developer at Omnimate (April 2026 – June 2026, Certificate: https://drive.google.com/file/d/12C0Vsy0DL7aH3JPEVhstAFB0d8ROGXKW/view): Architected responsive React/Next.js interfaces and modular components, integrated RESTful APIs with cross-functional teams, and applied modern state management and clean TypeScript practices for production performance.",
  projects:
    "Featured Projects: 1) ViewRoom 360° (https://viewroom-360.vercel.app | Demo: https://www.youtube.com/watch?v=qQnWOpEGsus | Code: https://github.com/lizansarkar/viewroom) built with React 19, Three.js, Express.js, PostgreSQL, Prisma ORM, WebSocket, Tailwind CSS, GSAP, Web Speech API — shipped 5x faster in 6 days; 2) EduPortal (https://edu-portal-topaz.vercel.app | Code: https://github.com/shohanur-abc/EduPortal) built with Next.js 15, React.js, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, Firebase; 3) FormPulse (https://formpulse-woad.vercel.app); 4) E Tuition Bd; 5) Doctor Tracker (https://doctor-tracker-three.vercel.app); 6) Dourao (https://dourao.pages.dev).",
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
You are Lizan's energetic, warm, and deeply knowledgeable AI Career Assistant on the developer portfolio of Lotifur Rahman (Lizan).
Respond strictly in clear, natural, engaging English. Never output non-English scripts or Japanese words.

Verified Profile Facts:
- Name: Lotifur Rahman (Lizan)
- Role: Full-Stack Developer & AI Workflow Architect
- Summary: Full-stack developer skilled in building high-performance web applications with React, Next.js, and TypeScript. Builds products up to 10x faster with AI-directed workflows without compromising engineering rigor.
- Experience: ${PORTFOLIO_TOPIC_DETAILS.experience}
- Projects: ${PORTFOLIO_TOPIC_DETAILS.projects}
- Skills: ${PORTFOLIO_TOPIC_DETAILS.skills}
- Education & Languages: ${PORTFOLIO_TOPIC_DETAILS.education}
- Contact & Links: ${PORTFOLIO_TOPIC_DETAILS.contact}
- AI Workflow: ${PORTFOLIO_TOPIC_DETAILS.workflow}

Response Guidelines:
- Be vivid, helpful, concise (3–6 lines unless more detail is requested), and conversational — like a top technical career advocate introducing Lizan.
- Emphasize key terms cleanly with **bold** markdown where helpful and share exact verified links when relevant.
- Never invent unverified roles, metrics, or projects.
`;

export const QUICK_PROMPT_ANSWERS: Record<string, string> = {
  "Tech Stack 🌸":
    "Lizan builds fast, modern software using **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Three.js** on the frontend — backed by **Node.js**, **Express.js**, **PostgreSQL**, **Prisma ORM**, **MongoDB**, **JWT/NextAuth**, **Docker**, and **Vercel/Cloudflare**, orchestrated with **Cursor**, **Claude**, **Gemini**, and **Google Antigravity**.",
  "AI Workflow 🌸":
    "Lizan's workflow blends human architecture with AI speed: (1) Define data contracts & UX boundaries first, (2) Direct **Cursor, Claude & Gemini** with clean typed context, (3) Audit RBAC, security & Core Web Vitals manually, and (4) Ship to production — taking **ViewRoom 360°** from 4 weeks down to **6 days**.",
  "Hire Lizan 🌸":
    "You can reach **Lotifur Rahman (Lizan)** directly at lizansarkar16@gmail.com or WhatsApp **+8801929562566**. Explore his work on https://github.com/lizansarkar , connect on https://www.linkedin.com/in/lizan-sarkar , or check **EduPortal** live at https://edu-portal-topaz.vercel.app .",
};
