import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";

// Define the User schema
const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please enter a valid email address."
            ]
        },
        password: {
            type: String,
            required: true,
            minlength: 8
        }
    },
    {
        timestamps: true
    }
);

// Hash the password before saving the user
userSchema.pre("save", async function () {
    if (this.isNew || this.isModified("password")) {
        const saltRounds = 10;

        this.password = await bcrypt.hash(
            this.password,
            saltRounds
        );
    }
});

// Compare the entered password with the stored hash
userSchema.methods.isCorrectPassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

// Create the User model
const User = model("User", userSchema);

export default User;