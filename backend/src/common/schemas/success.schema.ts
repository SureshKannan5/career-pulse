import { z } from "@hono/zod-openapi";

export const MessageResponseSchema = z
	.object({
		success: z.literal(true),
		message: z.string(),
	})
	.openapi("MessageResponse");
