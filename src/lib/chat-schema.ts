import { z } from "zod";

/**
 * Zod schema for validating incoming AI SDK UIMessage parts from chat clients.
 */
export const chatPartSchema = z
  .object({
    type: z.string().min(1),
    text: z.string().max(4000).optional(),
  })
  .passthrough();

/**
 * Zod schema for an individual UIMessage entry in POST /api/chat requests.
 */
export const chatMessageSchema = z
  .object({
    id: z.string().optional(),
    role: z.enum(["user", "assistant", "system"]),
    parts: z.array(chatPartSchema).min(1).max(32),
  })
  .passthrough();

/**
 * Top-level Zod request body validator for /api/chat.
 */
export const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema).min(1).max(40),
});

/**
 * Zod input schema for querying verified sections of Lizan's portfolio & CV.
 */
export const portfolioTopicInputSchema = z.object({
  topic: z
    .enum([
      "experience",
      "projects",
      "skills",
      "education",
      "contact",
      "workflow",
    ])
    .describe(
      "Which area of Lizan's portfolio or resume to inspect for accurate details."
    ),
});

export type PortfolioTopic = z.infer<typeof portfolioTopicInputSchema>["topic"];
