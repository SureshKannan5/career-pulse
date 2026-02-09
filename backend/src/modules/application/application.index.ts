import { createModuleApp } from "../../common/helpers/create-module-app";
import {
	createApplicationHandler,
	deleteApplication,
	getApplicationByIdHandler,
	listApplicationsHandler,
	updateApplication,
} from "./application.handlers";
import {
	createApplicationRoute,
	deleteApplicationByIdRoute,
	getApplicationByIdRoute,
	listApplicationsRoute,
	updateApplicationByIdRoute,
} from "./application.routes";

const app = createModuleApp();

app.openapi(createApplicationRoute, createApplicationHandler);
app.openapi(listApplicationsRoute, listApplicationsHandler);
app.openapi(getApplicationByIdRoute, getApplicationByIdHandler);
app.openapi(updateApplicationByIdRoute, updateApplication);
app.openapi(deleteApplicationByIdRoute, deleteApplication);

export default app;
