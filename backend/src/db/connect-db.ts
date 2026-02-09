import mongoose from "mongoose";
import { customLogger } from "../utils/helpers";

const connectionUrl = process.env.MONGODB_URI;

const connectDatabase = async () => {
	if (!connectionUrl) {
		throw new Error("MONGODB_URI is not defined in environment variables");
	}
	try {
		await mongoose.connect(connectionUrl);
		customLogger("Connected to the database");
	} catch (error) {
		console.error("Error connecting to the database:", error);
	}
};
export default connectDatabase;
