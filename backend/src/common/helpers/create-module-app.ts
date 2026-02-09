import { OpenAPIHono } from "@hono/zod-openapi";
import type { AppEnv } from "../../env";
import { validationHook } from "./validation.hook";

export function createModuleApp() {
	return new OpenAPIHono<AppEnv>({
		defaultHook: validationHook,
	});
}
