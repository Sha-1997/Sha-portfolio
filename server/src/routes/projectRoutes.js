
import express from "express";

import {
  getProjects,
  getPublicProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC ROUTE - no admin login required
router.get("/public", getPublicProjects);

// All project management routes require admin authentication
router.use(protectAdmin);

router.get("/", getProjects);
router.get("/:id", getProjectById);
router.post("/", createProject);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

export default router;
