import express from "express";
import cors from "cors";
import connectDB from "./database/db.js";
import authRoutes from "./routes/auth.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/", authRoutes);

const PORT = process.env.PORT || 5000;

connectDB().catch((error) => {
  console.error("MongoDB connection failed during startup", error);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});