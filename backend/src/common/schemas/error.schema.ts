import { z } from "@hono/zod-openapi";

export const ValidationErrorSchema = z
	.object({
		success: z.literal(false),
		message: z.string(),
		errors: z.record(z.string(), z.array(z.string())),
	})
	.openapi("ValidationError");

export const NotFoundErrorSchema = z
	.object({
		success: z.literal(false),
		message: z.string(),
	})
	.openapi("NotFoundError");
