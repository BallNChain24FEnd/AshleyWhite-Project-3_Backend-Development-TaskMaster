import mongoose from "mongoose";

// Connect to the MongoDB database
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Successfully connected to MongoDB!");
    } catch (error) {
        console.error("Connection Error:", error.message);
        process.exit(1);
    }
};

export default connectDB;