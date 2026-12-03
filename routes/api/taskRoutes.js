import express from "express";
import Task from "../../models/Task.js";
import { authMiddleware } from "../../utils/auth.js";
import {
    verifyProjectOwnership,
    verifyTaskOwnership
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

// PUT /api/tasks/:taskId
// Update a task belonging to an owned project
router.put(
    "/tasks/:taskId",
    verifyTaskOwnership,
    async (req, res) => {
        try {
            const { title, description, status } = req.body;

            // Update only permitted fields
            if (title !== undefined) {
                req.task.title = title;
            }

            if (description !== undefined) {
                req.task.description = description;
            }

            if (status !== undefined) {
                req.task.status = status;
            }

            // Save the updated task
            const updatedTask = await req.task.save();

            res.status(200).json(updatedTask);

        } catch (error) {
            if (error.name === "ValidationError") {
                return res.status(400).json({
                    message: error.message
                });
            }

            res.status(500).json({
                message: "Unable to update task."
            });
        }
    }
);

// DELETE /api/tasks/:taskId
// Delete a task belonging to an owned project
router.delete(
    "/tasks/:taskId",
    verifyTaskOwnership,
    async (req, res) => {
        try {
            await req.task.deleteOne();

            res.status(200).json({
                message: "Task deleted successfully."
            });

        } catch (error) {
            res.status(500).json({
                message: "Unable to delete task."
            });
        }
    }
);

export default router;