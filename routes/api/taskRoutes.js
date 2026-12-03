import express from "express";
import Task from "../../models/Task.js";
import { authMiddleware } from "../../utils/auth.js";
import {
    verifyProjectOwnership
} from "../../utils/ownership.js";

const router = express.Router();

// Protect all task routes
router.use(authMiddleware);

// POST /api/projects/:projectId/tasks
// Create a task within an owned project
router.post(
    "/projects/:projectId/tasks",
    verifyProjectOwnership,
    async (req, res) => {
        try {
            const { title, description, status } = req.body;

            // Create a task associated with the verified project
            const task = await Task.create({
                title,
                description,
                status,
                project: req.project._id
            });

            res.status(201).json(task);

        } catch (error) {
            if (error.name === "ValidationError") {
                return res.status(400).json({
                    message: error.message
                });
            }

            res.status(500).json({
                message: "Unable to create task."
            });
        }
    }
);

// GET /api/projects/:projectId/tasks
// Retrieve tasks belonging to an owned project
router.get(
    "/projects/:projectId/tasks",
    verifyProjectOwnership,
    async (req, res) => {
        try {
            const tasks = await Task.find({
                project: req.project._id
            });

            res.status(200).json(tasks);

        } catch (error) {
            res.status(500).json({
                message: "Unable to retrieve tasks."
            });
        }
    }
);

export default router;