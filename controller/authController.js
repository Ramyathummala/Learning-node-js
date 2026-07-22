import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const normalizedName = (name || "").trim();
        const normalizedEmail = (email || "").trim().toLowerCase();

        if (!normalizedName || !normalizedEmail || !password) {
            return res.status(400).json({ success: false, message: "Name, email, and password are required" });
        }

        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(409).json({ success: false, message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name: normalizedName,
            email: normalizedEmail,
            password: hashedPassword,
            role: role === "admin" ? "admin" : "employee"
        });

        await newUser.save();

        const token = jwt.sign({ _id: newUser._id, role: newUser.role }, process.env.JWT_SECRETKEY, { expiresIn: "10days" });
        return res.status(201).json({
            success: true,
            message: "Registration successful",
            token,
            user: { _id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role }
        });
    } catch (error) {
        console.error("Error during registration:", error);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const normalizedEmail = (email || "").trim().toLowerCase();

        const user = await User.findOne({ email: normalizedEmail });
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const token = jwt.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRETKEY, { expiresIn: "10days" });
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: { _id: user._id, email: user.email, role: user.role }
        });
    } catch (error) {
        console.error("Error during login:", error);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};

export { register, login };