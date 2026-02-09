import { swaggerUI } from "@hono/swagger-ui";
import { OpenAPIHono } from "@hono/zod-openapi";
import { logger } from "hono/logger";
import { validationHook } from "./common/helpers/validation.hook";
import type { AppEnv } from "./env";
import { registerModules } from "./modules";
import { customLogger } from "./utils/helpers";

export function createApp() {
	const app = new OpenAPIHono<AppEnv>({
		defaultHook: validationHook,
	});

	app.use(logger(customLogger));

	app.get("/", (c) => c.text("Hello Hono!"));

	const api = app.basePath("/api");

	registerModules(api);

	api.doc("/docs/open-api", {
		openapi: "3.0.0",
		info: {
			title: "Career Pulse API",
			description: "API for Career Pulse application",
			version: "1.0.0",
		},
		servers: [
			{
				url: "http://localhost:8000",
				description: "Local development server",
			},
		],
		tags: [{ name: "Application", description: "Job application management" }],
	});

	api.get(
		"/docs",
		swaggerUI({
			url: "/api/docs/open-api",
		}),
	);

	return app;
}
