// Configure environment variables
import "dotenv/config";

// Import Express
import express from "express";

// Import the database connection
import connectDB from "./config/db.js";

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