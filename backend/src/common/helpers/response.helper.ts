import {
	NotFoundErrorSchema,
	ValidationErrorSchema,
} from "../schemas/error.schema";

export const validationErrorResponse = {
	400: {
		description: "Validation error",
		content: {
			"application/json": {
				schema: ValidationErrorSchema,
			},
		},
	},
} as const;

export const notFoundResponse = {
	404: {
		description: "Resource not found",
		content: {
			"application/json": {
				schema: NotFoundErrorSchema,
			},
		},
	},
} as const;
