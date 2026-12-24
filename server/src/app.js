
import "dotenv/config";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { prisma } from "./config/prisma.js";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";
import experienceRoutes from "./routes/experienceRoutes.js";
import educationRoutes from "./routes/educationRoutes.js";
import certificationRoutes from "./routes/certificationRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import contactMessageRoutes from "./routes/contactMessageRoutes.js";
import visitorRoutes from "./routes/visitorRoutes.js";

const app = express();

// Behind Railway proxy: needed for real visitor IP + rate limiting
app.set("trust proxy", 1);

// Security
app.use(helmet());

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// IMPORTANT: Parse request body BEFORE registering routes
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Logging
app.use(morgan("dev"));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Developer Portfolio API is running",
    timestamp: new Date(),
  });
});

// Database health check
app.get("/api/health/database", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      success: true,
      message: "MySQL database connected successfully",
      database: "developer_portfolio",
    });
  } catch (error) {
    console.error("Database connection error:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Project routes
app.use("/api/projects", projectRoutes);

// Skill routes
app.use("/api/skills", skillRoutes);

// Experience routes
app.use("/api/experience", experienceRoutes);

// Education routes
app.use("/api/education", educationRoutes);

// Certification routes 
app.use("/api/certifications", certificationRoutes);

// Profile routes
app.use("/api/profile", profileRoutes);

// Contact message routes
app.use("/api/messages", contactMessageRoutes);

// Visitor tracking routes
app.use("/api/visits", visitorRoutes);

export default app;
