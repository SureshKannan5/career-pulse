import { createRoute } from "@hono/zod-openapi";
import { validationErrorResponse } from "../../common/helpers/response.helper";
import { NotFoundErrorSchema } from "../../common/schemas/error.schema";
import { MessageResponseSchema } from "../../common/schemas/success.schema";
import {
	ApplicationCreateSchema,
	ApplicationIdParamSchema,
	ApplicationListResponseSchema,
	ApplicationResponseSchema,
} from "./application.schemas";

export const createApplicationRoute = createRoute({
	method: "post",
	path: "/create-application",
	tags: ["Application"],
	summary: "Create application",
	description: "Create a new job application",
	request: {
		body: {
			content: {
				"application/json": {
					schema: ApplicationCreateSchema,
				},
			},
			required: true,
		},
	},
	responses: {
		200: {
			description: "Application created successfully",
			content: {
				"application/json": {
					schema: MessageResponseSchema,
				},
			},
		},
		...validationErrorResponse,
	},
});

export const listApplicationsRoute = createRoute({
	method: "get",
	path: "/list-applications",
	tags: ["Application"],
	summary: "List applications",
	description: "List all job applications",
	responses: {
		200: {
			description: "List of applications",
			content: {
				"application/json": {
					schema: ApplicationListResponseSchema,
				},
			},
		},
	},
});

export const getApplicationByIdRoute = createRoute({
	method: "get",
	path: "/{applicationId}",
	tags: ["Application"],
	summary: "Get application by ID",
	description: "Get a specific job application by ID",
	request: {
		params: ApplicationIdParamSchema,
	},
	responses: {
		200: {
			description: "Application found",
			content: {
				"application/json": {
					schema: ApplicationResponseSchema,
				},
			},
		},
		404: {
			description: "Resource not found",
			content: {
				"application/json": {
					schema: NotFoundErrorSchema,
				},
			},
		},
	},
});

export const updateApplicationByIdRoute = createRoute({
	method: "put",
	path: "/{applicationId}",
	tags: ["Application"],
	summary: "Update application by ID",
	description: "Update a specific job application by ID",
	request: {
		body: {
			content: {
				"application/json": {
					schema: ApplicationCreateSchema,
				},
			},
			required: true,
		},
		params: ApplicationIdParamSchema,
	},
	responses: {
		200: {
			description: "Application updated successfully",
			content: {
				"application/json": {
					schema: MessageResponseSchema,
				},
			},
		},
		...validationErrorResponse,
		404: {
			description: "Resource not found",
			content: {
				"application/json": {
					schema: NotFoundErrorSchema,
				},
			},
		},
	},
});

export const deleteApplicationByIdRoute = createRoute({
	method: "delete",
	path: "/{applicationId}",
	tags: ["Application"],
	summary: "Delete application by ID",
	description: "Update a specific job application by ID",
	request: {
		params: ApplicationIdParamSchema,
	},
	responses: {
		200: {
			description: "Application deleted successfully",
			content: {
				"application/json": {
					schema: MessageResponseSchema,
				},
			},
		},
		404: {
			description: "Resource not found",
			content: {
				"application/json": {
					schema: NotFoundErrorSchema,
				},
			},
		},
	},
});
