
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import analysisRoutes from "./routes/analysisRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Health check API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "ChangeLens API is running successfully!"
  });
});

// Analysis API routes
app.use(analysisRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000
      });

      console.log("MongoDB connected successfully!");
    } else {
      console.log("MongoDB URI not found. Running in local mode.");
    }
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    console.log("Starting ChangeLens in local development mode...");
  }

  app.listen(PORT, () => {
    console.log(`ChangeLens server running on http://localhost:${PORT}`);
  });
};

startServer();
