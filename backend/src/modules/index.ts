import type { OpenAPIHono } from "@hono/zod-openapi";
import type { AppEnv } from "../env";
import applicationApp from "./application/application.index";

export function registerModules(api: OpenAPIHono<AppEnv>) {
	api.route("/application", applicationApp);
}
