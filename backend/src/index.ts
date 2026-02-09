import { createApp } from "./app";
import connectDatabase from "./db/connect-db";

connectDatabase();

const app = createApp();

export default {
	port: 8000,
	fetch: app.fetch,
};
