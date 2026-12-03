// Configure environment variables
import "dotenv/config";

// Import Express
import express from "express";

// Import the database connection
import connectDB from "./config/db.js";

// Import API routes
import userRoutes from "./routes/api/userRoutes.js";
import projectRoutes from "./routes/api/projectRoutes.js";
import taskRoutes from "./routes/api/taskRoutes.js";

// Initialize the Express application
const app = express();

const PORT = process.env.PORT || 3021;

// Middleware
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to the TaskMaster API!"
    });
});

// User API routes
app.use("/api/users", userRoutes);

// Project API routes
app.use("/api/projects", projectRoutes);

// Task API routes
app.use("/api", taskRoutes);

// Initialize the application
const init = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(
            `TaskMaster API running on http://localhost:${PORT}`
        );
    });
};

init();