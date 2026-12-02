import mongoose from "mongoose";
import Project from "../models/Project.js";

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

        // Make the verified project available to the route
        req.project = project;

        next();

    } catch (error) {
        res.status(500).json({
            message: "Unable to verify project ownership."
        });
    }
};