import type { Hook } from "@hono/zod-openapi";

export const validationHook: Hook<any, any, "", unknown> = (result, c) => {
	if (!result.success) {
		const fieldErrors: Record<string, string[]> = {};

		for (const issue of result.error.issues) {
			const field = issue.path.join(".") || "_root";
			if (!fieldErrors[field]) {
				fieldErrors[field] = [];
			}
			fieldErrors[field].push(issue.message);
		}

		return c.json(
			{
				success: false,
				message: "Validation failed",
				errors: fieldErrors,
			},
			400,
		);
	}
};
