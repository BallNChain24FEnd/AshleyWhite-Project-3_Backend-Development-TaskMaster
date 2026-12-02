import express from "express";
import Project from "../../models/Project.js";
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

        // Create a project owned by the authenticated user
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
// Retrieve a specific project owned by the authenticated user
router.get("/:id", verifyProjectOwnership, (req, res) => {
    res.status(200).json(req.project);
});

export default router;