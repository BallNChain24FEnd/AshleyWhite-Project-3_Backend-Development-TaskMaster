import express from "express";
import User from "../../models/User.js";

const router = express.Router();

// POST /api/users/register
// Register a new user
router.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validate required fields
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Username, email, and password are required."
            });
        }

        // Validate password type and bcrypt length limit
        if (
            typeof password !== "string" ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                message: "Password must be a string of no more than 72 bytes."
            });
        }

        // Create a new user
        // Password hashing is handled by the User model
        const user = await User.create({
            username,
            email,
            password
        });

        // Return user information without the password
        res.status(201).json({
            message: "User registered successfully.",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        // Handle duplicate email addresses
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email is already registered."
            });
        }

        // Handle Mongoose validation errors
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Unable to register user."
        });
    }
});

export default router;