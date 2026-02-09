import type { RouteHandler } from "@hono/zod-openapi";
import JobApplication from "../../models/job-application";
import type {
	createApplicationRoute,
	deleteApplicationByIdRoute,
	getApplicationByIdRoute,
	listApplicationsRoute,
	updateApplicationByIdRoute,
} from "./application.routes";

const findApplicationById = async (applicationId: string) => {
	return await JobApplication.findById(applicationId);
};

export const createApplicationHandler: RouteHandler<
	typeof createApplicationRoute
> = async (c) => {
	const payload = c.req.valid("json");

	const applicationInstance = new JobApplication(payload);
	await applicationInstance.save();

	return c.json(
		{
			success: true as const,
			message: "Application created successfully",
		},
		200,
	);
};

export const listApplicationsHandler: RouteHandler<
	typeof listApplicationsRoute
> = async (c) => {
	const applications = await JobApplication.find();

	return c.json(
		{
			data: applications,
		},
		200,
	);
};

export const getApplicationByIdHandler: RouteHandler<
	typeof getApplicationByIdRoute
> = async (c) => {
	const { applicationId } = c.req.valid("param");

	const application = await findApplicationById(applicationId);

	if (!application) {
		return c.json(
			{
				success: false as const,
				message: "Application not found",
			},
			404,
		);
	}

	return c.json(application, 200);
};

export const updateApplication: RouteHandler<
	typeof updateApplicationByIdRoute
> = async (c) => {
	const { applicationId } = c.req.valid("param");

	const payload = c.req.valid("json");

	const application = await findApplicationById(applicationId);

	if (!application) {
		return c.json(
			{
				success: false as const,
				message: "Application not found",
			},
			404,
		);
	}

	await JobApplication.findByIdAndUpdate(applicationId, payload);

	return c.json(
		{ success: true as const, message: "Application updated successfully" },
		200,
	);
};

export const deleteApplication: RouteHandler<
	typeof deleteApplicationByIdRoute
> = async (c) => {
	const { applicationId } = c.req.valid("param");

	const application = await findApplicationById(applicationId);

	if (!application) {
		return c.json(
			{
				success: false as const,
				message: "Application not found",
			},
			404,
		);
	}

	await JobApplication.findByIdAndDelete(applicationId);

	return c.json(
		{ success: true as const, message: "Application deleted successfully" },
		200,
	);
};
