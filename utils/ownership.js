import mongoose from "mongoose";
import Project from "../models/Project.js";
import Task from "../models/Task.js";

// Verify that the authenticated user owns the project
export const verifyProjectOwnership = async (req, res, next) => {
    try {
        const projectId = req.params.projectId || req.params.id;

        // Validate the MongoDB ObjectId
        if (!mongoose.isValidObjectId(projectId)) {
            return res.status(400).json({
                message: "Invalid project ID."
            });
        }

        // Find the requested project
        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // Verify project ownership
        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not authorized to access this project."
            });
        }

        req.project = project;

        next();

    } catch (error) {
        res.status(500).json({
            message: "Unable to verify project ownership."
        });
    }
};

// Verify task ownership through its parent project
export const verifyTaskOwnership = async (req, res, next) => {
    try {
        const { taskId } = req.params;

        // Validate the MongoDB ObjectId
        if (!mongoose.isValidObjectId(taskId)) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        // Find the requested task
        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        // Find the task's parent project
        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({
                message: "Parent project not found."
            });
        }

        // Verify ownership of the parent project
        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not authorized to access this task."
            });
        }

        // Make the verified task and project available
        req.task = task;
        req.project = project;

        next();

    } catch (error) {
        res.status(500).json({
            message: "Unable to verify task ownership."
        });
    }
};