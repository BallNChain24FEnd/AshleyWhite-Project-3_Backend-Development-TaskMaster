import express from "express";
import Project from "../../models/Project.js";
import Task from "../../models/Task.js";
import { authMiddleware } from "../../utils/auth.js";
import {
    verifyProjectOwnership
} from "../../utils/ownership.js";

const router = express.Router();

// Protect all project routes
router.use(authMiddleware);

// POST /api/projects
// Create a new project
router.post("/", async (req, res) => {
    try {
        const { name, description } = req.body;

        const project = await Project.create({
            name,
            description,
            user: req.user._id
        });

        res.status(201).json(project);

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Unable to create project."
        });
    }
});

// GET /api/projects
// Retrieve projects belonging to the authenticated user
router.get("/", async (req, res) => {
    try {
        const projects = await Project.find({
            user: req.user._id
        });

        res.status(200).json(projects);

    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve projects."
        });
    }
});

// GET /api/projects/:id
// Retrieve a specific owned project
router.get("/:id", verifyProjectOwnership, (req, res) => {
    res.status(200).json(req.project);
});

// PUT /api/projects/:id
// Update a project owned by the authenticated user
router.put("/:id", verifyProjectOwnership, async (req, res) => {
    try {
        const { name, description } = req.body;

        // Update only permitted fields
        if (name !== undefined) {
            req.project.name = name;
        }

        if (description !== undefined) {
            req.project.description = description;
        }

        // Save the updated project
        const updatedProject = await req.project.save();

        res.status(200).json(updatedProject);

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Unable to update project."
        });
    }
});

// DELETE /api/projects/:id
// Delete an owned project and its associated tasks
router.delete("/:id", verifyProjectOwnership, async (req, res) => {
    try {
        // Delete tasks associated with the project
        await Task.deleteMany({
            project: req.project._id
        });

        // Delete the project
        await req.project.deleteOne();

        res.status(200).json({
            message: "Project deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete project."
        });
    }
});

export default router;