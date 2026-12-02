import { Schema, model } from "mongoose";

// Define the Task schema
const taskSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            trim: true,
            default: ""
        },
        status: {
            type: String,
            enum: ["To Do", "In Progress", "Done"],
            default: "To Do",
            required: true
        },
        project: {
            type: Schema.Types.ObjectId,
            ref: "Project",
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Create the Task model
const Task = model("Task", taskSchema);

export default Task;