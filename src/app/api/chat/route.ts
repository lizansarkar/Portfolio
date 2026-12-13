import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateId,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { LIZAN_PORTFOLIO_SYSTEM_PROMPT } from "@/data/portfolio-context";

// Prefer Fluid Compute default Node.js runtime for streaming AI responses
export const maxDuration = 30;

function createFallbackStreamResponse(text: string): Response {
  const stream = createUIMessageStream({
    execute: ({ writer }) => {
      const partId = generateId();
      writer.write({ type: "text-start", id: partId });
      writer.write({ type: "text-delta", id: partId, delta: text });
      writer.write({ type: "text-end", id: partId });
    },
  });

  return createUIMessageStreamResponse({ stream });
}

function buildSmartLocalReply(messages: UIMessage[]): string {
  const lastUserMsg = [...messages]
    .reverse()
    .find((m) => m.role === "user");
  const query =
    lastUserMsg?.parts
      ?.map((p) => (p.type === "text" ? p.text : ""))
      .join(" ")
      .toLowerCase() ?? "";

  if (query.includes("viewroom") || query.includes("360") || query.includes("3d")) {
    return "Lizan architected ViewRoom 360° using Next.js, React, Three.js, and Tailwind CSS with an embedded AI guide. By defining the 3D spatial interfaces first and steering Cursor & Claude, he compressed a 4-week build into 6 days (5x faster). Live demo: viewroom-360.vercel.app.";
  }

  if (
    query.includes("contact") ||
    query.includes("hire") ||
    query.includes("email") ||
    query.includes("whatsapp")
  ) {
    return "You can reach Lotifur Rahman (Lizan) directly at lizansarkar16@gmail.com or via WhatsApp at +880 1929 562566. He is based in Bangladesh and available for remote full-stack engineering and AI workflow collaborations worldwide.";
  }

  if (
    query.includes("stack") ||
    query.includes("skill") ||
    query.includes("tech") ||
    query.includes("next")
  ) {
    return "Lizan specializes in React 19, Next.js 15, TypeScript, Tailwind CSS, Three.js, and GSAP on the frontend; Node.js, Express.js, PostgreSQL, MongoDB, Prisma ORM, JWT Auth, and NextAuth on the backend; plus Cursor, Claude, and Gemini for 5x–10x engineering velocity.";
  }

  return "Lotifur Rahman (Lizan) is a Full-Stack Developer & AI Workflow Architect shipping Next.js 15, TypeScript, Three.js, and MERN applications 5x–10x faster—including ViewRoom 360°, EduPortal, FormPulse, E Tuition Bd, Doctor Tracker, and Dourao. Connect at lizansarkar16@gmail.com or +880 1929 562566! (Tip: Add GEMINI_API_KEY in .env.local for live Gemini 2.5 Flash streaming.)";
}

export async function POST(req: Request) {
  let messages: UIMessage[] = [];

  try {
    const body = (await req.json()) as { messages?: UIMessage[] };
    messages = Array.isArray(body.messages) ? body.messages : [];
  } catch {
    return createFallbackStreamResponse(
      "Please send a valid question about Lizan's stack, projects, or AI workflow."
    );
  }

  const apiKey =
    process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;

  if (!apiKey) {
    return createFallbackStreamResponse(buildSmartLocalReply(messages));
  }

  try {
    const google = createGoogleGenerativeAI({ apiKey });
    const result = streamText({
      model: google("gemini-2.5-flash"),
      instructions: LIZAN_PORTFOLIO_SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
    });

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({ stream: result.stream }),
    });
  } catch {
    return createFallbackStreamResponse(buildSmartLocalReply(messages));
  }
}
