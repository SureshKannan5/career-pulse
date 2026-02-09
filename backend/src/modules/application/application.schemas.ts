import { z } from "@hono/zod-openapi";
import { APPLICATION_STATUS } from "../../utils/constants";

// --- Sub-schemas ---

export const TimelineItemSchema = z
	.object({
		status: z.enum(APPLICATION_STATUS).openapi({
			description: "Current status of the application",
			example: "applied",
		}),
		notes: z.string().openapi({
			description: "Notes about this status change",
			example: "Submitted application via company website",
		}),
		date: z.string().datetime().openapi({
			description: "Date of the status change",
			format: "date-time",
		}),
	})
	.openapi("TimelineItem");

// --- Request schemas ---

export const ApplicationCreateSchema = z
	.object({
		roleTitle: z.string().min(1, "Role title is required").openapi({
			description: "Title of the job role",
			example: "Senior Software Engineer",
		}),
		companyName: z.string().min(1, "Company name is required").openapi({
			description: "Name of the company",
			example: "Tech Corp",
		}),
		applicationDate: z.coerce.date().openapi({
			description: "Date when the application was submitted",
			type: "string",
			format: "date-time",
		}),
		applicationLink: z
			.string()
			.min(1, "Application link is required")
			.openapi({
				description: "URL link to the job application",
				example: "https://company.com/careers/job-123",
			}),
		applicationNotes: z.string().optional().openapi({
			description: "Additional notes about the application",
			example: "Referred by John Doe",
		}),
		timeline: TimelineItemSchema.openapi({
			description: "Timeline of application status changes",
		}),
	})
	.openapi("ApplicationCreate");

// --- Response schemas ---

export const ApplicationResponseSchema = z
	.object({
		_id: z.string(),
		roleTitle: z.string(),
		companyName: z.string(),
		applicationDate: z.string(),
		applicationStatus: z.enum(APPLICATION_STATUS),
		applicationLink: z.string().optional(),
		applicationNotes: z.string().optional(),
		timeLine: z.array(TimelineItemSchema).optional(),
		createdAt: z.string(),
		updatedAt: z.string(),
	})
	.openapi("Application");

export const ApplicationListResponseSchema = z
	.object({
		data: z.array(ApplicationResponseSchema),
	})
	.openapi("ApplicationListResponse");

// --- Param schemas ---

export const ApplicationIdParamSchema = z.object({
	applicationId: z.string().openapi({
		description: "The application ID",
		example: "507f1f77bcf86cd799439011",
		param: { in: "path" },
	}),
});

// --- Type exports ---

export type ApplicationCreateInput = z.infer<typeof ApplicationCreateSchema>;
export type ApplicationResponse = z.infer<typeof ApplicationResponseSchema>;
export type ApplicationListResponse = z.infer<
	typeof ApplicationListResponseSchema
>;
