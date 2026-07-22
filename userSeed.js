import mongoose from "mongoose";
import User from "./models/User.js";
import bcrypt from "bcrypt";
import connectDB from "./database/db.js";

const userRegistration = async () => {
    try {
        await connectDB();

        const existingUser = await User.findOne({ email: "admin@example.com" });
        if (existingUser) {
            console.log("Admin user already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash("admin", 10);
        const user = new User({
            name: "Admin",
            email: "admin@example.com",
            password: hashedPassword,
            role: "admin"
        });

        await user.save();
        console.log("Admin user created successfully");
    } catch (error) {
        console.error("Error during user registration:", error);
    } finally {
        await mongoose.disconnect();
    }
};

userRegistration();