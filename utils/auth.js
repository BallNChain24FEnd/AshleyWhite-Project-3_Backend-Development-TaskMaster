import jwt from "jsonwebtoken";

// Configure JWT secret and expiration
const secret = process.env.JWT_SECRET;
const expiration = "2h";

// Generate a signed JSON Web Token
export const signToken = ({ _id, username, email }) => {
    const payload = {
        _id,
        username,
        email
    };

    return jwt.sign(
        { data: payload },
        secret,
        { expiresIn: expiration }
    );
};

// Authentication middleware
export const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check for a Bearer token
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "You must be logged in to do that."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        // Verify the token
        const { data } = jwt.verify(token, secret, {
            maxAge: expiration
        });

        // Make authenticated user information available
        req.user = data;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};