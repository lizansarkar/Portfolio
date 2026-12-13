export interface ProjectAIProcess {
  problemStatement: string;
  howISteeredAI: string;
  manualEngineering: string;
  speedMetrics: string;
}

export type ProjectPreviewId =
  | "viewroom"
  | "eduportal"
  | "formpulse"
  | "etuition"
  | "doctor"
  | "dourao";

export interface PortfolioProject {
  id: ProjectPreviewId;
  title: string;
  subtitle: string;
  tags: string[];
  summary: string;
  liveUrl: string;
  githubUrl: string;
  aiProcess: ProjectAIProcess;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "viewroom",
    title: "ViewRoom 360°",
    subtitle: "Spatial 360° Virtual Tour + AI Assistant",
    tags: ["Next.js", "Three.js", "Tailwind CSS", "AI Assistant"],
    summary:
      "Immersive 3D virtual room tours and spatial commerce showcase with interactive hotspots and embedded AI guidance.",
    liveUrl: "https://viewroom-360.vercel.app",
    githubUrl: "https://github.com/lizansarkar/viewroom",
    aiProcess: {
      problemStatement:
        "Traditional web catalogs flatten architectural spaces into static galleries. Buyers needed an interactive 360° spatial viewer that loads instantaneously and answers room-detail questions in real time.",
      howISteeredAI:
        "Decomposed the Three.js scene graph, equirectangular texture loader, and hotspot raycasting into strict TypeScript interfaces first, then directed Cursor and Claude to scaffold modular React Three components and AI concierge prompts.",
      manualEngineering:
        "Hand-tuned WebGL texture disposal, mobile touch-drag damping, camera FOV clamping, and memory cleanup across route transitions to guarantee smooth 60 FPS navigation.",
      speedMetrics:
        "4 Weeks (Traditional) → 6 Days (AI-Directed) • 5x Faster Shipping",
    },
  },
  {
    id: "eduportal",
    title: "EduPortal",
    subtitle: "Role-Based School Management System + AI Chatbot",
    tags: ["Next.js", "TypeScript", "REST APIs", "AI Chatbot"],
    summary:
      "Comprehensive role-based academic platform supporting admins, teachers, and students with analytics and AI tutoring.",
    liveUrl: "https://github.com/lizansarkar",
    githubUrl: "https://github.com/lizansarkar",
    aiProcess: {
      problemStatement:
        "Academic institutions struggle with fragmented attendance, grading, and parent-student communication workflows across legacy dashboards.",
      howISteeredAI:
        "Authored the RBAC permission matrix and REST endpoint contracts manually, then steered AI agents to generate typed table views, form validators, and the contextual AI assistant.",
      manualEngineering:
        "Audited route guards, role-token verification, optimistic dashboard state synchronization, and responsive mobile table layouts to eliminate privilege-leak edge cases.",
      speedMetrics:
        "3 Weeks (Traditional) → 5 Days (AI-Directed) • 4x Faster Delivery",
    },
  },
  {
    id: "formpulse",
    title: "FormPulse",
    subtitle: "Interactive Form Builder & AI Chat Widget",
    tags: ["Next.js", "Tailwind CSS", "Vercel", "AI Widget"],
    summary:
      "Dynamic multi-step form creator and embeddable AI chat companion engineered for conversion clarity and speed.",
    liveUrl: "https://formpulse-woad.vercel.app",
    githubUrl: "https://github.com/lizansarkar/formpulse",
    aiProcess: {
      problemStatement:
        "Static lead forms suffer high drop-off rates when users encounter ambiguous fields without instant contextual clarification.",
      howISteeredAI:
        "Designed the declarative JSON form schema first and guided Gemini and Cursor to implement drag-reorder field primitives, conditional logic hooks, and the inline AI helper widget.",
      manualEngineering:
        "Refined keyboard accessibility, zero-CLS transition states, schema validation edge cases, and Vercel deployment optimization.",
      speedMetrics:
        "2.5 Weeks (Traditional) → 4 Days (AI-Directed) • 4.5x Faster",
    },
  },
  {
    id: "etuition",
    title: "E Tuition Bd",
    subtitle: "Real-Time Full-Stack MERN Tuition Platform",
    tags: ["React", "Node.js", "MongoDB", "Firebase"],
    summary:
      "Full-stack tuition marketplace connecting verified tutors and students with real-time matching, applications, and role dashboards.",
    liveUrl: "https://github.com/lizansarkar/e-tuition-bd-client-side",
    githubUrl: "https://github.com/lizansarkar/e-tuition-bd-client-side",
    aiProcess: {
      problemStatement:
        "Students and families lacked a transparent, verified marketplace to discover qualified tutors filtered by location, subject, and budget.",
      howISteeredAI:
        "Mapped MongoDB collections, Firebase auth flows, and Express route specifications before steering AI to accelerate CRUD endpoints, pagination, and responsive filtering cards.",
      manualEngineering:
        "Debugged JWT + Firebase token synchronization, MongoDB query indexing for fast multi-filter search, and clean separation between student, tutor, and admin routes.",
      speedMetrics:
        "3.5 Weeks (Traditional) → 6 Days (AI-Directed) • 4x Faster",
    },
  },
  {
    id: "doctor",
    title: "Doctor Tracker",
    subtitle: "Full-Stack Healthcare Appointment & Tracking System",
    tags: ["Full-Stack", "Next.js", "API Routes", "Render"],
    summary:
      "Patient-centric appointment scheduling and live queue tracking platform designed to reduce clinic wait times.",
    liveUrl: "https://doctor-tracker-three.vercel.app",
    githubUrl: "https://github.com/lizansarkar/doctor-tracker-full-stack",
    aiProcess: {
      problemStatement:
        "Outpatient clinics experience long waiting queues because patients cannot monitor live consultation progress or book clear time slots online.",
      howISteeredAI:
        "Structured the appointment slot state machine and API schema upfront, directing AI tooling to build slot pickers, status badges, and clinician schedule views rapidly.",
      manualEngineering:
        "Verified concurrency guards against double-booking, timezone-safe slot formatting, error recovery states, and resilient full-stack API routing.",
      speedMetrics:
        "3 Weeks (Traditional) → 5 Days (AI-Directed) • 4.2x Faster",
    },
  },
  {
    id: "dourao",
    title: "Dourao",
    subtitle: "High-Performance Responsive Web App",
    tags: ["React.js", "Tailwind CSS", "Responsive UI", "Performance"],
    summary:
      "Modern, responsive delivery and service web platform tuned for crisp micro-interactions, clean visual hierarchy, and fast mobile loading.",
    liveUrl: "https://github.com/lizansarkar/dourao-client-repository",
    githubUrl: "https://github.com/lizansarkar/dourao-client-repository",
    aiProcess: {
      problemStatement:
        "Modern delivery web experiences often feel bloated on mid-tier mobile connections, hurting conversion and perceived responsiveness.",
      howISteeredAI:
        "Defined strict component composition tokens and route boundaries first, then directed AI to iterate rapidly across responsive grid modules and order-tracking flows.",
      manualEngineering:
        "Eliminated layout shifts, trimmed heavy asset imports, audited touch targets across mobile breakpoints, and streamlined state updates.",
      speedMetrics:
        "2 Weeks (Traditional) → 3 Days (AI-Directed) • 5x Faster",
    },
  },
];
