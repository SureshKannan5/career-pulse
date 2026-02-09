import mongoose from "mongoose";
import { APPLICATION_STATUS } from "../utils/constants";
import DATA_TYPES from "./data-type-helper";

const { Schema } = mongoose;

const JobApplicationSchema = new Schema(
	{
		roleTitle: DATA_TYPES.stringRequired,
		companyName: DATA_TYPES.stringRequired,
		applicationDate: DATA_TYPES.dateRequired,
		applicationStatus: {
			type: String,
			enum: APPLICATION_STATUS,
			default: "applied",
			required: true,
		},
		applicationLink: String,
		applicationNotes: String,
		timeLine: [
			{
				status: {
					type: String,
					enum: APPLICATION_STATUS,
					required: true,
				},
				notes: String,
				date: Date,
			},
		],
	},
	{ timestamps: true },
);

const JobApplication = mongoose.model("JobApplication", JobApplicationSchema);

export default JobApplication;
