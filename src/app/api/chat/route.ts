import { createGoogleGenerativeAI } from "@ai-sdk/google";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  safeValidateUIMessages,
  smoothStream,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { chatRequestSchema } from "@/lib/chat-schema";
import {
  LIZAN_PORTFOLIO_SYSTEM_PROMPT,
  PORTFOLIO_TOPIC_DETAILS,
  QUICK_PROMPT_ANSWERS,
} from "@/data/portfolio-context";

export const runtime = "edge";

function extractLastUserText(messages: UIMessage[]): string {
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) return "";

  return lastUser.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join(" ")
    .trim();
}

function buildSmartLocalReply(messages: UIMessage[]): string {
  const query = extractLastUserText(messages).toLowerCase();

  if (
    query.includes("omnimate") ||
    query.includes("experience") ||
    query.includes("work") ||
    query.includes("intern")
  ) {
    return PORTFOLIO_TOPIC_DETAILS.experience;
  }

  if (
    query.includes("stack") ||
    query.includes("skill") ||
    query.includes("tech") ||
    query.includes("next") ||
    query.includes("react")
  ) {
    return QUICK_PROMPT_ANSWERS["Tech Stack 🌸"];
  }

  if (
    query.includes("workflow") ||
    query.includes("steer") ||
    query.includes("speed") ||
    query.includes("10x")
  ) {
    return QUICK_PROMPT_ANSWERS["AI Workflow 🌸"];
  }

  if (
    query.includes("hire") ||
    query.includes("contact") ||
    query.includes("email") ||
    query.includes("whatsapp") ||
    query.includes("linkedin") ||
    query.includes("github") ||
    query.includes("link")
  ) {
    return QUICK_PROMPT_ANSWERS["Hire Lizan 🌸"];
  }

  if (
    query.includes("education") ||
    query.includes("college") ||
    query.includes("hsc") ||
    query.includes("language")
  ) {
    return PORTFOLIO_TOPIC_DETAILS.education;
  }

  if (
    query.includes("project") ||
    query.includes("viewroom") ||
    query.includes("eduportal") ||
    query.includes("formpulse")
  ) {
    return PORTFOLIO_TOPIC_DETAILS.projects;
  }

  return "**Lotifur Rahman (Lizan)** is a Full-Stack Developer & AI Workflow Architect (ex-Front-End Developer at **Omnimate**) specializing in Next.js 15, React 19, TypeScript, Three.js, PostgreSQL, and MongoDB — shipping apps 5x–10x faster with AI. Reach him at lizansarkar16@gmail.com or +8801929562566.";
}

/**
 * Fallback UIMessage stream delivering progressive word chunks smoothly
 * instead of dumping the full fallback response in a single burst.
 */
function createFallbackStreamResponse(replyText: string): Response {
  const words = replyText.split(/(\s+)/);

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      const textId = `sakura-text-${Date.now()}`;
      writer.write({ type: "start" });
      writer.write({ type: "text-start", id: textId });

      for (const word of words) {
        if (!word) continue;
        writer.write({ type: "text-delta", id: textId, delta: word });
        await new Promise((resolve) => setTimeout(resolve, 14));
      }

      writer.write({ type: "text-end", id: textId });
    },
  });

  return createUIMessageStreamResponse({ stream });
}

export async function POST(req: Request) {
  let rawBody: unknown;

  try {
    rawBody = await req.json();
  } catch {
    return Response.json(
      { error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  const parsedBody = chatRequestSchema.safeParse(rawBody);
  if (!parsedBody.success) {
    return Response.json(
      {
        error: "Invalid chat request structure.",
        issues: parsedBody.error.flatten(),
      },
      { status: 400 }
    );
  }

  const validatedResult = await safeValidateUIMessages({
    messages: parsedBody.data.messages,
  });

  if (!validatedResult.success) {
    return Response.json(
      { error: "Invalid UIMessage payload." },
      { status: 400 }
    );
  }

  const messages = validatedResult.data;
  const apiKey =
    process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;

  if (!apiKey) {
    return createFallbackStreamResponse(buildSmartLocalReply(messages));
  }

  try {
    const google = createGoogleGenerativeAI({ apiKey });
    const result = streamText({
      model: google("gemini-3.5-flash-lite"),
      instructions: LIZAN_PORTFOLIO_SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
      experimental_transform: smoothStream({
        delayInMs: 12,
        chunking: "word",
      }),
    });

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({ stream: result.stream }),
    });
  } catch {
    return createFallbackStreamResponse(buildSmartLocalReply(messages));
  }
}
