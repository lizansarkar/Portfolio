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

export interface SpatialRoomPreview {
  kind: "spatial-room";
  backdropClass: string;
}

export interface FlowGraphPreview {
  kind: "flow-graph";
  backdropClass: string;
  nodes: {
    id: string;
    label: string;
    x: number;
    y: number;
    w: number;
    h: number;
    fill: string;
    stroke: string;
    textColor: string;
  }[];
  edges: string[];
}

export interface StudioAppPreview {
  kind: "studio-app";
  backdropClass: string;
  windowBorderClass: string;
  sidebar?: {
    bgClass: string;
    brandLabel?: string;
    icon?: string;
    bars: string[];
    accentClass: string;
  };
  headerBanner?: {
    title: string;
    badge: string;
    containerClass: string;
    titleClass: string;
    badgeClass: string;
  };
  kpis?: {
    cols: 2 | 3;
    items: {
      label: string;
      value: string;
      accentClass?: string;
      cardClass?: string;
      centered?: boolean;
    }[];
  };
  hasAreaChart?: boolean;
  skeletonLines?: string[];
  progressFillPercent?: number;
  floatingBadge?: string;
  footerPill?: boolean;
}

export type ProjectPreviewConfig =
  | SpatialRoomPreview
  | FlowGraphPreview
  | StudioAppPreview;

export interface PortfolioProject {
  id: ProjectPreviewId;
  title: string;
  subtitle: string;
  tags: string[];
  summary: string;
  liveUrl: string;
  githubUrl: string;
  thumbnailSrc?: string;
  aiProcess: ProjectAIProcess;
  preview: ProjectPreviewConfig;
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
    thumbnailSrc: "/projects/viewroom-thumb.avif",
    preview: {
      kind: "spatial-room",
      backdropClass: "bg-[#F7F5F2]",
    },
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
    liveUrl: "https://edu-portal-topaz.vercel.app",
    githubUrl: "https://github.com/shohanur-abc/EduPortal",
    thumbnailSrc: "/projects/eduportal-thumb.avif",
    preview: {
      kind: "studio-app",
      backdropClass: "bg-[#EFE9F2]",
      windowBorderClass: "border-slate-200/80",
      sidebar: {
        bgClass: "w-14 bg-[#0F172A]",
        brandLabel: "Edu",
        bars: ["w-9 bg-slate-600", "w-8 bg-slate-700", "w-10 bg-slate-700", "w-7 bg-slate-700"],
        accentClass: "h-2.5 w-full bg-indigo-500/35",
      },
      kpis: {
        cols: 3,
        items: [
          { label: "Students", value: "1,280" },
          { label: "Courses", value: "42" },
          { label: "Active", value: "96%" },
        ],
      },
      hasAreaChart: true,
      floatingBadge: "AI Chatbot",
    },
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
    preview: {
      kind: "flow-graph",
      backdropClass: "bg-[#EBF1F7]",
      edges: [
        "M78 70 C106 70 104 38 132 38",
        "M78 70 C106 70 104 102 132 102",
        "M196 38 C222 38 220 70 236 70",
        "M196 102 C222 102 220 70 236 70",
      ],
      nodes: [
        {
          id: "form",
          label: "FormPulse",
          x: 14,
          y: 55,
          w: 64,
          h: 30,
          fill: "#FFFFFF",
          stroke: "#F472B6",
          textColor: "#1E293B",
        },
        {
          id: "logic",
          label: "AI Logic",
          x: 132,
          y: 23,
          w: 64,
          h: 30,
          fill: "#DCFCE7",
          stroke: "#22C55E",
          textColor: "#166534",
        },
        {
          id: "widget",
          label: "Chat Widget",
          x: 132,
          y: 87,
          w: 64,
          h: 30,
          fill: "#DBEAFE",
          stroke: "#3B82F6",
          textColor: "#1D4ED8",
        },
        {
          id: "deploy",
          label: "Deploy",
          x: 236,
          y: 55,
          w: 52,
          h: 30,
          fill: "#FEF3C7",
          stroke: "#F59E0B",
          textColor: "#92400E",
        },
      ],
    },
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
    preview: {
      kind: "studio-app",
      backdropClass: "bg-[#F4ECEF]",
      windowBorderClass: "border-slate-200/80",
      sidebar: {
        bgClass: "w-12 bg-[#1E293B]",
        bars: ["w-7 bg-[#F472B6]", "w-8 bg-slate-600", "w-6 bg-slate-700", "w-8 bg-slate-700"],
        accentClass: "h-1.5 w-6 bg-slate-700",
      },
      headerBanner: {
        title: "E Tuition Bd • Live",
        badge: "MERN",
        containerClass: "bg-[#FCE7F3]/75 border border-[#FBCFE8]",
        titleClass: "text-[#831843]",
        badgeClass: "bg-white text-[#BE185D]",
      },
      kpis: {
        cols: 2,
        items: [
          { value: "Math & Physics", label: "Dhaka • Verified ★ 4.9" },
          { value: "CS & Web Dev", label: "Remote • Live ★ 5.0" },
        ],
      },
    },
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
    preview: {
      kind: "studio-app",
      backdropClass: "bg-[#E3EFF7]",
      windowBorderClass: "border-sky-100",
      sidebar: {
        bgClass: "w-14 bg-[#0F172A]",
        icon: "🩺",
        bars: ["w-9 bg-slate-500"],
        accentClass: "h-1.5 w-7 bg-sky-400/75",
      },
      headerBanner: {
        title: "Doctor Tracker • Queue #14",
        badge: "On Time",
        containerClass: "bg-slate-50/75 border border-slate-100",
        titleClass: "text-[#1E293B]",
        badgeClass: "bg-emerald-50 text-emerald-700",
      },
      skeletonLines: ["w-full bg-slate-100", "w-4/5 bg-sky-100"],
      progressFillPercent: 75,
    },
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
    liveUrl: "https://dourao.pages.dev",
    githubUrl: "https://github.com/lizansarkar/dourao-client-repository",
    preview: {
      kind: "studio-app",
      backdropClass: "bg-[#F7EDF1]",
      windowBorderClass: "border-[#FBCFE8]/70",
      headerBanner: {
        title: "Dourao Platform",
        badge: "60 FPS UI",
        containerClass: "bg-transparent",
        titleClass: "text-[#1E293B]",
        badgeClass: "bg-[#FCE7F3] text-[#9D174D]",
      },
      kpis: {
        cols: 3,
        items: [
          { value: "01", label: "Dispatch", accentClass: "text-[#BE185D]", cardClass: "bg-[#FFF9FB] border-[#FBCFE8]/80", centered: true },
          { value: "02", label: "Live Route", accentClass: "text-[#BE185D]", cardClass: "bg-[#FFF9FB] border-[#FBCFE8]/80", centered: true },
          { value: "03", label: "Delivered", accentClass: "text-[#BE185D]", cardClass: "bg-[#FFF9FB] border-[#FBCFE8]/80", centered: true },
        ],
      },
      footerPill: true,
    },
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
